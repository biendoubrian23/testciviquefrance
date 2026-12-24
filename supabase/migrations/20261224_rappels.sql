-- Les rappels par e-mail aux inscrits qui n'ont jamais payé (24/12/2026).
-- Tout passe par le serveur (clé de service) : RLS sans aucune règle, donc rien n'est lisible depuis un navigateur.
-- Une ligne n'existe que pour qui a répondu à la question des rappels ; personne d'avant n'en a.
create table if not exists public.rappels (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  -- Dans les liens des e-mails : régler ou arrêter ses rappels sans se connecter.
  jeton uuid not null unique default gen_random_uuid(),
  -- L'accord, sa date et l'écran où il a été donné. Vide : refusé.
  accepte_le timestamptz,
  origine text,
  arrete_le timestamptz,
  motif_arret text,
  examen_le date,
  examen_fait text check (examen_fait in ('reussi', 'rate')),
  paiement_ouvert_le timestamptz,
  cree_le timestamptz not null default now()
);

-- Un modèle d'e-mail ne part qu'une fois par personne : la ligne est écrite avant l'envoi, et l'unicité arrête un doublon.
create table if not exists public.rappels_envois (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.rappels(user_id) on delete cascade,
  modele text not null,
  envoye_le timestamptz not null default now(),
  clic_le timestamptz,
  unique (user_id, modele)
);
create index if not exists rappels_envois_envoye_le on public.rappels_envois (envoye_le);

alter table public.rappels enable row level security;
alter table public.rappels_envois enable row level security;
revoke all on public.rappels, public.rappels_envois from anon, authenticated;
grant all on public.rappels, public.rappels_envois to service_role;

-- Les personnes à suivre, avec tout ce que `lib/rappels/decision.ts` regarde. Un achat, même un essai, fait sortir de la liste.
create or replace function public.rappels_a_suivre()
returns table (
  user_id uuid, jeton uuid, email text, prenom text, accepte_le timestamptz, test_deadline text, procedure_type text,
  examen_le date, examen_fait text, paiement_ouvert_le timestamptz, score integer, total integer, reponses jsonb,
  niveaux_reussis integer, derniere_activite timestamptz, envois jsonb
)
language sql stable security definer set search_path = ''
as $$
  select r.user_id, r.jeton, p.email::text, p.prenom::text, r.accepte_le, p.test_deadline::text, p.procedure_type::text,
    r.examen_le, r.examen_fait, r.paiement_ouvert_le, q.score, q.total_questions, q.answers,
    (select count(distinct s.categorie_id)::int from public.sessions_quiz s
      where s.user_id = r.user_id and s.completed and s.niveau = 1 and s.total_questions > 0 and s.score * 10 >= s.total_questions * 8),
    greatest(
      (select max(coalesce(s.completed_at, s.started_at)) from public.sessions_quiz s where s.user_id = r.user_id),
      (select max(e.started_at) from public.examens_blancs e where e.user_id = r.user_id)
    ),
    coalesce((select jsonb_agg(jsonb_build_object('modele', e.modele, 'envoye_le', e.envoye_le, 'clic_le', e.clic_le))
      from public.rappels_envois e where e.user_id = r.user_id), '[]'::jsonb)
  from public.rappels r
  join public.profiles p on p.id = r.user_id
  left join public.onboarding_quiz q on q.user_id = r.user_id
  where r.accepte_le is not null and r.arrete_le is null and r.examen_fait is distinct from 'reussi'
    and p.email is not null
    and p.stripe_customer_id is null and p.stripe_subscription_id is null and p.last_purchase_at is null
    and not exists (select 1 from public.achats a where a.user_id = r.user_id)
$$;
revoke all on function public.rappels_a_suivre() from public, anon, authenticated;
grant execute on function public.rappels_a_suivre() to service_role;

-- Ce que rapporte chaque e-mail. Personne n'est client au moment de l'envoi : un client qui a cliqué l'est devenu ensuite.
create or replace view public.rappels_bilan with (security_invoker = true) as
  select e.modele, count(*) as envoyes, count(e.clic_le) as cliques,
    count(*) filter (where e.clic_le is not null and p.stripe_customer_id is not null) as clients_apres_clic
  from public.rappels_envois e join public.profiles p on p.id = e.user_id
  group by e.modele order by envoyes desc;
revoke all on public.rappels_bilan from anon, authenticated;
grant select on public.rappels_bilan to service_role;

-- Dix examens blancs au lieu de cinq.
alter table public.examens_blancs drop constraint if exists examens_blancs_exam_number_check;
alter table public.examens_blancs add constraint examens_blancs_exam_number_check check (exam_number between 1 and 10);
