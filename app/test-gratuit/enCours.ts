/**
 * Le test commencé et pas fini, gardé le temps d'un rechargement ou d'un appel.
 * Le résultat, lui, est gardé par `lib/testGratuit.ts`.
 */
type EnCours = {
  /** Les réponses données, dans l'ordre des questions. */
  choix: number[];
  /** La question à l'écran, à partir de 0. */
  numero: number;
};

const CLE = 'tcf_test_en_cours_v1';
/** Au-delà, on repart de la première question : un jour. */
const DUREE = 24 * 3600 * 1000;

export function garderEnCours(e: EnCours): void {
  try {
    localStorage.setItem(CLE, JSON.stringify({ ...e, le: Date.now() }));
  } catch {
    // Stockage refusé : le test marche quand même, sans reprise.
  }
}

export function lireEnCours(total: number): EnCours | null {
  try {
    const e = JSON.parse(localStorage.getItem(CLE) ?? 'null') as (EnCours & { le: number }) | null;
    if (!e || !Array.isArray(e.choix) || Date.now() - e.le > DUREE) return null;
    // La question à l'écran est la première sans réponse, ou la dernière répondue.
    const coherent = e.numero >= 0 && e.numero < total && (e.choix.length === e.numero || e.choix.length === e.numero + 1);
    return coherent ? { choix: e.choix, numero: e.numero } : null;
  } catch {
    return null;
  }
}

export function effacerEnCours(): void {
  try {
    localStorage.removeItem(CLE);
  } catch {
    // Rien à effacer.
  }
}
