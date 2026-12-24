import type { ThemeExamen } from '@/lib/questions/types';

/**
 * Le test gratuit fait avant l'inscription (`/test-gratuit`), gardé dans le
 * navigateur pour que l'accueil du nouvel inscrit reprenne là où il en était
 * au lieu de reposer des questions.
 */
const CLE = 'tcf_test_gratuit_v1';
/** Au-delà, le test est refait : trois jours. */
const DUREE = 3 * 24 * 3600 * 1000;

export type ReponseTest = { id: number; choix: number; juste: boolean; theme: ThemeExamen };
export type ResultatTest = { score: number; total: number; reponses: ReponseTest[]; le: number };

export function garderTest(r: ResultatTest): void {
  try {
    localStorage.setItem(CLE, JSON.stringify(r));
  } catch {
    // Stockage refusé : l'accueil reposera les questions.
  }
}

export function lireTest(): ResultatTest | null {
  try {
    const r = JSON.parse(localStorage.getItem(CLE) ?? 'null') as ResultatTest | null;
    if (!r || !Array.isArray(r.reponses) || !r.total || Date.now() - r.le > DUREE) return null;
    return r;
  } catch {
    return null;
  }
}

export function oublierTest(): void {
  try {
    localStorage.removeItem(CLE);
  } catch {
    // Rien à oublier.
  }
}
