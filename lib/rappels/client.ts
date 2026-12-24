import type { Etat } from './reglages';

type Demande =
  | { action: 'accepter'; origine: 'accueil' | 'parametres'; examenLe?: string }
  | { action: 'accepter' | 'refuser' | 'arreter' | 'paiement' }
  | { action: 'date'; examenLe: string }
  | { action: 'resultat'; resultat: 'reussi' | 'rate' };

/** Règle ses rappels. `keepalive` : l'envoi survit à un changement de page. */
export async function reglerRappels(demande: Demande, jeton?: string): Promise<boolean> {
  try {
    const reponse = await fetch('/api/rappels', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...demande, jeton }),
      keepalive: true,
    });
    return reponse.ok && ((await reponse.json()) as { ok: boolean }).ok;
  } catch {
    return false;
  }
}

/** `'inconnu'` : le lien ne correspond à personne. `null` : pas de réponse. */
export async function lireRappels(jeton?: string): Promise<Etat | 'inconnu' | null> {
  try {
    const reponse = await fetch(`/api/rappels${jeton ? `?j=${encodeURIComponent(jeton)}` : ''}`);
    if (reponse.status === 404) return 'inconnu';
    return reponse.ok ? ((await reponse.json()) as Etat) : null;
  } catch {
    return null;
  }
}

/** Aujourd'hui, au format d'un champ de date. */
export const aujourdhui = () => new Date().toLocaleDateString('sv-SE');
