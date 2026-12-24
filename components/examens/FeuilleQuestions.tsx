'use client';

import { Check, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import Avancement from '@/components/questions/Avancement';
import CarteQuestion from '@/components/questions/CarteQuestion';
import Modale from '@/components/ui/Modale';
import { compterJustes } from '@/lib/examens';
import { NOM_THEME, type QuestionPrete } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';

type Props = {
  questions: QuestionPrete[];
  reponses: (number | null)[];
  position: number;
  onAller: (position: number) => void;
  onRepondre?: (choix: number) => void;
  /** Relecture : la bonne réponse, l'explication et le thème de chaque question. */
  corrigee?: boolean;
  /** À droite de « Question 3 sur 40 » : le temps restant. */
  droite?: ReactNode;
  /** Le bouton de la dernière question, et celui de la vue d'ensemble. */
  fin: string;
  onFin: () => void;
};

/** Une question à la fois, les boutons pour avancer et reculer, et la vue de toutes les questions. */
export default function FeuilleQuestions({ questions, reponses, position, onAller, onRepondre, corrigee = false, droite, fin, onFin }: Props) {
  const [vueOuverte, setVueOuverte] = useState(false);
  const question = questions[position];
  const total = questions.length;
  const derniere = position === total - 1;
  const repondues = reponses.filter((r) => r !== null).length;
  const justes = compterJustes(questions, reponses);

  return (
    <div>
      <Avancement numero={position + 1} total={total} droite={droite} />
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-600">{corrigee && question.theme && NOM_THEME[question.theme]}</span>
        <button type="button" onClick={() => setVueOuverte(true)} className="-mr-2 px-2 py-3 text-sm font-medium text-primary-700 hover:underline">
          Voir les {total} questions
        </button>
      </div>

      <CarteQuestion question={question} choix={reponses[position]} corrigee={corrigee} onChoisir={(i) => onRepondre?.(i)} />

      {/* Collés au-dessus de la barre du bas : toujours visibles, même sous une longue question. */}
      <div className="sticky bottom-[calc(4rem+env(safe-area-inset-bottom))] -mx-4 mt-6 flex gap-3 border-t border-gray-200 bg-[#f7f8fa] px-4 py-3 sm:mx-0 sm:px-0 lg:bottom-0">
        <button type="button" onClick={() => onAller(position - 1)} disabled={position === 0} className="bouton-discret">
          Précédente
        </button>
        <button type="button" onClick={() => (derniere ? onFin() : onAller(position + 1))} className="bouton-plein flex-1 sm:ml-auto sm:min-w-52 sm:flex-none">
          {derniere ? fin : 'Suivante'}
        </button>
      </div>

      <Modale
        ouverte={vueOuverte}
        onFermer={() => setVueOuverte(false)}
        titre={`Vos ${total} questions`}
        texte={corrigee ? `${justes} juste${justes > 1 ? 's' : ''}, ${total - justes} à revoir.` : `${repondues} réponse${repondues > 1 ? 's' : ''} sur ${total}. Les cases pleines sont faites.`}
        pied={
          <button
            type="button"
            onClick={() => {
              setVueOuverte(false);
              onFin();
            }}
            className="bouton-discret w-full"
          >
            {fin}
          </button>
        }
      >
        <ol className="grid grid-cols-6 gap-2 p-1 sm:grid-cols-8">
          {questions.map((q, i) => {
            const juste = reponses[i] === q.bonne;
            const etat = corrigee ? (juste ? 'juste' : 'à revoir') : reponses[i] === null ? 'pas de réponse' : 'répondu';
            return (
              <li key={q.id}>
                <button
                  type="button"
                  aria-label={`Question ${i + 1}, ${etat}`}
                  aria-current={i === position ? 'step' : undefined}
                  onClick={() => {
                    setVueOuverte(false);
                    onAller(i);
                  }}
                  className={cn(
                    'flex h-11 w-full items-center justify-center gap-0.5 rounded-lg border text-sm font-semibold tabular-nums transition-colors',
                    !corrigee && (reponses[i] === null ? 'border-gray-300 bg-white text-gray-700 hover:border-gray-500' : 'border-gray-700 bg-gray-700 text-white'),
                    corrigee && (juste ? 'border-green-700 bg-green-50 text-green-800' : 'border-red-700 bg-white text-red-700'),
                    i === position && 'ring-2 ring-primary-600 ring-offset-2',
                  )}
                >
                  {i + 1}
                  {corrigee && (juste ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />)}
                </button>
              </li>
            );
          })}
        </ol>
      </Modale>
    </div>
  );
}
