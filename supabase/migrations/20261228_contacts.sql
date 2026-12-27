-- Les contacts sans compte, les ressources gratuites et leur suite d'e-mails (28/12/2026).
-- Même règle que `rappels` : tout passe par le serveur (clé de service), RLS sans aucune règle.
-- À passer AVANT la mise en ligne du code. L'ancien code marche avec ces tables ; ce fichier se relance sans risque.

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (email = lower(btrim(email)) and length(email) between 6 and 200),
  -- Rempli tout seul quand un compte s'ouvre avec la même adresse.
  user_id uuid unique references public.profiles(id) on delete cascade,
  -- Dans les liens des e-mails : répondre, régler, arrêter ou effacer sans se connecter.
  jeton uuid not null unique default gen_random_uuid(),
  -- La première ressource demandée et la page où elle l'a été.
  ressource text,
  page text,
  demarche text check (demarche in ('CSP', 'CR', 'NAT')),
  examen_le date,
  examen_fait text check (examen_fait in ('reussi', 'rate')),
  examen_fait_le timestamptz,
  minutes smallint check (minutes between 5 and 120),
  faibles text[] not null default '{}',
  -- L'accord pour le défi, les conseils et les offres : sa date, sa page et la phrase exacte. Vide : la ressource seule, rien d'autre.
  accord_le timestamptz,
  accord_page text,
  accord_texte text,
  arrete_le timestamptz,
  motif_arret text,
  -- Le premier matin du défi.
  defi_debut date,
  offre_vue_le timestamptz,
  dernier_clic timestamptz,
  cree_le timestamptz not null default now()
);

-- Une ressource demandée. Son numéro est l'adresse de la page privée (`/ma-ressource/<id>`).
create table if not exists public.livraisons (
  id uuid primary key default gen_random_uuid(),
  contact uuid not null references public.contacts(id) on delete cascade,
  ressource text not null check (ressource in ('pdf', 'planning', 'defi')),
  donnees jsonb not null default '{}',
  -- Ce que la suite retient : { demarche, examen_le, minutes, faibles, jour1: { question, theme, niveau, choix, juste } }
  utile jsonb not null default '{}',
  accord boolean not null,
  page text,
  texte text,
  cree_le timestamptz not null default now(),
  envoyee_le timestamptz,
  -- Une adresse déjà connue ne change qu'après un clic dans l'e-mail : n'importe qui peut taper l'adresse d'un autre.
  appliquee_le timestamptz
);
create index if not exists livraisons_contact on public.livraisons (contact, cree_le desc);
create index if not exists livraisons_en_attente on public.livraisons (cree_le) where envoyee_le is null;

create table if not exists public.defi_reponses (
  contact uuid not null references public.contacts(id) on delete cascade,
  jour smallint not null check (jour between 1 and 7),
  question text not null,
  theme text not null,
  niveau smallint not null,
  -- La première réponse compte.
  choix smallint check (choix between 0 and 3),
  juste boolean,
  le timestamptz,
  primary key (contact, jour)
);

-- Chaque e-mail parti. `jour` : le jour de Paris d'un message automatique ; vide pour une ressource que la personne vient de demander.
create table if not exists public.contacts_envois (
  id uuid primary key default gen_random_uuid(),
  contact uuid not null references public.contacts(id) on delete cascade,
  modele text not null,
  cle text not null,
  jour date,
  livraison uuid references public.livraisons(id) on delete set null,
  envoye_le timestamptz not null default now(),
  clic_le timestamptz,
  unique (contact, cle),
  unique (contact, jour)
);
create index if not exists contacts_envois_envoye_le on public.contacts_envois (envoye_le);

alter table public.contacts enable row level security;
alter table public.livraisons enable row level security;
alter table public.defi_reponses enable row level security;
alter table public.contacts_envois enable row level security;
revoke all on public.contacts, public.livraisons, public.defi_reponses, public.contacts_envois from anon, authenticated;
grant all on public.contacts, public.livraisons, public.defi_reponses, public.contacts_envois to service_role;

