import type { QuestionPrete } from '@/lib/questions';

/**
 * Un niveau en cours, gardé dans le navigateur : on recharge la page, ou on
 * revient plus tard, et on reprend à la même question. Effacé une fois le
 * résultat enregistré et l'écran de fin quitté.
 */
export type Partie = {
  /** Sert aussi d'identifiant à `sessions_quiz` : renvoyée deux fois, la même partie ne s'enregistre qu'une fois. */
  id: string;
  questions: QuestionPrete[];
  /** La réponse donnée à chaque question, `null` si pas encore répondu. */
  choix: (number | null)[];
  position: number;
  /** Le temps passé à répondre, en secondes. */
  secondes: number;
  finie: boolean;
  enregistree: boolean;
  /** Dernier geste, en millisecondes. */
  le: number;
};

const DUREE = 24 * 3600 * 1000;
const cle = (categorieId: string, niveau: number) => `tcf_niveau_v2_${categorieId}_${niveau}`;
/** L'ancien quiz (avant le 24/12/2026) : d'autres questions, un autre format. On ne le relit pas. */
const ancienneCle = (categorieId: string, niveau: number) => `quiz_entrainement_${categorieId}_niveau_${niveau}`;

/** `randomUUID` manque aux iPhone d'avant iOS 15.4. */
const identifiant = () =>
  crypto.randomUUID?.() ??
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16));

export const nouvellePartie = (questions: QuestionPrete[]): Partie => ({
  id: identifiant(),
  questions,
  choix: questions.map(() => null),
  position: 0,
  secondes: 0,
  finie: false,
  enregistree: false,
  le: Date.now(),
});

export const scoreDe = (p: Partie) => p.questions.filter((q, i) => p.choix[i] === q.bonne).length;

const lisible = (p: Partie | null): p is Partie =>
  Boolean(p) &&
  typeof p!.id === 'string' &&
  Array.isArray(p!.questions) &&
  p!.questions.length > 0 &&
  p!.questions.every((q) => typeof q?.question === 'string' && Array.isArray(q.options) && typeof q.bonne === 'number') &&
  Array.isArray(p!.choix) &&
  p!.choix.length === p!.questions.length &&
  p!.position >= 0 &&
  p!.position < p!.questions.length &&
  Date.now() - p!.le < DUREE;

export function lirePartie(categorieId: string, niveau: number): Partie | null {
  try {
    localStorage.removeItem(ancienneCle(categorieId, niveau));
    const p = JSON.parse(localStorage.getItem(cle(categorieId, niveau)) ?? 'null') as Partie | null;
    if (lisible(p)) return p;
    localStorage.removeItem(cle(categorieId, niveau));
  } catch {
    // Stockage refusé ou illisible : on repart d'une partie neuve.
  }
  return null;
}

export function garderPartie(categorieId: string, niveau: number, p: Partie): void {
  try {
    localStorage.setItem(cle(categorieId, niveau), JSON.stringify(p));
  } catch {
    // Stockage refusé : le quiz marche, il ne se reprend pas.
  }
}

export function oublierPartie(categorieId: string, niveau: number): void {
  try {
    localStorage.removeItem(cle(categorieId, niveau));
  } catch {
    // Rien à oublier.
  }
}
