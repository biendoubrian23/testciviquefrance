'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import ChoixOffre from '@/components/offres/ChoixOffre';
import ModaleOffre from '@/components/offres/ModaleOffre';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI, ESSAI_BOUTON } from '@/lib/offres';
import { cn } from '@/lib/utils/cn';
import { enregistrerProfil } from '../_accueil/base';
import { Attente } from '../_accueil/Cadre';
import { lireFil, oublierFil, type Demarche, type Echeance } from '../_accueil/memoire';
import { etapes, premierQuiz, risque, themesRates, titre, type Etape } from '../_accueil/plan';
import { useAccueil, useTest } from '../_accueil/useAccueil';

/**
 * Le dernier écran de l'accueil : son plan, puis l'essai ou la suite gratuite.
 * L'essai passe devant pour qui a son examen dans moins de trois mois (3,9 %
 * paient) ; pour les autres (0 à 1,2 %), c'est le premier quiz.
 */
export default function OnboardingOffresPage() {
  const router = useRouter();
  const { compte, profile } = useAccueil();
  const { pret, test } = useTest(compte);

  const fil = compte ? lireFil(compte) : null;
  const echeance = (fil?.echeance ?? profile?.test_deadline ?? null) as Echeance | null;
  const demarche = (fil?.demarche ?? profile?.procedure_type ?? null) as Demarche | null;
  const presse = echeance === 'urgent' || echeance === 'soon';

  const vu = useRef(false);
  useEffect(() => {
    if (!compte || !pret || vu.current) return;
    vu.current = true;
    suivre('accueil_offre', { test_deadline: echeance });
    // Les deux réponses repartent aussi : un envoi a pu se perdre à l'écran d'avant.
    enregistrerProfil(compte, {
      has_completed_onboarding: true,
      ...(fil?.echeance && { test_deadline: fil.echeance }),
      ...(fil?.demarche && { procedure_type: fil.demarche }),
    });
  }, [compte, pret, echeance, fil]);

  if (!compte || !pret) return <Attente />;

  const rates = themesRates(test);
  const quiz = premierQuiz(rates);
  const continuer = () => {
    suivre('accueil_suite', { choix: 'gratuit' });
    oublierFil();
    router.push(quiz.adresse);
  };

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-5 px-5 pb-10 pt-5 lg:grid-cols-[1fr_26rem] lg:gap-14 lg:pt-12">
      <div>
        <h1 className="text-2xl font-bold leading-tight text-gray-900 lg:text-3xl">{titre(echeance, test)}</h1>
        <Plan etapes={etapes(rates)} />
        <p className="mt-4 font-semibold text-gray-900 lg:mt-6">{risque(demarche)}</p>
      </div>
      <div className="lg:carte lg:self-start lg:p-6">
        {presse ? <EssaiDAbord onContinuer={continuer} quiz={quiz.nom} /> : <QuizDAbord onContinuer={continuer} quiz={quiz.nom} />}
      </div>
    </main>
  );
}

function Plan({ etapes }: { etapes: Etape[] }) {
  return (
    <ol className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
      {etapes.map((e, i) => (
        <li key={e.titre} className="flex gap-3 py-2 lg:py-4">
          <span className="w-4 flex-none font-bold text-primary-700">{i + 1}</span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-gray-900">{e.titre}</span>
            {/* Sur téléphone, seuls ses thèmes ratés sont détaillés : le bouton doit rester visible. */}
            <span className={cn('text-sm text-gray-600', i === 0 ? 'block' : 'hidden lg:block')}>{e.detail}</span>
          </span>
          <span className="flex-none text-sm text-gray-600">{e.gratuit ? 'Gratuit' : 'Avec l’essai'}</span>
        </li>
      ))}
    </ol>
  );
}

type SuiteProps = { onContinuer: () => void; quiz: string };

function EssaiDAbord({ onContinuer, quiz }: SuiteProps) {
  // `ChoixOffre` ne prévient pas de l'achat : on lit l'appui sur son bouton principal.
  const noterEssai = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest('.bouton-plein')) suivre('accueil_suite', { choix: 'essai' });
  };
  return (
    <>
      <div onClickCapture={noterEssai}>
        <ChoixOffre source="onboarding" court colle="page" />
      </div>
      <div className="mt-5 border-t border-gray-200 pt-5">
        <button type="button" onClick={onContinuer} className="bouton-discret w-full">
          Continuer gratuitement
        </button>
        <p className="mt-2 text-center text-sm text-gray-600">Vous commencez par un quiz&nbsp;: {quiz}.</p>
      </div>
    </>
  );
}

function QuizDAbord({ onContinuer, quiz }: SuiteProps) {
  const [ouverte, setOuverte] = useState(false);
  return (
    <>
      <button type="button" onClick={onContinuer} className="bouton-plein w-full py-3.5 text-base">
        Commencer mon premier quiz
      </button>
      <p className="mt-2 text-center text-sm text-gray-600">Gratuit, 10 questions&nbsp;: {quiz}.</p>
      <div className="mt-5 border-t border-gray-200 pt-5">
        <button
          type="button"
          onClick={() => {
            suivre('accueil_suite', { choix: 'essai' });
            setOuverte(true);
          }}
          className="bouton-discret w-full"
        >
          {ESSAI_BOUTON}
        </button>
        <p className="mt-2 text-center text-sm text-gray-600">{conditions('premium')}</p>
      </div>
      <ModaleOffre ouverte={ouverte} onFermer={() => setOuverte(false)} source="onboarding" titre={`Tout le programme, ${ESSAI}`} />
    </>
  );
}
