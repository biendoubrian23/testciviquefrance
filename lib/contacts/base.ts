import { banqueDuDefi, type ThemeExamen } from '@/lib/questions';
import { aParis } from '@/lib/rappels/decision';
import { expedier, placeDuJour } from '@/lib/rappels/expedier';
import type { Message } from '@/lib/rappels/modeles';
import { UUID } from '@/lib/rappels/reglages';
import { createAdminClient } from '@/lib/supabase/admin';
import { texteLu } from './accord';
import { EQUIVALENT, JOURS_DEFI, passerAvant, prochainMessage, situation, type Choix, type Contact, type Demarche, type EnvoiFait, type ReponseDefi } from './cerveau';
import { ouverte, parCourriel, QUESTION_PUBLIQUE, questionDuJour, rendu, type Rendu } from './defi';
import { lienDe, livrer as ecrireLivraison, rediger } from './messages';
import { lireDonnees, POIDS, type DonneesPlanning } from './planning';
import type { IdRessource } from './ressources';

/** Le lien entre la base et la suite d'e-mails. Tout passe par la clé de service ; une personne est désignée par le jeton de ses e-mails. */
const SITE = 'https://www.testciviquefrance.fr';
/** Sur les 250 e-mails du jour, 180 au plus pour les ressources demandées : une vague de demandes ne prive personne de ses rappels. */
const LIVRAISONS_PAR_JOUR = 180;
const THEMES = Object.keys(POIDS) as ThemeExamen[];
const verifier = ({ error }: { error: { message: string } | null }, quoi: string) => {
  if (error) throw new Error(`${quoi} : ${error.message}`);
};

/* ---------- Lire ---------- */

type Ligne = {
  id: string; email: string; jeton: string; user_id: string | null; ressource: string | null; demarche: Demarche | null; examen_le: string | null; examen_fait: 'reussi' | 'rate' | null;
  examen_fait_le: string | null; minutes: number | null; faibles: ThemeExamen[]; accord_le: string | null; arrete_le: string | null; defi_debut: string | null; dernier_clic: string | null;
  prenom: string | null; procedure_type: string | null; paye: boolean; rappels: boolean; test: Contact['test']; reponses: { theme?: ThemeExamen; isCorrect?: boolean }[] | null;
  series: number; activite: string | null; defi: ReponseDefi[];
  envois: { modele: string; cle: string; jour: string | null; envoye_le: string; clic_le: string | null }[];
  envois_rappels: { modele: string; envoye_le: string; clic_le: string | null }[];
};
export type Fiche = Contact & { email: string; jeton: string };

const date = (d: string | null) => (d ? new Date(d) : null);
const DEMARCHES: Record<string, Demarche> = { naturalization: 'NAT', residence_permit: 'CSP', resident_card: 'CR' };
const CONTACT_DU_RAPPEL = Object.fromEntries(Object.entries(EQUIVALENT).map(([contact, rappel]) => [rappel, contact]));

