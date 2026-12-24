import { createAdminClient } from '@/lib/supabase/admin';
import { aParis } from './decision';

/** Les réglages des rappels, écrits par le serveur seulement. La personne est désignée par sa session, ou par le jeton de ses e-mails. */
export type Qui = { compte: string } | { jeton: string };
export type Etat = { actif: boolean; examenLe: string | null };

export const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const LISTE_MARKETING = 7;

/** Une date d'examen possible : d'aujourd'hui à dans deux ans. */
export function dateExamen(valeur: unknown): string | null {
  if (typeof valeur !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valeur) || Number.isNaN(Date.parse(valeur))) return null;
  const { jour } = aParis(new Date());
  return valeur >= jour && Date.parse(valeur) - Date.parse(jour) < 731 * 24 * 3600 * 1000 ? valeur : null;
}

const filtre = (qui: Qui): [string, string] => ('compte' in qui ? ['user_id', qui.compte] : ['jeton', qui.jeton]);

export async function lire(qui: Qui): Promise<Etat | null> {
  const { data } = await createAdminClient().from('rappels').select('accepte_le, arrete_le, examen_le').eq(...filtre(qui)).maybeSingle();
  return data && { actif: Boolean(data.accepte_le) && !data.arrete_le, examenLe: data.examen_le };
}

async function modifier(qui: Qui, champs: Record<string, unknown>): Promise<string | null> {
  const { data, error } = await createAdminClient().from('rappels').update(champs).eq(...filtre(qui)).select('user_id').maybeSingle();
  if (error) console.error('Rappels, réglage :', error.message);
  return data?.user_id ?? null;
}

const maintenant = () => new Date().toISOString();

/** L'accord, avec sa date et l'écran où il a été donné : la preuve que la loi demande. */
export async function accepter(compte: string, origine: string, examenLe: string | null): Promise<boolean> {
  const admin = createAdminClient();
  const { error } = await admin.from('rappels').upsert(
    { user_id: compte, accepte_le: maintenant(), origine, arrete_le: null, motif_arret: null, ...(examenLe && { examen_le: examenLe }) },
    { onConflict: 'user_id' },
  );
  if (error) {
    console.error('Rappels, accord :', error.message);
    return false;
  }
  await listeMarketing(compte, true);
  return true;
}

export async function refuser(compte: string): Promise<boolean> {
  const { error } = await createAdminClient()
    .from('rappels')
    .upsert({ user_id: compte, arrete_le: maintenant(), motif_arret: 'refus' }, { onConflict: 'user_id' });
  if (error) console.error('Rappels, refus :', error.message);
  return !error;
}

export async function arreter(qui: Qui, motif: string): Promise<boolean> {
  const compte = await modifier(qui, { arrete_le: maintenant(), motif_arret: motif });
  if (compte) await listeMarketing(compte, false);
  return compte !== null;
}

/** Reprendre après un arrêt, depuis un lien d'e-mail : l'accord avait déjà été donné. */
export const reprendre = async (qui: Qui) => (await modifier(qui, { arrete_le: null, motif_arret: null })) !== null;

export const noterDate = async (qui: Qui, examenLe: string) => (await modifier(qui, { examen_le: examenLe, examen_fait: null })) !== null;

/** Réussi : plus rien. Raté : la date passée s'efface, et les révisions reprennent. */
export const noterResultat = async (qui: Qui, resultat: 'reussi' | 'rate') =>
  (await modifier(qui, { examen_fait: resultat, ...(resultat === 'rate' && { examen_le: null }) })) !== null;

export const noterPaiementOuvert = async (compte: string) => (await modifier({ compte }, { paiement_ouvert_le: maintenant() })) !== null;

/** La liste « marketing test civique » de Brevo suit l'accord. Un échec chez Brevo n'empêche jamais un réglage. */
async function listeMarketing(compte: string, ajouter: boolean): Promise<void> {
  try {
    const { data } = await createAdminClient().from('profiles').select('email, prenom').eq('id', compte).maybeSingle();
    if (!data?.email || !process.env.BREVO_API_KEY) return;
    const entetes = { 'content-type': 'application/json', 'api-key': process.env.BREVO_API_KEY };
    const reponse = ajouter
      ? await fetch('https://api.brevo.com/v3/contacts', {
          method: 'POST',
          headers: entetes,
          body: JSON.stringify({ email: data.email, attributes: { PRENOM: data.prenom ?? '' }, listIds: [LISTE_MARKETING], updateEnabled: true }),
        })
      : await fetch(`https://api.brevo.com/v3/contacts/${encodeURIComponent(data.email)}`, {
          method: 'PUT',
          headers: entetes,
          body: JSON.stringify({ unlinkListIds: [LISTE_MARKETING] }),
        });
    if (!reponse.ok) console.error('Rappels, liste Brevo :', reponse.status);
  } catch (e) {
    console.error('Rappels, liste Brevo :', e);
  }
}
