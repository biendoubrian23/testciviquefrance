-- Les règles que la base tient seule (supabase/migrations/20261228_contacts.sql), essayées sur une base LOCALE.
-- Tout est annulé à la fin (`rollback`). Jamais sur la base en ligne.
--   docker exec -i <base locale> psql -U postgres -X -q -v ON_ERROR_STOP=1 < scripts/essai-contacts-base.sql
begin;

create function pg_temp.verifier(quoi text, vrai boolean) returns void language plpgsql as $$
begin
  if vrai is not true then raise exception 'FAUX : %', quoi; end if;
  raise notice 'oui : %', quoi;
end $$;
create function pg_temp.refuse(requete text) returns boolean language plpgsql as $$
begin
  execute requete;
  return false;
exception when unique_violation then return true;
end $$;
create function pg_temp.compte(adresse text) returns uuid language plpgsql as $$
declare v uuid := gen_random_uuid();
begin
  insert into auth.users (id, email, aud, role, created_at) values (v, adresse, 'authenticated', 'authenticated', now());
  insert into public.profiles (id, email, prenom) values (v, adresse, 'Essai') on conflict (id) do update set email = excluded.email;
  return v;
end $$;

do $$
declare
  a uuid; b uuid; u uuid; l uuid; e uuid; j jsonb;