export function enContact(l: Ligne): Fiche {
  const erreurs = new Map<ThemeExamen, number>();
  for (const r of l.reponses ?? []) if (r.theme && r.isCorrect === false) erreurs.set(r.theme, (erreurs.get(r.theme) ?? 0) + 1);
  const jourDe = (d: string) => aParis(new Date(d)).jour;
  const resultat = l.examen_fait_le ? jourDe(l.examen_fait_le) : 'date';
  // Un rappel déjà reçu ferme le même message ici : un moment a sa date dans sa clé.
  const cleDuRappel = (modele: string) => {
    const m = CONTACT_DU_RAPPEL[modele];
    return !m ? `rappel_${modele}` : m === 'repasser' ? `repasser_${resultat}` : ['semaine', 'veille', 'lendemain'].includes(m) ? `${m}_${l.examen_le}` : m;
  };
  const envois: EnvoiFait[] = [
    ...l.envois.map((e) => ({ modele: e.modele, cle: e.cle, jour: e.jour ?? jourDe(e.envoye_le), le: Date.parse(e.envoye_le), clic: e.clic_le !== null, auto: e.jour !== null })),
    ...l.envois_rappels.map((e) => ({ modele: `rappel_${e.modele}`, cle: cleDuRappel(e.modele), jour: jourDe(e.envoye_le), le: Date.parse(e.envoye_le), clic: e.clic_le !== null, auto: true })),
  ];
  const clics = [l.dernier_clic, ...l.envois_rappels.map((e) => e.clic_le)].filter((d): d is string => d !== null).sort();
  return {
    id: l.id, email: l.email, jeton: l.jeton,
    accordLe: date(l.accord_le), arrete: l.arrete_le !== null, rappels: l.rappels, compte: l.user_id !== null, paye: l.paye,
    prenom: l.prenom?.trim() || null, demarche: l.demarche ?? DEMARCHES[l.procedure_type ?? ''] ?? null,
    examenLe: l.examen_le, resultat: l.examen_fait, resultatLe: date(l.examen_fait_le), minutes: l.minutes,
    faibles: [...new Set([...l.faibles, ...[...erreurs].sort((a, b) => b[1] - a[1]).map(([t]) => t)])],
    test: l.test, series: l.series, activite: date(l.activite), dernierClic: clics.length ? new Date(clics.at(-1)!) : null,
    defiDebut: l.defi_debut, defi: l.defi, envois,
  };
}

async function parId(id: string): Promise<Fiche | null> {
  const r = await createAdminClient().rpc('contacts_lire', { p_contact: id });
  verifier(r, 'Contact');
  return r.data ? enContact(r.data as Ligne) : null;
}
export async function parJeton(jeton: string): Promise<Fiche | null> {
  if (!UUID.test(jeton)) return null;
  // Une panne n'est pas un lien inconnu : elle remonte, et la page dit de réessayer.
  const r = await createAdminClient().from('contacts').select('id').eq('jeton', jeton).maybeSingle();
  verifier(r, 'Contact');
  return r.data ? parId(r.data.id) : null;
}

/* ---------- Envoyer ---------- */

const RAISON = {
  suite: 'Vous recevez cet e-mail parce que vous avez demandé le défi 7 jours et nos conseils.',
  seule: 'Vous recevez cet e-mail parce que vous venez de demander cette ressource sur notre site.',
};
type Depart = { p: Fiche; envoi: string; modele: string; livraison?: string; suite: boolean };
function envoyer(m: Message, { p, envoi, modele, livraison, suite }: Depart): Promise<Response> {
  const faites = p.defi.filter((d) => d.choix !== null).length;
  const jour = p.defi.find((d) => d.choix === null)?.jour ?? Math.min(faites + 1, JOURS_DEFI);
  const reglages = `${SITE}/mes-emails/${p.jeton}`;
  return expedier(m, {
    id: envoi, jeton: p.jeton, email: p.email, prenom: p.prenom, modele, etiquette: 'suite', arret: `${SITE}/api/contacts/arret?j=${p.jeton}`,
    autre: {
      vers: lienDe(SITE, { jeton: p.jeton, envoi, modele, livraison, defi: jour }),
      raison: suite ? RAISON.suite : RAISON.seule,
      arret: suite ? reglages : `${reglages}?etat=effacer`,
      arreter: suite ? 'Arrêter ces e-mails' : 'Ce n’est pas vous ? Effacer cette adresse',
      changer: suite ? `${reglages}?etat=date` : null,
    },
  });
}