-- ---------------------------------------------------------------------------------------------------------------------
-- Une seule voix : jamais deux messages automatiques le même jour de Paris à la même personne, rappels et suite confondus.
-- Le code le décide déjà ; ici, la base refuse la ligne, et une ligne refusée n'est jamais envoyée.
-- Une ressource demandée part toujours, mais rien d'automatique ne part après elle ce jour-là.
-- ---------------------------------------------------------------------------------------------------------------------
create or replace function public.une_seule_voix() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_contact uuid;
  v_compte uuid;
  v_jour date := (new.envoye_le at time zone 'Europe/Paris')::date;
begin
  if tg_table_name = 'rappels_envois' then
    v_compte := new.user_id;
    select c.id into v_contact from public.contacts c where c.user_id = v_compte;
  else
    if new.jour is null then return new; end if;
    v_contact := new.contact;
    select c.user_id into v_compte from public.contacts c where c.id = v_contact;
  end if;
  perform pg_advisory_xact_lock(hashtextextended(coalesce(v_compte, v_contact)::text, 0));
  if exists (select 1 from public.rappels_envois e where e.user_id = v_compte and (e.envoye_le at time zone 'Europe/Paris')::date = v_jour)
    or exists (select 1 from public.contacts_envois e where e.contact = v_contact and (e.envoye_le at time zone 'Europe/Paris')::date = v_jour)
  then
    raise exception 'un e-mail est déjà parti aujourd''hui' using errcode = 'unique_violation';
  end if;
  return new;
end $$;
revoke all on function public.une_seule_voix() from public, anon, authenticated;
drop trigger if exists une_seule_voix on public.rappels_envois;
create trigger une_seule_voix before insert on public.rappels_envois for each row execute function public.une_seule_voix();
drop trigger if exists une_seule_voix on public.contacts_envois;
create trigger une_seule_voix before insert on public.contacts_envois for each row execute function public.une_seule_voix();

-- Un compte s'ouvre avec l'adresse d'un contact : ils sont reliés. Une panne ici n'empêche jamais une inscription.
create or replace function public.relier_contact() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  begin
    -- L'adresse de la session, pas seulement celle du profil : le profil, lui, se modifie depuis un navigateur.
    update public.contacts c set user_id = new.id from auth.users u
      where u.id = new.id and lower(btrim(u.email)) = lower(btrim(new.email)) and c.email = lower(btrim(new.email)) and c.user_id is null
        and not exists (select 1 from public.contacts x where x.user_id = new.id);
  exception when others then
    raise warning 'contact non relié : %', sqlerrm;
  end;
  return new;
end $$;
revoke all on function public.relier_contact() from public, anon, authenticated;
drop trigger if exists relier_contact on public.profiles;
create trigger relier_contact after insert or update of email on public.profiles for each row execute function public.relier_contact();

-- Et dans l'autre sens : la ressource est demandée avec l'adresse d'un compte qui existe déjà.
create or replace function public.relier_compte() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.user_id is null then
    select p.id into new.user_id from public.profiles p join auth.users u on u.id = p.id and lower(btrim(u.email)) = new.email
      where not exists (select 1 from public.contacts c where c.user_id = p.id)
      order by p.created_at limit 1;
  end if;
  return new;
end $$;
revoke all on function public.relier_compte() from public, anon, authenticated;
drop trigger if exists relier_compte on public.contacts;
create trigger relier_compte before insert on public.contacts for each row execute function public.relier_compte();

