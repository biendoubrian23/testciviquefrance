import { CATEGORIES } from '@/lib/data/categories';
import type { EtatTheme } from '@/lib/progression';

export type Etape = {
  categorieId: string;
  niveau: number;
  /** Son meilleur score à ce niveau, s'il l'a déjà tenté sans le réussir. */
  dejaFait: { score: number; total: number } | null;
};

/** Combien de quiz terminés, tous thèmes confondus. */
export const quizTermines = (etats: Record<string, EtatTheme>) =>
  Object.values(etats).reduce((n, e) => n + e.niveaux.reduce((m, x) => m + x.essais, 0), 0);

/**
 * La seule chose à faire maintenant : finir le thème commencé le plus avancé,
 * sinon le thème où il s'est trompé au test, sinon le premier. `null` : plus
 * rien d'ouvert (tout est réussi, ou la suite est réservée aux abonnés).
 */
export function prochaineEtape(
  etats: Record<string, EtatTheme>,
  { sauf, prefere }: { sauf?: string; prefere?: string } = {},
): Etape | null {
  const commence = (e: EtatTheme) => e.niveaux.some((n) => n.essais > 0);
  const poids = (e: EtatTheme) => (commence(e) ? 100 + e.reussis : e.categorieId === prefere ? 1 : 0);
  const [choisi] = CATEGORIES.map((c) => etats[c.id])
    .filter((e): e is EtatTheme => Boolean(e) && e.prochain !== null && e.categorieId !== sauf)
    .sort((a, b) => poids(b) - poids(a));
  if (!choisi || choisi.prochain === null) return null;
  return { categorieId: choisi.categorieId, niveau: choisi.prochain, dejaFait: choisi.niveaux[choisi.prochain - 1].meilleur };
}

export const lienQuiz = (categorieId: string, niveau: number) => `/dashboard/entrainement/${categorieId}/quiz?niveau=${niveau}`;

const JOUR = 24 * 3600 * 1000;

/**
 * Son échéance en toutes lettres, seulement tant qu'elle est vraie : il a
 * répondu à l'accueil, et « moins d'un mois » ne l'est plus deux mois après.
 */
export function echeance(profil: { test_deadline?: string | null; profile_completed_at?: string | null } | null): string | null {
  if (!profil?.profile_completed_at) return null;
  const jours = (Date.now() - new Date(profil.profile_completed_at).getTime()) / JOUR;
  if (profil.test_deadline === 'urgent' && jours < 31) return "Votre examen est dans moins d'un mois";
  if (profil.test_deadline === 'soon' && jours < 92) return 'Votre examen est dans moins de 3 mois';
  return null;
}
