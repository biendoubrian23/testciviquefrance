'use client';

import { useState } from 'react';
import CarteQuestion from '@/components/questions/CarteQuestion';
import { suivre } from '@/lib/mesure';
import type { QuestionPrete } from '@/lib/questions';
import Barre from './Barre';
import Recevoir from './Recevoir';

/** La question du jour 1, corrigée sur la page, puis l'adresse pour recevoir les six autres. */
export default function DefiPublic({ question }: { question: QuestionPrete }) {
  const [choix, setChoix] = useState<number | null>(null);
  const juste = choix === question.bonne;
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div className="carte p-5 sm:p-6">
        <Barre cases={[choix === null ? 'ici' : juste ? 'juste' : 'faux', 'avenir', 'avenir', 'avenir', 'avenir', 'avenir', 'avenir']} />
        <p className="mb-1.5 mt-5 text-sm text-gray-600">Question 1 sur 7, mise en situation</p>
        <CarteQuestion
          question={question}
          choix={choix}
          corrigee={choix !== null}
          onChoisir={(i) => {
            if (choix !== null) return;
            setChoix(i);
            suivre('defi_reponse', { jour: 1, juste: i === question.bonne, lieu: 'page' });
          }}
        />
      </div>
      <div className="space-y-4">
        <Recevoir ressource="defi" donnees={choix === null ? {} : { choix }} />
      </div>
    </div>
  );
}