-- Les rappels d'un compte : la date déjà donnée au contact est reprise ; un arrêt, une date ou un résultat valent pour les deux.
create or replace function public.accorder_les_voix() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  begin
    if new.accepte_le is not null and new.arrete_le is null then
      if new.examen_le is null and new.examen_fait is null then
        select c.examen_le into new.examen_le from public.contacts c
          where c.user_id = new.user_id and c.examen_le >= (now() at time zone 'Europe/Paris')::date;
      end if;
    elsif new.arrete_le is not null and (tg_op = 'INSERT' or old.arrete_le is null) then
      update public.contacts set arrete_le = new.arrete_le, motif_arret = coalesce(new.motif_arret, 'rappels')
        where user_id = new.user_id and arrete_le is null;
    end if;
    if tg_op = 'UPDATE' and (new.examen_le is distinct from old.examen_le or new.examen_fait is distinct from old.examen_fait) then
      update public.contacts set examen_le = new.examen_le, examen_fait = new.examen_fait,
        examen_fait_le = case when new.examen_fait is null then null else now() end where user_id = new.user_id;
    end if;
  exception when others then
    raise warning 'rappels et contact non accordés : %', sqlerrm;
  end;
  return new;
end $$;
revoke all on function public.accorder_les_voix() from public, anon, authenticated;
drop trigger if exists accorder_les_voix on public.rappels;
create trigger accorder_les_voix before insert or update on public.rappels for each row execute function public.accorder_les_voix();

-- ---------------------------------------------------------------------------------------------------------------------
-- Ce que le serveur appelle.
-- ---------------------------------------------------------------------------------------------------------------------

