import { questionsDesRappels, type ThemeExamen } from '@/lib/questions';
import { createAdminClient } from '@/lib/supabase/admin';
import { aParis, DERNIERE_HEURE, PREMIERE_HEURE, prochainRappel, type Personne } from './decision';
import { ecrire, enHtml, enTexte, type Message } from './modeles';

const BREVO = 'https://api.brevo.com/v3';
const SITE = 'https://www.testciviquefrance.fr';
const ADRESSE = { name: 'Test Civique France', email: 'notification@testciviquefrance.fr' };
/** Le compte Brevo gratuit envoie 300 e-mails par jour : on en garde 50 pour le formulaire de contact et le reste. */
const PAR_JOUR = 250;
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

const brevo = (chemin: string, corps?: unknown) =>
  fetch(`${BREVO}${chemin}`, {
    method: corps ? 'POST' : 'GET',
    headers: { accept: 'application/json', 'content-type': 'application/json', 'api-key': process.env.BREVO_API_KEY ?? '' },
    body: corps ? JSON.stringify(corps) : undefined,
  });

/** Les adresses qui n'existent pas, ou qui ont signalé un de nos e-mails comme indésirable : on n'y écrit plus. */
async function adressesRefusees(): Promise<Set<string>> {
  const reponse = await brevo('/smtp/blockedContacts?limit=100&sort=desc');
  if (!reponse.ok) throw new Error(`Brevo, adresses refusées : HTTP ${reponse.status}`);
  const { contacts = [] } = (await reponse.json()) as { contacts?: { email: string }[] };
  return new Set(contacts.map((c) => c.email.toLowerCase()));
}

export async function envoyerMessage(m: Message, a: { id: string; jeton: string; email: string; prenom: string | null; modele: string }, essai = false): Promise<Response> {
  return brevo('/smtp/email', {
    sender: ADRESSE,
    replyTo: ADRESSE,
    to: [{ email: a.email, ...(a.prenom && { name: a.prenom }) }],
    subject: m.sujet,
    htmlContent: enHtml(m, a),
    textContent: enTexte(m, a),
    tags: ['rappel', a.modele],
    headers: {
      'List-Unsubscribe': `<${SITE}/api/rappels/arret?j=${a.jeton}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      ...(essai && { 'X-Sib-Sandbox': 'drop' }),
    },
  });
}

/** Le serveur arrive-t-il à joindre Brevo ? Un vrai appel, à notre propre adresse, que Brevo vérifie sans rien envoyer. */
export async function verifierBrevo() {
  const [refusees, questions] = await Promise.all([adressesRefusees(), questionsDesRappels()]);
  const personne: Personne = {
    accepteLe: new Date(), prenom: null, echeance: 'urgent', demarche: null, examenLe: null, examenRate: false, paiementLe: null,
    test: null, faibles: [], niveauxReussis: 0, derniereActivite: null, envois: [],
  };
  const id = crypto.randomUUID();
  const reponse = await envoyerMessage(ecrire('question-1', personne, new Date(), questions), { id, jeton: id, email: ADRESSE.email, prenom: null, modele: 'essai' }, true);
  return { ok: reponse.ok, brevo: reponse.status, adressesRefusees: refusees.size };
}

export type Bilan = { heure: number; suivis: number; envoyes: Record<string, number>; erreurs: number; refuses: number };

/**
 * Le passage de chaque heure (`cloudflare/worker.mjs`). La ligne d'envoi est écrite avant l'e-mail :
 * si deux passages se croisent, l'unicité (personne, modèle) n'en laisse partir qu'un. Un envoi refusé
 * efface sa ligne, et le passage suivant réessaie.
 */
export async function passer(maintenant = new Date()): Promise<Bilan> {
  const { heure, jour } = aParis(maintenant);
  const bilan: Bilan = { heure, suivis: 0, envoyes: {}, erreurs: 0, refuses: 0 };
  if (heure < PREMIERE_HEURE || heure > DERNIERE_HEURE) return bilan;

  const admin = createAdminClient();
  const { data, error } = await admin.rpc('rappels_a_suivre');
  if (error) throw new Error(`Rappels, lecture : ${error.message}`);
  const lignes = (data ?? []) as Ligne[];
  bilan.suivis = lignes.length;

  const aEnvoyer = lignes.flatMap((l) => {
    const personne = enPersonne(l);
    const modele = prochainRappel(personne, maintenant);
    return modele ? [{ l, personne, modele }] : [];
  });
  if (aEnvoyer.length === 0) return bilan;

  const { count } = await admin.from('rappels_envois').select('id', { count: 'exact', head: true }).gte('envoye_le', `${jour}T00:00:00+01:00`);
  const place = Math.min(PAR_PASSAGE, PAR_JOUR - (count ?? 0));
  const [refusees, questions] = await Promise.all([adressesRefusees(), questionsDesRappels()]);

  let faits = 0;
  for (const { l, personne, modele } of aEnvoyer) {
    if (faits >= place || bilan.erreurs >= 3) break;
    if (refusees.has(l.email.toLowerCase())) {
      await admin.from('rappels').update({ arrete_le: maintenant.toISOString(), motif_arret: 'adresse' }).eq('user_id', l.user_id);
      bilan.refuses++;
      continue;
    }
    const id = crypto.randomUUID();
    const { error: dejaParti } = await admin.from('rappels_envois').insert({ id, user_id: l.user_id, modele, envoye_le: maintenant.toISOString() });
    if (dejaParti) continue;
    const reponse = await envoyerMessage(ecrire(modele, personne, maintenant, questions), { id, jeton: l.jeton, email: l.email, prenom: personne.prenom, modele }).catch(() => null);
    if (!reponse?.ok) {
      // Jamais l'adresse dans les journaux : ils sont gardés par l'hébergeur.
      console.error('Rappel refusé par Brevo :', modele, reponse?.status ?? 'réseau', (await reponse?.text().catch(() => ''))?.slice(0, 200));
      await admin.from('rappels_envois').delete().eq('id', id);
      bilan.erreurs++;
      continue;
    }
    faits++;
    bilan.envoyes[modele] = (bilan.envoyes[modele] ?? 0) + 1;
  }
  return bilan;
}