/** Envoie une ressource demandée. Une seule fois : la ligne est prise avant l'envoi, et rendue s'il échoue. */
export async function livrer(id: string, maintenant = new Date()): Promise<boolean> {
  const base = createAdminClient();
  const prise = await base.from('livraisons').update({ envoyee_le: maintenant.toISOString() }).eq('id', id).is('envoyee_le', null).select('contact, ressource, donnees, accord, appliquee_le').maybeSingle();
  verifier(prise, 'Livraison');
  if (!prise.data) return false;
  const l = prise.data as { contact: string; ressource: IdRessource; donnees: Partial<DonneesPlanning>; accord: boolean; appliquee_le: string | null };
  const envoi = crypto.randomUUID();
  const modele = `ressource_${l.ressource}`;
  const rendre = () => Promise.all([base.from('livraisons').update({ envoyee_le: null }).eq('id', id), base.from('contacts_envois').delete().eq('id', envoi)]);
  try {
    const p = await parId(l.contact);
    if (!p) return false;
    verifier(await base.from('contacts_envois').insert({ id: envoi, contact: p.id, modele, cle: `livraison_${id}`, livraison: id, envoye_le: maintenant.toISOString() }), 'Livraison');
    const suite = p.rappels ? 'rappels' : p.defiDebut && p.envois.every((e) => !e.modele.startsWith('defi_')) ? 'demain' : null;
    const m = ecrireLivraison({ ressource: l.ressource, donnees: l.donnees, accord: l.accord, confirmer: l.accord && l.appliquee_le === null, suite });
    const reponse = await envoyer(m, { p, envoi, modele, livraison: id, suite: l.accord });
    if (reponse.ok) return true;
    console.error('Ressource refusée par Brevo :', modele, reponse.status);
  } catch (e) {
    console.error('Ressource pas envoyée :', modele, e instanceof Error ? e.message : e);
  }
  await rendre();
  return false;
}

/** Reste-t-il de la place pour les ressources demandées aujourd'hui ? */
export async function placePourLivrer(maintenant = new Date()): Promise<number> {
  const { count } = await createAdminClient().from('livraisons').select('id', { count: 'exact', head: true }).gte('envoyee_le', `${aParis(maintenant).jour}T00:00:00+01:00`);
  return Math.min(LIVRAISONS_PAR_JOUR - (count ?? 0), await placeDuJour(maintenant));
}

/** Les ressources qui n'ont pas pu partir (plafond du jour, panne) : reprises à chaque passage, pendant trois jours. */
export async function livrerEnAttente(maintenant = new Date()): Promise<number> {
  const ilYA = (minutes: number) => new Date(maintenant.getTime() - minutes * 60_000).toISOString();
  const { data, error } = await createAdminClient().from('livraisons').select('id').is('envoyee_le', null).lt('cree_le', ilYA(5)).gt('cree_le', ilYA(3 * 1440)).order('cree_le').limit(25);
  if (error) throw new Error(`Livraisons : ${error.message}`);
  const place = data.length ? await placePourLivrer(maintenant) : 0;
  let parties = 0;
  for (const { id } of data.slice(0, Math.max(0, place))) if (await livrer(id, maintenant)) parties++;
  return parties;
}

/** Tous ceux à qui la suite peut écrire, par paquets. */
async function aSuivre(): Promise<Fiche[]> {
  const base = createAdminClient();
  const tous: Fiche[] = [];
  let apres: string | null = null;
  for (;;) {
    const reponse = await base.rpc('contacts_a_suivre', { p_apres: apres });
    if (reponse.error) throw new Error(`Contacts, lecture : ${reponse.error.message}`);
    const lot = (reponse.data ?? []) as Ligne[];
    tous.push(...lot.map(enContact));
    if (lot.length < 500) return tous;
    apres = lot[lot.length - 1].id;
  }
}