-- Range ce qu'une livraison apprend, et l'accord s'il a été donné. Une seule fois par livraison.
create or replace function public.appliquer_livraison(p_livraison uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  l public.livraisons;
  u jsonb;
  v_demain date := (now() at time zone 'Europe/Paris')::date + 1;
begin
  update public.livraisons set appliquee_le = now() where id = p_livraison and appliquee_le is null returning * into l;
  if l.id is null then return; end if;
  u := l.utile;
  update public.contacts c set
    demarche = coalesce(u->>'demarche', c.demarche),
    minutes = coalesce((u->>'minutes')::smallint, c.minutes),
    examen_le = coalesce((u->>'examen_le')::date, c.examen_le),
    examen_fait = case when u ? 'examen_le' then null else c.examen_fait end,
    faibles = case when jsonb_typeof(u->'faibles') = 'array' and jsonb_array_length(u->'faibles') > 0
      then array(select jsonb_array_elements_text(u->'faibles')) else c.faibles end,
    accord_le = case when l.accord then l.cree_le else c.accord_le end,
    accord_page = case when l.accord then l.page else c.accord_page end,
    accord_texte = case when l.accord then l.texte else c.accord_texte end,
    arrete_le = case when l.accord then null else c.arrete_le end,
    motif_arret = case when l.accord then null else c.motif_arret end,
    defi_debut = case when l.accord then coalesce(c.defi_debut, v_demain) else c.defi_debut end
  where c.id = l.contact;
  if u ? 'jour1' then
    insert into public.defi_reponses (contact, jour, question, theme, niveau, choix, juste, le)
    values (l.contact, 1, u->'jour1'->>'question', u->'jour1'->>'theme', (u->'jour1'->>'niveau')::smallint,
      (u->'jour1'->>'choix')::smallint, (u->'jour1'->>'juste')::boolean, l.cree_le)
    on conflict (contact, jour) do nothing;
  end if;
end $$;

-- Un lien vraiment ouvert par la personne : le clic est noté, et ce que sa demande changeait est rangé.
create or replace function public.contacts_cliquer(p_envoi uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  e public.contacts_envois;
begin
  update public.contacts_envois set clic_le = coalesce(clic_le, now()) where id = p_envoi returning * into e;
  if e.id is null then return; end if;
  update public.contacts set dernier_clic = now() where id = e.contact;
  if e.livraison is not null then perform public.appliquer_livraison(e.livraison); end if;
end $$;

-- Un arrêt vaut pour la suite et pour les rappels du compte.
create or replace function public.contacts_arreter(p_jeton uuid, p_motif text) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  v_compte uuid;
  v_id uuid;
begin
  update public.contacts set arrete_le = coalesce(arrete_le, now()), motif_arret = coalesce(motif_arret, p_motif)
    where jeton = p_jeton returning id, user_id into v_id, v_compte;
  if v_id is null then return false; end if;
  update public.rappels set arrete_le = now(), motif_arret = p_motif where user_id = v_compte and arrete_le is null;
  -- Une demande encore en route ne rouvre pas les envois.
  update public.livraisons set accord = false where contact = v_id and accord and appliquee_le is null;
  return true;
end $$;

-- Une personne, avec tout ce que `lib/contacts/cerveau.ts` regarde.
create or replace function public.contacts_lire(p_contact uuid) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select to_jsonb(c) || jsonb_build_object(
    'prenom', p.prenom,
    'compte_le', p.created_at,
    'procedure_type', p.procedure_type,
    'paye', a.paye,
    -- Suivi par `lib/rappels` : la suite se tait.
    'rappels', exists (select 1 from public.rappels r where r.user_id = c.user_id and r.accepte_le is not null and r.arrete_le is null
      and r.examen_fait is distinct from 'reussi') and not a.paye,
    'test', case when q.score is not null and q.total_questions > 0 then jsonb_build_object('score', q.score, 'total', q.total_questions) end,
    'reponses', q.answers,
    'series', (select count(*) from public.sessions_quiz s where s.user_id = c.user_id and s.completed),
    'activite', greatest(
      (select max(coalesce(s.completed_at, s.started_at)) from public.sessions_quiz s where s.user_id = c.user_id),
      (select max(x.started_at) from public.examens_blancs x where x.user_id = c.user_id)),
    'defi', coalesce((select jsonb_agg(to_jsonb(d) - 'contact' order by d.jour) from public.defi_reponses d where d.contact = c.id), '[]'::jsonb),
    'envois', coalesce((select jsonb_agg(jsonb_build_object('modele', e.modele, 'cle', e.cle, 'jour', e.jour, 'envoye_le', e.envoye_le, 'clic_le', e.clic_le) order by e.envoye_le)
      from public.contacts_envois e where e.contact = c.id), '[]'::jsonb),
    'envois_rappels', coalesce((select jsonb_agg(jsonb_build_object('modele', r.modele, 'envoye_le', r.envoye_le, 'clic_le', r.clic_le) order by r.envoye_le)
      from public.rappels_envois r where r.user_id = c.user_id), '[]'::jsonb))
  from public.contacts c
  left join public.profiles p on p.id = c.user_id
  left join public.onboarding_quiz q on q.user_id = c.user_id
  cross join lateral (select p.id is not null and (p.stripe_customer_id is not null or p.stripe_subscription_id is not null
    or p.last_purchase_at is not null or exists (select 1 from public.achats x where x.user_id = p.id)) as paye) a
  where c.id = p_contact
$$;

-- Ceux que la suite peut écrire : ils ont dit oui et n'ont pas arrêté. Qui est suivi par `lib/rappels` (`rappels`) sort dans le code.
-- Par paquets de cinq cents : l'API de Supabase ne rend jamais plus de mille lignes.
create or replace function public.contacts_a_suivre(p_apres uuid default null) returns setof jsonb
language sql stable security definer set search_path = ''
as $$
  select x from (
    select c.id from public.contacts c
    where c.accord_le is not null and c.arrete_le is null and c.examen_fait is distinct from 'reussi' and (p_apres is null or c.id > p_apres)
    order by c.id limit 500
  ) c cross join lateral public.contacts_lire(c.id) x
  order by c.id
$$;

-- La fonction du 24/12/2026, avec une seule différence : les e-mails de la suite comptent dans `envois`. Les rappels savent donc
-- ce que la personne a déjà reçu : ni deux e-mails le même jour, ni le même message une deuxième fois (`EQUIVALENT`, lib/contacts/cerveau.ts).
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
    coalesce((select jsonb_agg(jsonb_build_object('modele', e.modele, 'envoye_le', e.envoye_le, 'clic_le', e.clic_le)) from (
      select x.modele, x.envoye_le, x.clic_le from public.rappels_envois x where x.user_id = r.user_id
      union all
      select coalesce(m.rappel, 'contact_' || x.modele), x.envoye_le, x.clic_le
      from public.contacts c join public.contacts_envois x on x.contact = c.id
      left join (values ('vente_faible', 'faible'), ('vente_prix', 'echec'), ('vente_blanc', 'examen-blanc'), ('vente_essai', 'essai'), ('date', 'date'),
        ('semaine', 'j7'), ('veille', 'veille'), ('lendemain', 'apres'), ('repasser', 'repasser')) as m(contact, rappel) on m.contact = x.modele
      where c.user_id = r.user_id
    ) e), '[]'::jsonb)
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

-- Treize mois sans un clic ni une demande : la fiche s'efface, avec ses réponses et ses envois. Le compte, lui, ne bouge pas.
create or replace function public.contacts_menage() returns integer
language sql security definer set search_path = ''
as $$
  with partis as (
    delete from public.contacts c
    where greatest(c.cree_le, c.dernier_clic, c.accord_le, (select max(l.cree_le) from public.livraisons l where l.contact = c.id)) < now() - interval '13 months'
    returning 1)
  select count(*)::int from partis
$$;

do $$
declare f text;
begin
  foreach f in array array['appliquer_livraison(uuid)', 'contacts_cliquer(uuid)', 'contacts_arreter(uuid, text)', 'contacts_lire(uuid)', 'contacts_a_suivre(uuid)', 'contacts_menage()'] loop
    execute format('revoke all on function public.%s from public, anon, authenticated', f);
    execute format('grant execute on function public.%s to service_role', f);
  end loop;
end $$;

-- ---------------------------------------------------------------------------------------------------------------------
-- Le bilan : une ligne par ressource, par page d'entrée, et par message.
--   inscrits, accords, défis finis, comptes et achats : des personnes ; envois et clics : des e-mails.
--   comptes : ouverts après l'inscription. achats, sur un message : ceux qui l'ont cliqué puis ont acheté après.
-- ---------------------------------------------------------------------------------------------------------------------
create or replace view public.contacts_bilan with (security_invoker = true) as
  with personnes as (
    select c.id, c.ressource, c.page, c.accord_le is not null as accord, c.arrete_le is not null as arret,
      (select count(*) from public.defi_reponses d where d.contact = c.id and d.choix is not null) = 7 as defi_fini,
      (select count(*) from public.contacts_envois e where e.contact = c.id) as envois,
      (select count(*) from public.contacts_envois e where e.contact = c.id and e.clic_le is not null) as clics,
      coalesce(p.created_at > c.cree_le, false) as compte,
      (select min(a.created_at) from public.achats a where a.user_id = c.user_id and a.created_at > c.cree_le) as achat_le
    from public.contacts c left join public.profiles p on p.id = c.user_id
  )
  select axe, valeur, count(*) as inscrits, count(*) filter (where accord) as accords, count(*) filter (where arret) as arrets,
    count(*) filter (where defi_fini) as defis_finis, sum(envois)::bigint as envois, sum(clics)::bigint as clics,
    count(*) filter (where compte) as comptes, count(*) filter (where achat_le is not null) as achats
  from personnes cross join lateral (values ('ressource', coalesce(ressource, '?')), ('page', coalesce(page, '?')), ('tout', 'tout')) as a(axe, valeur)
  group by axe, valeur
  union all
  select 'message', e.modele, count(distinct e.contact), null, null, null, count(*), count(e.clic_le),
    count(distinct e.contact) filter (where e.clic_le is not null and p.created_at > e.clic_le),
    count(distinct e.contact) filter (where e.clic_le is not null and exists (select 1 from public.achats a where a.user_id = c.user_id and a.created_at > e.clic_le))
  from public.contacts_envois e join public.contacts c on c.id = e.contact left join public.profiles p on p.id = c.user_id
  group by e.modele;
revoke all on public.contacts_bilan from anon, authenticated;
grant select on public.contacts_bilan to service_role;
