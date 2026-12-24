'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Avancement from '@/components/questions/Avancement';
import CarteQuestion from '@/components/questions/CarteQuestion';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';
import type { QuestionPrete } from '@/lib/questions';
import { garderTest, type ReponseTest } from '@/lib/testGratuit';
import { Attente, BarreAction, Cadre } from '../_accueil/Cadre';
import { lireFil, noterFil } from '../_accueil/memoire';
import { useAccueil, useTest } from '../_accueil/useAccueil';

/** Le test de 10 questions, pour qui s'est inscrit sans l'avoir fait. */
export default function OnboardingQuizPage() {
  const router = useRouter();
  const { compte } = useAccueil();
  const { pret, test, questions, panne } = useTest(compte);

  useEffect(() => {
    // Le test existe déjà : on passe aux corrections, avec `?ph=` que PostHogProvider lit pour compter l'inscription Google.
    if (test) router.replace(`/onboarding/resultats${window.location.search}`);
  }, [test, router]);

  if (!compte || !pret || test) return <Attente />;
  if (panne) return <Panne />;
  return <Test compte={compte} questions={questions} />;
}

function Test({ compte, questions }: { compte: string; questions: QuestionPrete[] }) {
  const router = useRouter();
  const [reponses, setReponses] = useState<ReponseTest[]>(() => lireFil(compte)?.reponses ?? []);
  const [index, setIndex] = useState(() => Math.min(reponses.length, questions.length - 1));
  const total = questions.length;
  const question = questions[index];
  const reponse = reponses[index] ?? null;
  const derniere = index === total - 1;

  const debut = useRef(false);
  useEffect(() => {
    if (debut.current || reponses.length > 0) return;
    debut.current = true;
    suivre('quiz_started', { totalQuestions: total });
  }, [reponses.length, total]);

  const repondre = (choix: number) => {
    if (reponse) return;
    const juste = choix === question.bonne;
    const suite = [...reponses, { id: question.id, choix, juste, theme: question.theme! }];
    setReponses(suite);
    noterFil(compte, { reponses: suite });
    suivre('quiz_question_answered', { questionId: question.id, theme: question.theme, isCorrect: juste, questionNumber: index + 1 });
  };

  const continuer = () => {
    if (!derniere) {
      setIndex(index + 1);
      return;
    }
    const score = reponses.filter((r) => r.juste).length;
    const fini = { score, total, reponses, le: Date.now() };
    garderTest(fini);
    noterFil(compte, { test: fini, reponses: undefined });
    suivre('quiz_completed', { score, totalQuestions: total, percentage: Math.round((score / total) * 100) });
    // `replace` : le bouton retour du téléphone ne ramène pas à un test déjà fini.
    router.replace(`/onboarding/resultats${window.location.search}`);
  };

  return (
    <Cadre>
      <Avancement numero={index + 1} total={total} />
      {index === 0 && (
        <h1 className="mt-4 text-gray-600">
          Voyons où vous en êtes. Il faut {Math.ceil(total * EXAMEN.ratio)} bonnes réponses sur {total}.
        </h1>
      )}
      <div className="mb-6 mt-5">
        <CarteQuestion question={question} choix={reponse?.choix ?? null} corrigee={reponse !== null} onChoisir={repondre} />
      </div>
      {reponse && (
        <BarreAction>
          <button type="button" onClick={continuer} className="bouton-plein w-full py-3.5 text-base">
            {derniere ? 'Voir mon résultat' : 'Question suivante'}
          </button>
        </BarreAction>
      )}
    </Cadre>
  );
}

/** Les questions n'ont pas pu être téléchargées : on peut réessayer, ou continuer sans. */
function Panne() {
  const router = useRouter();
  return (
    <Cadre>
      <h1 className="text-xl font-bold text-gray-900">Les questions ne se sont pas ouvertes</h1>
      <p className="mt-2 text-gray-600">Vérifiez votre connexion internet, puis réessayez.</p>
      <button type="button" onClick={() => window.location.reload()} className="bouton-plein mt-6 w-full">
        Réessayer
      </button>
      <button type="button" onClick={() => router.push('/onboarding/profil')} className="bouton-discret mt-3 w-full">
        Continuer sans le test
      </button>
    </Cadre>
  );
}
