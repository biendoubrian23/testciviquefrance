'use client';

import { Check, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';
import { trouverCategorie } from '@/lib/data/categories';
import { estReussi } from '@/lib/progression';

type Resultat = { id: string; titre: string; niveau?: number; lien: string; score: number; total: number; le: string };

const COMBIEN = 30;
const jour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' });

/** Ses derniers quiz et examens blancs, du plus récent au plus ancien. */
export default function ResultatsPage() {
  const { user } = useAuth();
  const supabase = useSupabase();
  const [resultats, setResultats] = useState<Resultat[] | null>(null);
  const [erreur, setErreur] = useState(false);
  const userId = user?.id;

  const charger = useCallback(async () => {
    if (!userId) return;
    setErreur(false);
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
    if (quiz.error || examens.error) {
      setErreur(true);
      return;
    }
    type LigneQuiz = { id: string; categorie_id: string; niveau: number; score: number; total_questions: number; completed_at: string };
    type LigneExamen = { id: string; exam_number: number | null; score: number; total_questions: number; completed_at: string };
    setResultats(
      [
        ...(quiz.data as LigneQuiz[]).map((s) => ({
          id: s.id,
          titre: trouverCategorie(s.categorie_id)?.court ?? 'Quiz',
          niveau: s.niveau,
          lien: `/dashboard/entrainement/${s.categorie_id}`,
          score: s.score,
          total: s.total_questions,
          le: s.completed_at,
        })),
        ...(examens.data as LigneExamen[]).map((e) => ({
          id: e.id,
          titre: `Examen blanc${e.exam_number ? ` ${e.exam_number}` : ''}`,
          lien: `/dashboard/examens/${e.id}`,
          score: e.score,
          total: e.total_questions,
          le: e.completed_at,
        })),
      ]
        .sort((a, b) => b.le.localeCompare(a.le))
        .slice(0, COMBIEN),
    );
  }, [supabase, userId]);

  useEffect(() => {
    charger().catch(() => setErreur(true));
  }, [charger]);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Mes résultats</h1>
      <p className="mt-1 text-gray-600">Il faut 80 % de bonnes réponses pour réussir.</p>

      <div className="mt-5">
        {erreur ? (
          <ErreurChargement onReessayer={charger} />
        ) : resultats === null ? (
          <div className="carte h-64" role="status" aria-label="Chargement" />
        ) : resultats.length === 0 ? (
          <section className="carte p-5">
            <h2 className="text-lg font-bold text-gray-900">Pas encore de résultat</h2>
            <p className="mt-1 text-gray-600">Faites un premier quiz de 10 questions&nbsp;: votre score s&apos;affichera ici.</p>
            <Link prefetch={false} href="/dashboard/entrainement" className="bouton-plein mt-4 w-full py-3 sm:w-auto">
              Choisir un thème
            </Link>
          </section>
        ) : (
          <ul className="carte divide-y divide-gray-200 overflow-hidden">
            {resultats.map((r) => (
              <li key={r.id}>
                <Link prefetch={false} href={r.lien} className="flex min-h-14 items-center gap-3 px-4 py-2.5 transition-colors hover:bg-gray-50">
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-gray-900">{r.titre}</span>
                    <span className="block text-sm text-gray-600">
                      {r.niveau && `Niveau ${r.niveau}, `}
                      {jour.format(new Date(r.le))}
                    </span>
                  </span>
                  <span className="flex-none text-sm text-gray-600">
                    {r.score} sur {r.total}
                  </span>
                  <span className="w-5 flex-none">{estReussi(r.score, r.total) && <Check className="h-5 w-5 text-green-700" aria-label="Réussi" />}</span>
                  <ChevronRight className="-mr-1 h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
