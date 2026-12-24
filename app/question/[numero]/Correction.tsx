'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import CarteQuestion from '@/components/questions/CarteQuestion';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI_BOUTON, EXAMEN } from '@/lib/offres';
import { CATEGORIE_DU_THEME, NOM_THEME, type QuestionPrete } from '@/lib/questions';

export default function Correction({ question, numero }: { question: QuestionPrete; numero: number }) {
  const r = useSearchParams().get('r');
  const [choix, setChoix] = useState<number | null>(r && /^[0-3]$/.test(r) ? Number(r) : null);
  const corrigee = choix !== null;
  const theme = question.theme!;

  const note = useRef(false);
  useEffect(() => {
    if (choix === null || note.current) return;
    note.current = true;
    suivre('question_email', { numero, theme, juste: choix === question.bonne });
  }, [choix, numero, question.bonne, theme]);

  return (
    <div className="min-h-dvh bg-white sm:fond-page">
      <main className="mx-auto w-full max-w-2xl px-5 pb-10 pt-5 sm:my-8 sm:carte sm:p-8">
        <Link prefetch={false} href="/" className="inline-block">
          <Image src="/logo.png" alt="Test Civique France, accueil" width={585} height={287} priority className="-ml-2 h-12 w-auto" />
        </Link>
        <p className="mb-1.5 mt-5 text-sm text-gray-600">Thème&nbsp;: {NOM_THEME[theme]}</p>
        <CarteQuestion question={question} choix={choix} corrigee={corrigee} onChoisir={setChoix} />

        {corrigee && (
          <div className="mt-6 border-t border-gray-200 pt-6">
            <p className="text-gray-700">
              Le jour de l’examen, il faut {EXAMEN.seuil} bonnes réponses sur {EXAMEN.questions}.
            </p>
            <Link
              prefetch={false}
              href={`/dashboard/entrainement/${CATEGORIE_DU_THEME[theme]}`}
              onClick={() => suivre('cta_clic', { source: 'question-email', destination: 'theme' })}
              className="bouton-plein mt-4 w-full py-3.5 text-base"
            >
              Continuer sur ce thème
            </Link>
            <Link
              prefetch={false}
              href="/dashboard/credits"
              onClick={() => suivre('cta_clic', { source: 'question-email', destination: 'offres' })}
              className="bouton-discret mt-3 w-full py-3.5 text-base"
            >
              {ESSAI_BOUTON}
            </Link>
            <p className="mt-2 text-center text-sm text-gray-600">{conditions('premium')}</p>
          </div>
        )}
      </main>
    </div>
  );
}
