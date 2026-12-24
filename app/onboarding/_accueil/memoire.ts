import type { ReponseTest, ResultatTest } from '@/lib/testGratuit';

/**
 * Le fil de l'accueil, gardé dans l'onglet : recharger la page, revenir en
 * arrière ou passer par Stripe ne fait rien perdre. Lié au compte, pour qu'un
 * deuxième inscrit sur le même téléphone ne reprenne pas les réponses du premier.
 */
const CLE = 'tcf_accueil_v1';

export type Echeance = 'urgent' | 'soon' | 'relaxed' | 'no_date' | 'exploration';
export type Demarche = 'naturalization' | 'residence_permit' | 'resident_card' | 'other';

export type Fil = {
  compte: string;
  /** Les réponses du test en cours, dans l'ordre. */
  reponses?: ReponseTest[];
  echeance?: Echeance;
  demarche?: Demarche;
  /** Le test fini : sert quand le navigateur refuse le stockage et que la base ne répond pas. */
  test?: ResultatTest;
};

let enMemoire: Fil | null = null;

export function lireFil(compte: string): Fil | null {
  if (enMemoire?.compte === compte) return enMemoire;
  try {
    const fil = JSON.parse(sessionStorage.getItem(CLE) ?? 'null') as Fil | null;
    return fil?.compte === compte ? fil : null;
  } catch {
    return null;
  }
}

export function noterFil(compte: string, ajout: Partial<Omit<Fil, 'compte'>> = {}): void {
  enMemoire = { ...(lireFil(compte) ?? { compte }), ...ajout };
  try {
    sessionStorage.setItem(CLE, JSON.stringify(enMemoire));
  } catch {
    // Stockage refusé : la mémoire de la page suffit tant qu'on ne recharge pas.
  }
}

/** L'accueil est fini : ce compte n'y reviendra plus. */
export function oublierFil(): void {
  enMemoire = null;
  try {
    sessionStorage.removeItem(CLE);
  } catch {
    // Rien à oublier.
  }
}