type Passage = { suivis: number; envoyes: Record<string, number>; erreurs: number; refuses: number };
/** La suite, dans le même passage que les rappels et avec la place qu'ils laissent. */
export async function passerContacts(maintenant: Date, place: number, refusees: () => Promise<Set<string>>): Promise<Passage> {
  const bilan: Passage = { suivis: 0, envoyes: {}, erreurs: 0, refuses: 0 };
  const base = createAdminClient();
  const personnes = await aSuivre();
  bilan.suivis = personnes.length;
  const aEcrire = personnes
    .flatMap((p) => {
      const choix = prochainMessage(p, maintenant);
      return choix ? [{ p, choix, reste: situation(p, maintenant).reste }] : [];
    })
    .sort(passerAvant);
  if (aEcrire.length === 0 || place <= 0) return bilan;
  const [bloquees, banque] = await Promise.all([refusees(), banqueDuDefi()]);
  let faits = 0;
  for (const { p, choix } of aEcrire) {
    if (faits >= place || bilan.erreurs >= 3) break;
    if (bloquees.has(p.email)) {
      await base.from('contacts').update({ arrete_le: maintenant.toISOString(), motif_arret: 'adresse' }).eq('id', p.id);
      bilan.refuses++;
      continue;
    }
    const parti = await ecrireA(p, choix, maintenant, banque);
    if (parti === null) continue;
    if (!parti) {
      bilan.erreurs++;
      continue;
    }
    faits++;
    bilan.envoyes[choix.modele] = (bilan.envoyes[choix.modele] ?? 0) + 1;
  }
  return bilan;
}

/** La ligne est écrite avant l'e-mail : l'unicité et `une_seule_voix` arrêtent un doublon (`null`). */
async function ecrireA(p: Fiche, choix: Choix, maintenant: Date, banque: Awaited<ReturnType<typeof banqueDuDefi>>): Promise<boolean | null> {
  const base = createAdminClient();
  const envoi = crypto.randomUUID();
  const { error } = await base.from('contacts_envois').insert({ id: envoi, contact: p.id, modele: choix.modele, cle: choix.cle, jour: aParis(maintenant).jour, envoye_le: maintenant.toISOString() });
  if (error) return null;
  try {
    const jour = Number(/^defi_(\d)$/.exec(choix.modele)?.[1] ?? 0);
    const question = jour ? questionDuJour(jour, p, banque) : null;
    if (question) await poser(p.id, jour, question);
    const reponse = await envoyer(rediger(choix, p, maintenant, banque, question), { p, envoi, modele: choix.modele, suite: true });
    if (reponse.ok) return true;
    // Jamais l'adresse dans les journaux : ils sont gardés par l'hébergeur.
    console.error('Suite refusée par Brevo :', choix.modele, reponse.status);
  } catch (e) {
    console.error('Suite pas envoyée :', choix.modele, e instanceof Error ? e.message : e);
  }
  await base.from('contacts_envois').delete().eq('id', envoi);
  return false;
}

/** Range la question d'un jour : c'est elle que la page montrera, même si le stock change. */
const poser = async (contact: string, jour: number, q: { question: string; theme: string; niveau: number }) =>
  verifier(await createAdminClient().from('defi_reponses').upsert({ contact, jour, question: q.question, theme: q.theme, niveau: q.niveau }, { onConflict: 'contact,jour', ignoreDuplicates: true }), 'Défi');

/* ---------- Demander une ressource ---------- */

export type Demande = { ressource: IdRessource; email: string; donnees: unknown; accord: boolean; page: string };
/** Ce qui est gardé d'une demande : `null` quand elle est illisible. */
async function preparer({ ressource, donnees }: Demande, auj: string): Promise<{ donnees: object; utile: object } | null> {
  const d = (donnees ?? {}) as { demarche?: Demarche; choix?: unknown; faibles?: unknown };
  if (ressource === 'planning') {
    const p = lireDonnees(donnees, auj);
    return p && { donnees: p, utile: { demarche: p.demarche, minutes: p.minutes, ...(p.examen && { examen_le: p.examen }) } };
  }
  if (ressource === 'pdf') return ['CSP', 'CR', 'NAT'].includes(d.demarche ?? '') ? { donnees: { demarche: d.demarche }, utile: { demarche: d.demarche } } : null;
  if (d.choix === undefined || d.choix === null) {
    // Venu du test gratuit : les thèmes ratés, pour que le défi commence par eux.
    const faibles = Array.isArray(d.faibles) ? THEMES.filter((t) => (d.faibles as unknown[]).includes(t)).sort((a, b) => (d.faibles as string[]).indexOf(a) - (d.faibles as string[]).indexOf(b)) : [];
    return { donnees: {}, utile: faibles.length ? { faibles } : {} };
  }
  if (!Number.isInteger(d.choix) || (d.choix as number) < 0 || (d.choix as number) > 3) return null;
  const q = (await banqueDuDefi()).get(QUESTION_PUBLIQUE)!;
  return { donnees: {}, utile: { jour1: { question: QUESTION_PUBLIQUE, theme: q.theme, niveau: q.niveau, choix: d.choix, juste: d.choix === q.bonne } } };
}

