'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { SessionExamen } from '@/lib/examens';
import { estReussi } from '@/lib/progression';
import { cn } from '@/lib/utils/cn';

const VISIBLES = 5;

/** Les examens déjà passés, du plus récent au plus ancien, chacun vers ses corrections. */
export default function HistoriqueExamens({ sessions }: { sessions: SessionExamen[] }) {
  const [tout, setTout] = useState(false);
  const finis = sessions.filter((s) => s.is_completed && s.completed_at);
  if (!finis.length) return null;

  return (
    <section>
      <h2 className="text-lg font-bold text-gray-900">Vos résultats</h2>
      <ul className="carte mt-3 divide-y divide-gray-200 overflow-hidden">
        {(tout ? finis : finis.slice(0, VISIBLES)).map((s) => {
          const reussi = estReussi(s.score, s.total_questions);
          return (
            <li key={s.id}>
              <Link prefetch={false} href={`/dashboard/examens/${s.id}`} className="flex min-h-14 items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50 sm:px-5">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-gray-900">
                    Examen {s.exam_number ?? 1} : {s.score} sur {s.total_questions}
                  </span>
                  <span className="block text-sm text-gray-600">
                    <span className={cn(reussi && 'font-medium text-green-700')}>{reussi ? 'Réussi' : 'Pas encore réussi'}</span>
                    {', le '}
                    {new Date(s.completed_at!).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </span>
                <ChevronRight aria-hidden="true" className="h-5 w-5 flex-none text-gray-400" />
              </Link>
            </li>
          );
        })}
      </ul>
      {!tout && finis.length > VISIBLES && (
        <button type="button" onClick={() => setTout(true)} className="bouton-discret mt-3 w-full sm:w-auto">
          Voir les {finis.length} résultats
        </button>
      )}
    </section>
  );
}
