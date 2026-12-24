import { createClient } from '@/lib/supabase/client';
import { NOM_THEME, type QuestionPrete, type ThemeExamen } from '@/lib/questions';
import type { ReponseTest, ResultatTest } from '@/lib/testGratuit';

/**
 * Ce que l'accueil écrit et relit dans la base. Aucune de ces fonctions ne
 * lève d'erreur : un réseau absent ne doit jamais arrêter un nouvel inscrit.
 */

type Profil = {
  test_deadline?: string;
  procedure_type?: string;
  profile_completed_at?: string;
  has_completed_onboarding?: boolean;
};

export async function enregistrerProfil(compte: string, champs: Profil): Promise<boolean> {
  try {
    const { error } = await createClient().from('profiles').update(champs).eq('id', compte);
    return !error;
  } catch {
    return false;
  }
}

/** Une réponse telle que la table la garde : lisible dans l'admin, et assez complète pour refaire les corrections. */
type ReponseEnBase = { questionId: number; theme: ThemeExamen; domaine: string; choix: number; selectedOption: string; isCorrect: boolean };

export async function enregistrerTest(compte: string, test: ResultatTest, questions: QuestionPrete[]): Promise<boolean> {
  const parId = new Map(questions.map((q) => [q.id, q]));
  const answers: ReponseEnBase[] = test.reponses.map((r) => ({
    questionId: r.id,
    theme: r.theme,
    domaine: NOM_THEME[r.theme],
    choix: r.choix,
    selectedOption: parId.get(r.id)?.options[r.choix] ?? '',
    isCorrect: r.juste,
  }));
  const themes = [...new Set(test.reponses.map((r) => r.theme))];
  // Deux questions par thème : une seule erreur suffit à en faire un point faible.
  const fort = (theme: ThemeExamen) => test.reponses.every((r) => r.theme !== theme || r.juste);
  try {
    const { error } = await createClient()
      .from('onboarding_quiz')
      .upsert(
        {
          user_id: compte,
          score: test.score,
          total_questions: test.total,
          completed: true,
          answers,
          strengths: themes.filter(fort).map((t) => NOM_THEME[t]),
          weaknesses: themes.filter((t) => !fort(t)).map((t) => NOM_THEME[t]),
          completed_at: new Date(test.le).toISOString(),
        },
        // Une ligne par compte : sans cette colonne, refaire le test échouait en silence.
        { onConflict: 'user_id' },
      );
    return !error;
  } catch {
    return false;
  }
}

/** Le test déjà enregistré, pour qui reprend l'accueil sur un autre appareil. `null` pour un test d'avant le 24/12/2026 (autres questions). */
export async function relireTest(compte: string): Promise<ResultatTest | null> {
  const lecture = async () => {
    const { data } = await createClient().from('onboarding_quiz').select('score, total_questions, answers, completed_at').eq('user_id', compte).maybeSingle();
    const answers = (data?.answers ?? []) as Partial<ReponseEnBase>[];
    if (!answers.length || !answers.every((a) => typeof a.questionId === 'number' && typeof a.choix === 'number' && a.theme)) return null;
    const reponses = (answers as ReponseEnBase[]).map((a): ReponseTest => ({ id: a.questionId, choix: a.choix, juste: a.isCorrect, theme: a.theme }));
    return { score: data!.score as number, total: data!.total_questions as number, reponses, le: Date.parse(data!.completed_at as string) || Date.now() };
  };
  return Promise.race([lecture().catch(() => null), new Promise<null>((r) => setTimeout(() => r(null), 3000))]);
}
