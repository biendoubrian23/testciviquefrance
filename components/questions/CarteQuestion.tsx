'use client';

import { Check, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { QuestionPrete } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';
import { insecable } from '@/lib/utils/typo';

type Props = {
  question: QuestionPrete;
  /** La réponse touchée, ou `null`. */
  choix: number | null;
  /** `true` : montre la bonne réponse et l'explication, et bloque les réponses. */
  corrigee: boolean;
  onChoisir: (index: number) => void;
  /** Sans l'explication sous la correction (test fait avant l'inscription). */
  sansExplication?: boolean;
};

const LETTRES = ['A', 'B', 'C', 'D'];

/**
 * Une question et ses quatre réponses : le même écran partout, du test gratuit à
 * l'examen blanc. En entraînement, un seul appui répond et corrige (`corrigee`
 * passe à vrai aussitôt) ; en examen, on peut changer d'avis.
 */
export default function CarteQuestion({ question, choix, corrigee, onChoisir, sansExplication = false }: Props) {
  const titre = useRef<HTMLHeadingElement>(null);
  const premiere = useRef(true);
  useEffect(() => {
    // À chaque nouvelle question : retour en haut, et le lecteur d'écran la lit.
    if (premiere.current) {
      premiere.current = false;
      return;
    }
    titre.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [question.id]);

  const juste = corrigee && choix === question.bonne;

  return (
    <div>
      <h2 ref={titre} tabIndex={-1} className="text-xl font-bold leading-snug text-gray-900 outline-none sm:text-2xl">
        {insecable(question.question)}
      </h2>

      <div className="mt-5 space-y-2.5">
        {question.options.map((option, i) => {
          const bonne = corrigee && i === question.bonne;
          const fausse = corrigee && i === choix && i !== question.bonne;
          const choisie = !corrigee && i === choix;
          return (
            <button
              key={i}
              type="button"
              onClick={() => onChoisir(i)}
              disabled={corrigee}
              aria-pressed={i === choix}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg border bg-white px-4 py-3.5 text-left text-base text-gray-900 transition-colors',
                !corrigee && !choisie && 'border-gray-300 hover:border-gray-500',
                choisie && 'border-primary-600 bg-primary-50 ring-1 ring-primary-600',
                bonne && 'border-green-700 bg-green-50 ring-1 ring-green-700',
                fausse && 'border-red-700 bg-red-50 ring-1 ring-red-700',
                corrigee && !bonne && !fausse && 'border-gray-200 text-gray-500',
              )}
            >
              <span aria-hidden="true" className="w-4 flex-none text-sm font-semibold text-gray-500">
                {LETTRES[i]}
              </span>
              <span className="min-w-0 flex-1">{option}</span>
              {bonne && <Check className="h-5 w-5 flex-none text-green-700" aria-label="Bonne réponse" />}
              {fausse && <X className="h-5 w-5 flex-none text-red-700" aria-label="Votre réponse, fausse" />}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {corrigee && (
          <div className="mt-4">
            <p className={cn('font-semibold', juste ? 'text-green-700' : 'text-red-700')}>{juste ? 'Bonne réponse' : 'Ce n’est pas ça'}</p>
            {!sansExplication && <p className="mt-1 text-gray-700">{question.explication}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
