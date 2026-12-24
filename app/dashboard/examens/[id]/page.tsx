'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import AvantExamen from '@/components/examens/AvantExamen';
import ErreursRelues from '@/components/examens/ErreursRelues';
import FeuilleQuestions from '@/components/examens/FeuilleQuestions';
import ScoreThemes from '@/components/examens/ScoreThemes';
import RappelEssai from '@/components/offres/RappelEssai';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import { useExamens, type Examens } from '@/hooks/useExamens';
import { etatDesExamens, examenConseille, formaterDuree, lireReponses, scoresParTheme, type SessionExamen } from '@/lib/examens';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { CATEGORIE_DU_THEME, estAncienneCopie, NOM_THEME, questionsDeLExamen, type QuestionPrete } from '@/lib/questions';

/** Le résultat d'un examen, juste après l'avoir rendu comme des mois plus tard. */
export default function ResultatExamenPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { examens, erreur, recharger } = useExamens();
  const session = examens?.sessions.find((s) => s.id === id);

  useEffect(() => {
    if (!examens) return;
    if (!session) router.replace('/dashboard/examens');
    else if (!session.is_completed) router.replace(`/dashboard/examens/passer/${session.exam_number ?? 1}`);
  }, [examens, session, router]);

  if (erreur) {
    return (
      <div role="alert" className="carte mx-auto max-w-2xl p-5">
        <h1 className="text-xl font-bold text-gray-900">Ce résultat ne s’affiche pas</h1>
        <p className="mt-1 text-gray-600">Il est bien enregistré. Vérifiez votre connexion.</p>
        <button type="button" onClick={recharger} className="bouton-plein mt-4">
          Réessayer
        </button>
      </div>
    );
  }
  if (!examens || !session?.is_completed) return <Attente />;
  return <Resultat session={session} examens={examens} />;
}

function Resultat({ session, examens }: { session: SessionExamen; examens: Examens }) {
  const numero = session.exam_number ?? 1;
  const ancienne = estAncienneCopie(session.current_answers);
  const [questions, setQuestions] = useState<QuestionPrete[] | null>(null);
  const [relecture, setRelecture] = useState<number | null>(null);
  const [aConfirmer, setAConfirmer] = useState<number | null>(null);

  useEffect(() => {
    if (!ancienne) questionsDeLExamen(numero).then(setQuestions, () => setQuestions([]));
  }, [ancienne, numero]);

  const reponses = useMemo(() => lireReponses(questions ?? [], session.current_answers), [questions, session.current_answers]);
  const scores = useMemo(() => scoresParTheme(questions ?? [], reponses), [questions, reponses]);

  if (!ancienne && !questions) return <Attente />;

  if (relecture !== null && questions) {
    return (
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-3 text-sm font-semibold text-gray-900">Examen {numero}, corrigé</h1>
        <FeuilleQuestions questions={questions} reponses={reponses} position={relecture} onAller={setRelecture} corrigee fin="Retour au résultat" onFin={() => setRelecture(null)} />
      </div>
    );
  }

  const { score, total_questions: total, temps_total: temps } = session;
  const manque = Math.ceil(total * EXAMEN.ratio) - score;
  const reussi = manque <= 0;
  const faible = scores[0] && scores[0].justes < scores[0].total ? scores[0].theme : null;
  const suivant = examens.droits.disponibles > 0 ? examenConseille(etatDesExamens(examens.sessions), numero) : null;

  const entrainement = (
    <Link
      prefetch={false}
      href={faible ? `/dashboard/entrainement/${CATEGORIE_DU_THEME[faible]}` : '/dashboard/entrainement'}
      className={reussi && suivant ? 'bouton-discret' : 'bouton-plein'}
    >
      {faible ? `M’entraîner : ${NOM_THEME[faible]}` : 'M’entraîner'}
    </Link>
  );
  const autreExamen = suivant && (
    <button type="button" onClick={() => setAConfirmer(suivant)} className={reussi ? 'bouton-plein' : 'bouton-discret'}>
      Passer l’examen {suivant}
    </button>
  );

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="carte p-5 sm:p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Examen {numero} {reussi ? 'réussi' : 'pas encore réussi'}
        </h1>
        <p className="mt-1 text-sm text-gray-600">{quand(session.completed_at, temps)}</p>
        <ScoreSeuil score={score} total={total} className="mt-5" />
        <p className="mt-4 text-gray-700">
          {reussi
            ? 'C’est le score demandé le jour J. Confirmez-le sur un autre examen.'
            : `Il vous manquait ${manque} bonne${manque > 1 ? 's' : ''} réponse${manque > 1 ? 's' : ''}. Mieux vaut le savoir ici : si vous échouez au vrai examen, vous repayez ${PRIX_PASSAGE}.`}
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          {reussi ? autreExamen : entrainement}
          {reussi ? entrainement : autreExamen}
        </div>
      </section>

      {ancienne || !questions?.length ? (
        <p className="text-gray-600">
          {ancienne ? 'Nos questions ont changé depuis cet examen : ses corrections ne sont plus disponibles.' : 'Les corrections ne s’affichent pas. Rechargez la page.'}
        </p>
      ) : (
        <>
          <ScoreThemes scores={scores} />
          <ErreursRelues questions={questions} reponses={reponses} max={5} />
          <button type="button" onClick={() => setRelecture(0)} className="bouton-discret w-full sm:w-auto">
            Relire les {questions.length} questions
          </button>
        </>
      )}

      <RappelEssai source="fin-examen" titre="Entraînez-vous sur tous les niveaux" texte="L’essai gratuit comprend tous les niveaux des 6 thèmes." />

      <Link prefetch={false} href="/dashboard/examens" className="inline-block py-3 text-sm font-medium text-primary-700 hover:underline">
        Retour aux examens
      </Link>

      <AvantExamen numero={aConfirmer} disponibles={examens.droits.disponibles} onFermer={() => setAConfirmer(null)} />
    </div>
  );
}

function quand(fini: string | null, temps: number | null): string {
  const jour = fini && `Le ${new Date(fini).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  const duree = temps && `en ${formaterDuree(temps)}`;
  return [jour, duree].filter(Boolean).join(', ');
}

function Attente() {
  return (
    <p role="status" className="flex items-center justify-center gap-2 py-24 text-gray-600">
      <Loader2 className="h-5 w-5 animate-spin" />
      Chargement du résultat
    </p>
  );
}
