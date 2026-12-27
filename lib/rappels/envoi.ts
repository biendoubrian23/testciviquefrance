import { livrerEnAttente, passerContacts } from '@/lib/contacts/base';
import { questionsDesRappels, type ThemeExamen } from '@/lib/questions';
import { createAdminClient } from '@/lib/supabase/admin';
import { aParis, DERNIERE_HEURE, PREMIERE_HEURE, prochainRappel, type Personne } from './decision';
import { ADRESSE, adressesRefusees, expedier, placeDuJour } from './expedier';
import { ecrire } from './modeles';

const PAR_PASSAGE = 60;

type Ligne = {
  user_id: string;
  jeton: string;
  email: string;
  prenom: string | null;
  accepte_le: string;
  test_deadline: string | null;
  procedure_type: string | null;
  examen_le: string | null;
  examen_fait: string | null;
  paiement_ouvert_le: string | null;
  score: number | null;
  total: number | null;
  reponses: { theme?: ThemeExamen; isCorrect?: boolean }[] | null;
  niveaux_reussis: number;
  derniere_activite: string | null;
  envois: { modele: string; envoye_le: string; clic_le: string | null }[];
};

const date = (d: string | null) => (d ? new Date(d) : null);

export function enPersonne(l: Ligne): Personne {
  const erreurs = new Map<ThemeExamen, number>();
  for (const r of l.reponses ?? []) if (r.theme && r.isCorrect === false) erreurs.set(r.theme, (erreurs.get(r.theme) ?? 0) + 1);
  return {
    accepteLe: new Date(l.accepte_le),
    prenom: l.prenom?.trim() || null,
    echeance: l.test_deadline,
    demarche: l.procedure_type,
    examenLe: l.examen_le,
    examenRate: l.examen_fait === 'rate',
    paiementLe: date(l.paiement_ouvert_le),
    test: l.score !== null && l.total ? { score: l.score, total: l.total } : null,
    faibles: [...erreurs].sort((a, b) => b[1] - a[1]).map(([theme]) => theme),
    niveauxReussis: l.niveaux_reussis,
    derniereActivite: date(l.derniere_activite),
    envois: l.envois.map((e) => ({ modele: e.modele, le: new Date(e.envoye_le), clic: date(e.clic_le) })),
  };
}

/** Le serveur arrive-t-il à joindre Brevo ? Un vrai appel, à notre propre adresse, que Brevo vérifie sans rien envoyer. */
export async function verifierBrevo() {
  const [refusees, questions] = await Promise.all([adressesRefusees(), questionsDesRappels()]);
  const personne: Personne = {
    accepteLe: new Date(), prenom: null, echeance: 'urgent', demarche: null, examenLe: null, examenRate: false, paiementLe: null,
    test: null, faibles: [], niveauxReussis: 0, derniereActivite: null, envois: [],
  };
  const id = crypto.randomUUID();
  const reponse = await expedier(ecrire('question-1', personne, new Date(), questions), { id, jeton: id, email: ADRESSE.email, prenom: null, modele: 'essai' }, true);
  return { ok: reponse.ok, brevo: reponse.status, adressesRefusees: refusees.size };
}

export type Bilan = { heure: number; suivis: number; envoyes: Record<string, number>; erreurs: number; refuses: number; contacts?: number; ressources?: number };

/**
 * Le passage de chaque heure (`cloudflare/worker.mjs`). La ligne d'envoi est écrite avant l'e-mail :
 * si deux passages se croisent, l'unicité (personne, modèle) n'en laisse partir qu'un. Un envoi refusé
 * efface sa ligne, et le passage suivant réessaie.
 *
 * Trois étages, une seule place : les ressources qu'on vient de demander, les rappels des comptes, puis la
 * suite des contacts (`lib/contacts`). Une panne d'un étage n'arrête pas les autres.
 */
export async function passer(maintenant = new Date()): Promise<Bilan> {
  const { heure } = aParis(maintenant);
  const bilan: Bilan = { heure, suivis: 0, envoyes: {}, erreurs: 0, refuses: 0 };
  if (heure < PREMIERE_HEURE || heure > DERNIERE_HEURE) return bilan;

  let refusees: Promise<Set<string>> | null = null;
  const lesRefusees = () => (refusees ??= adressesRefusees());
  const etage = <T>(nom: string, faire: () => Promise<T>) => faire().catch((e) => (console.error(`${nom} :`, e instanceof Error ? e.message : e), null));

  bilan.ressources = (await etage('Ressources en attente', () => livrerEnAttente(maintenant))) ?? 0;
  const place = Math.min(PAR_PASSAGE, await placeDuJour(maintenant));
  const panne = await passerRappels(bilan, maintenant, place, lesRefusees).then(() => null, (e: unknown) => e);

  const faits = Object.values(bilan.envoyes).reduce((n, x) => n + x, 0);
  const suite = bilan.erreurs < 3 && (await etage('Suite des contacts', () => passerContacts(maintenant, place - faits, lesRefusees)));
  if (suite) {
    bilan.contacts = suite.suivis;
    bilan.erreurs += suite.erreurs;
    bilan.refuses += suite.refuses;
    for (const [modele, n] of Object.entries(suite.envoyes)) bilan.envoyes[modele] = (bilan.envoyes[modele] ?? 0) + n;
  }
  if (heure === PREMIERE_HEURE) await etage('Ménage des contacts', async () => createAdminClient().rpc('contacts_menage'));
  // Le cron doit voir une panne des rappels, comme avant.
  if (panne) throw panne;
  return bilan;
}

async function passerRappels(bilan: Bilan, maintenant: Date, place: number, lesRefusees: () => Promise<Set<string>>): Promise<void> {
  const base = createAdminClient();
  const { data, error } = await base.rpc('rappels_a_suivre');
  if (error) throw new Error(`Rappels, lecture : ${error.message}`);
  const lignes = (data ?? []) as Ligne[];
  bilan.suivis = lignes.length;

  const aEnvoyer = lignes.flatMap((l) => {
    const personne = enPersonne(l);
    const modele = prochainRappel(personne, maintenant);
    return modele ? [{ l, personne, modele }] : [];
  });
  if (aEnvoyer.length === 0) return;

  const [refusees, questions] = await Promise.all([lesRefusees(), questionsDesRappels()]);

  let faits = 0;
  for (const { l, personne, modele } of aEnvoyer) {
    if (faits >= place || bilan.erreurs >= 3) break;
    if (refusees.has(l.email.toLowerCase())) {
      await base.from('rappels').update({ arrete_le: maintenant.toISOString(), motif_arret: 'adresse' }).eq('user_id', l.user_id);
      bilan.refuses++;
      continue;
    }
    const id = crypto.randomUUID();
    const { error: dejaParti } = await base.from('rappels_envois').insert({ id, user_id: l.user_id, modele, envoye_le: maintenant.toISOString() });
    if (dejaParti) continue;
    const reponse = await expedier(ecrire(modele, personne, maintenant, questions), { id, jeton: l.jeton, email: l.email, prenom: personne.prenom, modele }).catch(() => null);
    if (!reponse?.ok) {
      // Jamais l'adresse dans les journaux : ils sont gardés par l'hébergeur.
      console.error('Rappel refusé par Brevo :', modele, reponse?.status ?? 'réseau', (await reponse?.text().catch(() => ''))?.slice(0, 200));
      await base.from('rappels_envois').delete().eq('id', id);
      bilan.erreurs++;
      continue;
    }
    faits++;
    bilan.envoyes[modele] = (bilan.envoyes[modele] ?? 0) + 1;
  }
}
