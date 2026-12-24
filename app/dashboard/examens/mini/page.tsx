'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Epreuve from '@/components/examens/Epreuve';
import TitreEpreuve from '@/components/examens/TitreEpreuve';
import ErreursRelues from '@/components/examens/ErreursRelues';
import ChoixOffre from '@/components/offres/ChoixOffre';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import { useExamens } from '@/hooks/useExamens';
import { compterJustes, DUREE_MINI, garderMini, rapporteAuVrai, scoresParTheme, type EtatEpreuve } from '@/lib/examens';
import { suivre } from '@/lib/mesure';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { CATEGORIE_DU_THEME, questionsDeLExtrait, type QuestionPrete } from '@/lib/questions';

/** Le mini examen offert : 10 questions, rien d'enregistré en base, à refaire autant qu'on veut. */
export default function MiniExamenPage() {
  const [questions, setQuestions] = useState<QuestionPrete[] | null>(null);
  const [erreur, setErreur] = useState(false);
  const [rendu, setRendu] = useState<EtatEpreuve | null>(null);
  const [passage, setPassage] = useState(1);

  useEffect(() => {
    let quitte = false;
    questionsDeLExtrait().then(
      (q) => {
        if (quitte) return;
        setQuestions(q);
        suivre('extrait_debut');
      },
      () => !quitte && setErreur(true),
    );
    return () => {
      quitte = true;
    };
  }, [passage]);

  const finir = useCallback(
    (etat: EtatEpreuve) => {
      if (!questions) return;
      const score = compterJustes(questions, etat.reponses);
      garderMini({ score, total: questions.length });
      suivre('extrait_fini', { score });
      setRendu(etat);
      window.scrollTo({ top: 0 });
    },
    [questions],
  );

  if (erreur) {
    return (
      <div role="alert" className="carte mx-auto max-w-2xl p-5">
        <h1 className="text-xl font-bold text-gray-900">Le mini examen ne s’affiche pas</h1>
        <p className="mt-1 text-gray-600">Vérifiez votre connexion, puis rechargez la page.</p>
        <button type="button" onClick={() => window.location.reload()} className="bouton-plein mt-4">
          Recharger
        </button>
      </div>
    );
  }

  if (!questions) {
    return (
      <p role="status" className="flex items-center justify-center gap-2 py-24 text-gray-600">
        <Loader2 className="h-5 w-5 animate-spin" />
        Ouverture du mini examen
      </p>
    );
  }

  if (rendu) {
    return (
      <ResultatMini
        questions={questions}
        etat={rendu}
        onRefaire={() => {
          setRendu(null);
          setPassage((n) => n + 1);
        }}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <TitreEpreuve>Mini examen</TitreEpreuve>
      <Epreuve
        questions={questions}
        depart={{ reponses: questions.map(() => null), position: 0, restant: DUREE_MINI }}
        fin="Voir mon résultat"
        onFinir={finir}
      />
    </div>
  );
}

function ResultatMini({ questions, etat, onRefaire }: { questions: QuestionPrete[]; etat: EtatEpreuve; onRefaire: () => void }) {
  const { examens } = useExamens();
  const total = questions.length;
  const score = compterJustes(questions, etat.reponses);
  const sur40 = rapporteAuVrai(score, total);
  const reussi = sur40 >= EXAMEN.seuil;
  const faible = scoresParTheme(questions, etat.reponses)[0];
  const entrainement = faible && faible.justes < faible.total ? `/dashboard/entrainement/${CATEGORIE_DU_THEME[faible.theme]}` : '/dashboard/entrainement';
  const droits = examens?.droits;
  const sansExamen = droits && !droits.abonne && droits.disponibles === 0;

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="carte p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-gray-900">{reussi ? 'Bravo, le niveau est là' : 'Votre mini examen'}</h1>
        {etat.restant === 0 && <p className="mt-1 text-sm text-gray-600">Le temps est écoulé.</p>}
        <ScoreSeuil score={score} total={total} className="mt-5" />
        <p className="mt-4 text-gray-700">
          {score} sur {total}, soit {sur40} sur {EXAMEN.questions} : il en faut {EXAMEN.seuil}.
          {reussi ? ' Il reste à le tenir sur 40 questions.' : ` Si vous échouez au vrai examen, vous repayez ${PRIX_PASSAGE}.`}
        </p>
        {droits && !sansExamen && (
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link prefetch={false} href="/dashboard/examens" className="bouton-plein">
              Passer un examen complet
            </Link>
            <Link prefetch={false} href={entrainement} className="bouton-discret">
              M’entraîner
            </Link>
          </div>
        )}
      </section>

      <ErreursRelues questions={questions} reponses={etat.reponses} max={3} />

      {sansExamen && (
        <section>
          <h2 className="text-lg font-bold text-gray-900">Passez un examen complet</h2>
          <p className="mb-3 mt-0.5 text-gray-600">
            {EXAMEN.questions} questions en {EXAMEN.minutes} minutes, comme le jour&nbsp;J.
          </p>
          <div className="carte p-4 sm:p-5">
            <ChoixOffre source="mini-examen" />
          </div>
          <Link prefetch={false} href={entrainement} className="bouton-discret mt-3 w-full">
            Continuer gratuitement
          </Link>
        </section>
      )}

      <button type="button" onClick={onRefaire} className="py-3 text-sm font-medium text-primary-700 hover:underline">
        Refaire le mini examen
      </button>
    </div>
  );
}