begin
  -- Une adresse neuve : l'accord, la date et le jour 1 sont rangés ; une seule fois.
  insert into public.contacts (email, ressource, page, cree_le) values ('essai-a@exemple.fr', 'defi', '/defi-7-jours', now() - interval '1 hour') returning id into a;
  insert into public.livraisons (contact, ressource, accord, page, texte, utile) values (a, 'defi', true, '/defi-7-jours', 'phrase lue',
    '{"examen_le":"2027-03-01","faibles":["droits","histoire"],"jour1":{"question":"10704","theme":"droits","niveau":2,"choix":1,"juste":false}}') returning id into l;
  perform public.appliquer_livraison(l);
  perform public.appliquer_livraison(l);
  perform pg_temp.verifier('l''accord garde sa phrase, sa page et sa date', (select accord_texte = 'phrase lue' and accord_page = '/defi-7-jours' and accord_le is not null from public.contacts where id = a));
  perform pg_temp.verifier('le défi commence demain', (select defi_debut = (now() at time zone 'Europe/Paris')::date + 1 from public.contacts where id = a));
  perform pg_temp.verifier('la date et les thèmes ratés sont gardés', (select examen_le = '2027-03-01' and faibles = '{droits,histoire}' from public.contacts where id = a));
  perform pg_temp.verifier('la réponse du jour 1 est gardée', (select juste = false from public.defi_reponses where contact = a and jour = 1));

  -- Une adresse connue : rien ne change avant le clic.
  insert into public.livraisons (contact, ressource, accord, utile) values (a, 'planning', false, '{"examen_le":"2027-05-05","demarche":"NAT","minutes":30}') returning id into l;
  perform pg_temp.verifier('une demande en attente ne change rien', (select examen_le = '2027-03-01' from public.contacts where id = a));
  insert into public.contacts_envois (contact, modele, cle, livraison) values (a, 'ressource_planning', 'livraison_' || l, l) returning id into e;
  perform public.contacts_cliquer(e);
  perform pg_temp.verifier('le clic l''applique', (select examen_le = '2027-05-05' and demarche = 'NAT' and dernier_clic is not null from public.contacts where id = a));
  perform pg_temp.verifier('une ressource seule ne retire pas l''accord d''avant', (select accord_le is not null from public.contacts where id = a));

  -- Une seule voix.
  perform pg_temp.verifier('rien d''automatique après une ressource le même jour',
    pg_temp.refuse(format('insert into public.contacts_envois (contact, modele, cle, jour) values (%L, ''defi_2'', ''defi_2'', current_date)', a)));
  insert into public.contacts_envois (contact, modele, cle, jour, envoye_le) values (a, 'defi_2', 'defi_2', '2026-12-01', '2026-12-01 10:00+01');
  perform pg_temp.verifier('jamais deux fois le même message',
    pg_temp.refuse(format('insert into public.contacts_envois (contact, modele, cle, jour, envoye_le) values (%L, ''defi_2'', ''defi_2'', ''2026-12-02'', ''2026-12-02 10:00+01'')', a)));

  -- Le compte s'ouvre : il est relié, et il parle d'une seule voix.
  u := pg_temp.compte('Essai-A@exemple.fr');
  perform pg_temp.verifier('un compte neuf retrouve son contact', (select user_id = u from public.contacts where id = a));
  insert into public.rappels (user_id, accepte_le, origine) values (u, now(), 'accueil');
  perform pg_temp.verifier('les rappels reprennent la date du contact', (select examen_le = '2027-05-05' from public.rappels where user_id = u));
  perform pg_temp.verifier('un rappel ne part pas le jour d''un autre e-mail',
    pg_temp.refuse(format('insert into public.rappels_envois (user_id, modele) values (%L, ''premier'')', u)));
  insert into public.rappels_envois (user_id, modele, envoye_le) values (u, 'faible', '2026-12-05 09:00+01');
  perform pg_temp.verifier('ni un message de la suite le jour d''un rappel',
    pg_temp.refuse(format('insert into public.contacts_envois (contact, modele, cle, jour, envoye_le) values (%L, ''bilan'', ''bilan'', ''2026-12-05'', ''2026-12-05 18:00+01'')', a)));
  j := public.contacts_lire(a);
  perform pg_temp.verifier('la suite sait que les rappels écrivent', (j->>'rappels')::boolean and not (j->>'paye')::boolean and jsonb_array_length(j->'envois_rappels') = 1);
  perform pg_temp.verifier('les rappels voient les e-mails de la suite', (select envois @> '[{"modele":"contact_defi_2"},{"modele":"faible"}]' from public.rappels_a_suivre() where user_id = u));
  update public.rappels set examen_fait = 'rate', examen_le = null where user_id = u;
  perform pg_temp.verifier('un résultat vaut pour les deux', (select examen_fait = 'rate' and examen_le is null and examen_fait_le is not null from public.contacts where id = a));

  -- L'achat fait taire les rappels ; la suite prend le relais sans rien vendre (`cerveau.ts`).
  insert into public.achats (user_id, product_type, amount, status) values (u, 'pack_premium', 6.99, 'completed');
  j := public.contacts_lire(a);
  perform pg_temp.verifier('un client est reconnu', (j->>'paye')::boolean and not (j->>'rappels')::boolean);

  -- L'arrêt vaut pour toute la voix, dans les deux sens.
  perform public.contacts_arreter((select jeton from public.contacts where id = a), 'lien');
  perform pg_temp.verifier('l''arrêt ferme aussi les rappels', (select arrete_le is not null from public.rappels where user_id = u));
  perform pg_temp.verifier('et sort de la liste', not exists (select 1 from public.contacts_a_suivre() x where x->>'id' = a::text));

  -- Le compte existait avant.
  u := pg_temp.compte('essai-b@exemple.fr');
  insert into public.contacts (email, ressource, page, accord_le) values ('essai-b@exemple.fr', 'pdf', '/examen-civique-pdf', now()) returning id into b;
  perform pg_temp.verifier('une ressource demandée retrouve le compte', (select user_id = u from public.contacts where id = b));
  insert into public.rappels (user_id, accepte_le) values (u, now());
  update public.rappels set arrete_le = now(), motif_arret = 'lien' where user_id = u;
  perform pg_temp.verifier('arrêter les rappels arrête la suite', (select arrete_le is not null from public.contacts where id = b));
  -- Une adresse changée dans le profil, mais pas celle de la session, ne prend pas la fiche d'un autre.
  insert into public.contacts (email) values ('essai-c@exemple.fr');
  u := pg_temp.compte('essai-d@exemple.fr');
  update public.profiles set email = 'essai-c@exemple.fr' where id = u;
  perform pg_temp.verifier('on ne prend pas la fiche d''un autre', (select user_id is null from public.contacts where email = 'essai-c@exemple.fr'));

  -- Le bilan et le ménage.
  perform pg_temp.verifier('le bilan compte l''achat', (select inscrits = 1 and achats = 1 and comptes = 1 from public.contacts_bilan where axe = 'page' and valeur = '/defi-7-jours'));
  update public.contacts set cree_le = now() - interval '14 months', accord_le = null, dernier_clic = null where email = 'essai-c@exemple.fr';
  perform pg_temp.verifier('treize mois sans un signe : effacé', public.contacts_menage() = 1);
  perform pg_temp.verifier('et lui seul', (select count(*) = 2 and bool_and(email <> 'essai-c@exemple.fr') from public.contacts where email like 'essai-%'));
  delete from public.contacts where id = a;
  perform pg_temp.verifier('effacer emporte les réponses et les envois', not exists (select 1 from public.defi_reponses where contact = a) and not exists (select 1 from public.contacts_envois where contact = a));
end $$;

-- Un navigateur ne lit ni n'écrit rien.
do $$
declare t text; r text;
begin
  foreach r in array array['anon', 'authenticated'] loop
    foreach t in array array['contacts', 'livraisons', 'defi_reponses', 'contacts_envois', 'contacts_bilan'] loop
      perform pg_temp.verifier(format('%s ne voit pas %s', r, t), not has_table_privilege(r, 'public.' || t, 'select, insert, update, delete'));
    end loop;
    perform pg_temp.verifier(format('%s n''appelle pas les fonctions', r), not has_function_privilege(r, 'public.contacts_lire(uuid)', 'execute') and not has_function_privilege(r, 'public.contacts_arreter(uuid, text)', 'execute') and not has_function_privilege(r, 'public.rappels_a_suivre()', 'execute'));
  end loop;
end $$;
rollback;
