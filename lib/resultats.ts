import type { SupabaseClient } from '@supabase/supabase-js';
import { trouverCategorie } from '@/lib/data/categories';
import { lienQuiz } from '@/lib/parcours';
import { estReussi } from '@/lib/progression';

export type Resultat = {
  id: string;
  titre: string;
  /** Le thème d'un quiz ; absent pour un examen blanc. */
  categorieId?: string;
  niveau?: number;
  /** Où mène son carré : le thème, ou les corrections de l'examen. */
  lien: string;
  score: number;
  total: number;
  reussi: boolean;
  le: string;
};

export const COMBIEN = 30;

/** Ses derniers quiz et examens blancs, du plus récent au plus ancien. */
export async function chargerResultats(supabase: SupabaseClient, userId: string): Promise<Resultat[]> {
  const [quiz, examens] = await Promise.all([
    supabase
      .from('sessions_quiz')
      .select('id, categorie_id, niveau, score, total_questions, completed_at')
      .eq('user_id', userId)
      .eq('completed', true)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(COMBIEN),
    supabase
      .from('examens_blancs')
      .select('id, exam_number, score, total_questions, completed_at')
      .eq('user_id', userId)
      .eq('is_completed', true)
      .not('completed_at', 'is', null)
      .order('completed_at', { ascending: false })
      .limit(COMBIEN),
  ]);
  if (quiz.error || examens.error) throw quiz.error ?? examens.error;
  type LigneQuiz = { id: string; categorie_id: string; niveau: number; score: number; total_questions: number; completed_at: string };
  type LigneExamen = { id: string; exam_number: number | null; score: number; total_questions: number; completed_at: string };
  return [
    ...(quiz.data as LigneQuiz[]).map((s) => ({
      id: s.id,
      titre: trouverCategorie(s.categorie_id)?.court ?? 'Quiz',
      categorieId: s.categorie_id,
      niveau: s.niveau,
      lien: `/dashboard/entrainement/${s.categorie_id}`,
      score: s.score,
      total: s.total_questions,
      reussi: estReussi(s.score, s.total_questions),
      le: s.completed_at,
    })),
    ...(examens.data as LigneExamen[]).map((e) => ({
      id: e.id,
      titre: `Examen blanc${e.exam_number ? ` ${e.exam_number}` : ''}`,
      lien: `/dashboard/examens/${e.id}`,
      score: e.score,
      total: e.total_questions,
      reussi: estReussi(e.score, e.total_questions),
      le: e.completed_at,
    })),
  ]
    .filter((r) => r.total > 0)
    .sort((a, b) => b.le.localeCompare(a.le))
    .slice(0, COMBIEN);
}

/** Le dernier quiz raté, s'il n'a pas été réussi depuis. */
export function aRefaire(resultats: Resultat[]): (Resultat & { refaire: string }) | null {
  const reussis = new Set<string>();
  for (const r of resultats) {
    if (!r.categorieId || !r.niveau) continue;
    const cle = `${r.categorieId} ${r.niveau}`;
    if (r.reussi) reussis.add(cle);
    else if (!reussis.has(cle)) return { ...r, refaire: lienQuiz(r.categorieId, r.niveau) };
  }
  return null;
}