/**
 * Range la demande et rend son numéro. Une adresse neuve est prête tout de suite ; une adresse déjà connue, ou celle d'un
 * compte, attend le clic qui prouve que c'est bien elle. `trop` : la même adresse a déjà beaucoup reçu aujourd'hui.
 */
export async function ranger(demande: Demande, maintenant = new Date()): Promise<{ id: string } | 'illisible' | 'trop'> {
  const base = createAdminClient();
  const { ressource, email, accord, page } = demande;
  const pret = await preparer(demande, aParis(maintenant).jour);
  if (!pret) return 'illisible';
  const cree = await base.from('contacts').upsert({ email, ressource, page }, { onConflict: 'email', ignoreDuplicates: true }).select('id, user_id');
  verifier(cree, 'Contact');
  const neuf = cree.data?.[0] ?? null;
  let contact = neuf?.id as string | undefined;
  if (!contact) {
    const deja = await base.from('contacts').select('id').eq('email', email).single();
    verifier(deja, 'Contact');
    contact = deja.data!.id as string;
    const depuis = (heures: number) => new Date(maintenant.getTime() - heures * 3_600_000).toISOString();
    const recentes = await base.from('livraisons').select('ressource, cree_le').eq('contact', contact).gte('cree_le', depuis(24));
    verifier(recentes, 'Livraisons');
    if (recentes.data!.length >= 4) return 'trop';
  }
  const l = await base.from('livraisons').insert({ contact, ressource, ...pret, accord, page, texte: accord ? texteLu(ressource) : null }).select('id').single();
  verifier(l, 'Livraison');
  const id = l.data!.id as string;
  if (neuf && !neuf.user_id) verifier(await base.rpc('appliquer_livraison', { p_livraison: id }), 'Livraison');
  return { id };
}

export type Livree = { ressource: IdRessource; donnees: DonneesPlanning; accord: boolean; appliquee: boolean; jeton: string };
/** La page privée d'une ressource. */
export async function lireLivraison(id: string): Promise<Livree | null> {
  if (!UUID.test(id)) return null;
  const { data, error } = await createAdminClient().from('livraisons').select('ressource, donnees, accord, appliquee_le, contacts(jeton)').eq('id', id).maybeSingle();
  verifier({ error }, 'Livraison');
  if (!data) return null;
  const { jeton } = data.contacts as unknown as { jeton: string };
  return { ressource: data.ressource as IdRessource, donnees: data.donnees as DonneesPlanning, accord: data.accord, appliquee: data.appliquee_le !== null, jeton };
}

/* ---------- Ce que la personne fait ---------- */

/** Un lien d'e-mail vraiment ouvert. Jamais sur la simple lecture d'une adresse : les messageries ouvrent tout. */
export async function cliquer(envoi: string): Promise<void> {
  if (UUID.test(envoi)) verifier(await createAdminClient().rpc('contacts_cliquer', { p_envoi: envoi }), 'Clic');
}

