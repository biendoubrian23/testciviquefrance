import type { SupabaseClient } from '@supabase/supabase-js';
import { CATEGORIES } from '@/lib/data/categories';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';

/** Le même seuil que l'examen : 32 sur 40, soit 80 %. En proportion, jamais « 8 » : les niveaux 5 à 10 n'avaient que 5 questions avant le 24/12/2026. */
export const SEUIL = 0.8;
export const estReussi = (score: number, total: number) => total > 0 && score / total >= SEUIL;

export type EtatNiveau = {
  niveau: number;
  /** Meilleur résultat, ou `null` si jamais fait. */
  meilleur: { score: number; total: number } | null;
  essais: number;
  reussi: boolean;
  ouvert: boolean;
};

export type EtatTheme = {
  categorieId: string;
  niveaux: EtatNiveau[];
  reussis: number;
  /** Le niveau à faire maintenant : le premier ouvert et pas réussi. `null` : thème fini, ou suite réservée aux abonnés. */
  prochain: number | null;
};

type Droits = { abonne: boolean; tousNiveaux: boolean };
type Ligne = { categorie_id: string; niveau: number; score: number; total_questions: number };

/**
 * Où en est le membre dans chaque thème. Règle d'accès inchangée : niveau 1 pour
 * tous ; un abonné ouvre le niveau suivant à 80 %, ou à 50 % avec l'option
 * « tous les niveaux ».
 */
export async function chargerProgression(supabase: SupabaseClient, userId: string, droits: Droits): Promise<Record<string, EtatTheme>> {
  const [{ data: sessions, error: e1 }, { data: progression, error: e2 }] = await Promise.all([
    supabase.from('sessions_quiz').select('categorie_id, niveau, score, total_questions').eq('user_id', userId).eq('completed', true),
    supabase.from('progression_niveaux').select('categorie_id, niveau_actuel').eq('user_id', userId),
  ]);
  // Une panne ne doit pas ressembler à « vous n'avez rien fait » : la page affiche « Réessayer ».
  if (e1 || e2) throw e1 ?? e2;
  const lignes = (sessions ?? []) as Ligne[];
  const atteint = new Map((progression ?? []).map((p) => [p.categorie_id as string, p.niveau_actuel as number]));
  return Object.fromEntries(CATEGORIES.map((c) => [c.id, etatDuTheme(c.id, lignes.filter((l) => l.categorie_id === c.id), atteint.get(c.id) ?? 1, droits)]));
}

export function etatDuTheme(categorieId: string, sessions: Ligne[], atteint: number, { abonne, tousNiveaux }: Droits): EtatTheme {
  const complet = abonne || tousNiveaux;
  const niveaux: EtatNiveau[] = [];
  for (let n = 1; n <= NIVEAUX_PAR_THEME; n++) {
    const faits = sessions.filter((s) => s.niveau === n && s.total_questions > 0);
    const meilleur = faits.reduce<EtatNiveau['meilleur']>(
      (m, s) => (!m || s.score / s.total_questions > m.score / m.total ? { score: s.score, total: s.total_questions } : m),
      null,
    );
    const avant = niveaux[n - 2];
    const ratioAvant = avant?.meilleur ? avant.meilleur.score / avant.meilleur.total : 0;
    niveaux.push({
      niveau: n,
      meilleur,
      essais: faits.length,
      reussi: meilleur !== null && estReussi(meilleur.score, meilleur.total),
      ouvert: n === 1 || (complet && (n <= atteint || ratioAvant >= SEUIL || (tousNiveaux && ratioAvant >= 0.5))),
    });
  }
  return {
    categorieId,
    niveaux,
    reussis: niveaux.filter((n) => n.reussi).length,
    prochain: niveaux.find((n) => n.ouvert && !n.reussi)?.niveau ?? null,
  };
}
