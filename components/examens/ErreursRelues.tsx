'use client';

import { useState } from 'react';
import Corrections from '@/components/questions/Corrections';
import type { QuestionPrete } from '@/lib/questions';

type Props = {
  questions: QuestionPrete[];
  reponses: (number | null)[];
  /** Combien d'erreurs montrer avant le bouton « Voir les autres ». */
  max: number;
};

/** Les erreurs corrigées, en commençant par les premières : la suite de la page reste proche. */
export default function ErreursRelues({ questions, reponses, max }: Props) {
  const [toutes, setToutes] = useState(false);
  const erreurs = questions.map((question, i) => ({ question, choix: reponses[i] })).filter(({ question, choix }) => choix !== question.bonne);
  if (!erreurs.length) return null;
  const visibles = toutes ? erreurs : erreurs.slice(0, max);
  const cachees = erreurs.length - visibles.length;

  return (
    <section>
      <h2 className="text-lg font-bold text-gray-900">{erreurs.length > 1 ? `Vos ${erreurs.length} erreurs` : 'Votre erreur'}</h2>
      <div className="carte mt-3 p-4 sm:p-5">
        <Corrections erreurs={visibles} />
        {cachees > 0 && (
          <button type="button" onClick={() => setToutes(true)} className="bouton-discret mt-4 w-full">
            {cachees > 1 ? `Voir les ${cachees} autres` : 'Voir la dernière'}
          </button>
        )}
      </div>
    </section>
  );
}