export type JourDeDefi = { question: { id: number; question: string; options: string[]; theme: ThemeExamen }; rendu: Rendu | null };
/** Ce que montre la page d'un jour : la question sans sa réponse, et la correction si elle est déjà faite. `null` : pas encore ouverte. */
export async function lireJour(p: Fiche, jour: number): Promise<JourDeDefi | null> {
  const auj = aParis(new Date()).jour;
  if (!ouverte(p, jour, auj)) return null;
  const banque = await banqueDuDefi();
  const q = banque.get(questionDuJour(jour, p, banque).question);
  return q ? { question: { id: q.id, question: q.question, options: q.options, theme: q.theme }, rendu: rendu(p, jour, banque, auj) } : null;
}
/** Range une réponse. La première compte : un deuxième appui, ou un autre appareil, retrouve la même correction. */
export async function repondre(jeton: string, jour: number, choix: number): Promise<Rendu | null> {
  const p = await parJeton(jeton);
  const auj = aParis(new Date()).jour;
  if (!p || !ouverte(p, jour, auj)) return null;
  const base = createAdminClient();
  const banque = await banqueDuDefi();
  const q = questionDuJour(jour, p, banque);
  await poser(p.id, jour, q);
  verifier(await base.from('defi_reponses').update({ choix, juste: banque.get(q.question)!.bonne === choix, le: new Date().toISOString() }).eq('contact', p.id).eq('jour', jour).is('choix', null), 'Défi');
  const apres = await parId(p.id);
  return apres && rendu(apres, jour, banque, auj);
}
export const defiParCourriel = (p: Fiche) => parCourriel(p, aParis(new Date()).jour);

/** L'arrêt vaut pour toute la voix : la suite, et les rappels du compte s'il y en a. */
export async function arreter(jeton: string, motif: string): Promise<boolean> {
  if (!UUID.test(jeton)) return false;
  const r = await createAdminClient().rpc('contacts_arreter', { p_jeton: jeton, p_motif: motif });
  if (r.error) console.error('Contacts, arrêt :', r.error.message);
  return r.data === true;
}

const compteDe = async (jeton: string) => (await createAdminClient().from('contacts').select('user_id').eq('jeton', jeton).maybeSingle()).data?.user_id as string | null | undefined;
async function modifier(jeton: string, contact: object, rappels: object): Promise<boolean> {
  if (!UUID.test(jeton)) return false;
  const base = createAdminClient();
  const compte = await compteDe(jeton);
  // Les rappels d'abord : leur déclencheur recopie la date et le résultat vers le contact.
  if (compte) verifier(await base.from('rappels').update(rappels).eq('user_id', compte), 'Rappels');
  const r = await base.from('contacts').update(contact).eq('jeton', jeton).select('id');
  verifier(r, 'Contact');
  return r.data!.length > 0;
}
/** Une nouvelle date : la préparation repart, et les moments de l'ancienne ne partent plus. */
export const noterDate = (jeton: string, examenLe: string) => modifier(jeton, { examen_le: examenLe, examen_fait: null, examen_fait_le: null }, { examen_le: examenLe, examen_fait: null });
/** Raté : la date passée s'efface. Réussi : plus rien ne part. */
export const noterResultat = (jeton: string, resultat: 'reussi' | 'rate') => {
  const champs = { examen_fait: resultat, ...(resultat === 'rate' && { examen_le: null }) };
  return modifier(jeton, { ...champs, examen_fait_le: new Date().toISOString() }, champs);
};
/** Reprendre après un arrêt : l'accord avait déjà été donné, la personne le redemande elle-même. */
export const reprendre = (jeton: string) => modifier(jeton, { arrete_le: null, motif_arret: null, dernier_clic: new Date().toISOString() }, { arrete_le: null, motif_arret: null });
export const noterOffreVue = async (jeton: string) => verifier(await createAdminClient().from('contacts').update({ offre_vue_le: new Date().toISOString() }).eq('jeton', jeton), 'Offre');

/** Le droit d'effacer : la fiche, ses réponses et ses envois. Les rappels d'un compte s'arrêtent ; le compte se supprime dans ses paramètres. */
export async function effacer(jeton: string): Promise<boolean> {
  if (!(await arreter(jeton, 'effacé'))) return false;
  const r = await createAdminClient().from('contacts').delete().eq('jeton', jeton).select('id');
  verifier(r, 'Effacer');
  return r.data!.length > 0;
}
