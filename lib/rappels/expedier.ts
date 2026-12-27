import { createAdminClient } from '@/lib/supabase/admin';
import { aParis } from './decision';
import { enHtml, enTexte, type Message } from './modeles';

/** La seule porte vers Brevo pour les rappels et pour la suite des contacts : même adresse, même plafond du jour. */
const SITE = 'https://www.testciviquefrance.fr';
export const ADRESSE = { name: 'Test Civique France', email: 'notification@testciviquefrance.fr' };
/** Le compte Brevo gratuit envoie 300 e-mails par jour : on en garde 50 pour le formulaire de contact et le reste. */
export const PAR_JOUR = 250;

/** `BREVO_URL` : une boîte d'essai sur son ordinateur (`scripts/boite-essai.mjs`). Vide en ligne. */
export const brevo = (chemin: string, corps?: unknown) =>
  fetch(`${process.env.BREVO_URL || 'https://api.brevo.com/v3'}${chemin}`, {
    method: corps ? 'POST' : 'GET',
    headers: { accept: 'application/json', 'content-type': 'application/json', 'api-key': process.env.BREVO_API_KEY ?? '' },
    body: corps ? JSON.stringify(corps) : undefined,
  });

/** Les adresses qui n'existent pas, ou qui ont signalé un de nos e-mails comme indésirable : on n'y écrit plus. */
export async function adressesRefusees(): Promise<Set<string>> {
  const reponse = await brevo('/smtp/blockedContacts?limit=100&sort=desc');
  if (!reponse.ok) throw new Error(`Brevo, adresses refusées : HTTP ${reponse.status}`);
  const { contacts = [] } = (await reponse.json()) as { contacts?: { email: string }[] };
  return new Set(contacts.map((c) => c.email.toLowerCase()));
}

type Destinataire = Parameters<typeof enHtml>[1] & { email: string; modele: string; /** Le premier mot-clé chez Brevo. */ etiquette?: string; /** L'arrêt en un appui de la messagerie (RFC 8058). */ arret?: string };
export function expedier(m: Message, a: Destinataire, essai = false): Promise<Response> {
  return brevo('/smtp/email', {
    sender: ADRESSE,
    replyTo: ADRESSE,
    to: [{ email: a.email, ...(a.prenom && { name: a.prenom }) }],
    subject: m.sujet,
    htmlContent: enHtml(m, a),
    textContent: enTexte(m, a),
    tags: [a.etiquette ?? 'rappel', a.modele],
    headers: {
      'List-Unsubscribe': `<${a.arret ?? `${SITE}/api/rappels/arret?j=${a.jeton}`}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
      ...(essai && { 'X-Sib-Sandbox': 'drop' }),
    },
  });
}

/** Combien d'e-mails peuvent encore partir aujourd'hui, rappels, suite et ressources confondus. */
export async function placeDuJour(maintenant: Date): Promise<number> {
  const admin = createAdminClient();
  const depuis = `${aParis(maintenant).jour}T00:00:00+01:00`;
  const partis = await Promise.all((['rappels_envois', 'contacts_envois'] as const).map((t) => admin.from(t).select('id', { count: 'exact', head: true }).gte('envoye_le', depuis)));
  return Math.max(0, PAR_JOUR - partis.reduce((n, { count }) => n + (count ?? 0), 0));
}
