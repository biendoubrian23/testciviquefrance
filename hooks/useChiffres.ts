'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';

export type Jour = { le: Date; questions: number };
export type Chiffres = {
  repondues: number;
  justes: number;
  /** Les examens blancs différents déjà réussis. */
  examensReussis: number;
  /** Les questions faites sur les 7 derniers jours, aujourd'hui en dernier. */
  semaine: Jour[];
};

const cle = (d: Date) => d.toLocaleDateString('sv-SE');

type LigneExamen = { exam_number: number | null; passed: boolean | null; total_questions: number | null; completed_at: string | null };
type LigneQuiz = Pick<LigneExamen, 'total_questions' | 'completed_at'>;

/** Ce que le membre a déjà fait. `undefined` pendant le chargement, `null` si la base ne répond pas. */
export function useChiffres(): Chiffres | null | undefined {
  const { user } = useAuth();
  const supabase = useSupabase();
  const [chiffres, setChiffres] = useState<Chiffres | null>();
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    let actif = true;
    const jours = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - 6 + i);
      return d;
    });
    Promise.all([
      supabase.from('statistiques').select('total_questions_repondues, total_bonnes_reponses').eq('user_id', userId).limit(1),
      supabase.from('examens_blancs').select('exam_number, passed, total_questions, completed_at').eq('user_id', userId).eq('is_completed', true),
      supabase.from('sessions_quiz').select('total_questions, completed_at').eq('user_id', userId).eq('completed', true).gte('completed_at', jours[0].toISOString()),
    ]).then(([stats, examens, quiz]) => {
      if (!actif) return;
      if (stats.error || examens.error || quiz.error) return setChiffres(null);
      const passes = examens.data as LigneExamen[];
      const s = stats.data?.[0];
      const parJour = new Map<string, number>();
      for (const x of [...(quiz.data as LigneQuiz[]), ...passes]) {
        if (!x.completed_at) continue;
        const j = cle(new Date(x.completed_at));
        parJour.set(j, (parJour.get(j) ?? 0) + (x.total_questions ?? 0));
      }
      setChiffres({
        repondues: s?.total_questions_repondues ?? 0,
        justes: s?.total_bonnes_reponses ?? 0,
        examensReussis: new Set(passes.filter((e) => e.passed).map((e) => e.exam_number ?? 1)).size,
        semaine: jours.map((le) => ({ le, questions: parJour.get(cle(le)) ?? 0 })),
      });
    });
    return () => {
      actif = false;
    };
  }, [supabase, userId]);

  return chiffres;
}
