'use client';

import Link from 'next/link';
import BlocFort from '@/components/dashboard/BlocFort';
import { formaterDuree, rapporteAuVrai, surAnciennesQuestions, type EtatExamen, type ScoreMini } from '@/lib/examens';
import { EXAMEN } from '@/lib/offres';
import { retourDesExamens, resteEcrit, type DroitsExamens } from '@/lib/utils/examCredits';

type Props = {
  droits: DroitsExamens;
  /** L'examen déjà commencé, à finir d'abord. */
  enCours: EtatExamen | undefined;
  /** L'examen à proposer ensuite. */
  conseille: number;
  mini: ScoreMini | null;
  onExamen: (numero: number) => void;
  /** Plus d'examen disponible : ouvrir l'offre. */
  onOffre: () => void;
};

/** Le haut de la page : où on en est, et une seule chose à faire. */
export default function TeteExamens({ droits, enCours, conseille, mini, onExamen, onOffre }: Props) {
  if (enCours?.enCours) {
    const anciennes = surAnciennesQuestions(enCours.enCours);
    return (
      <BlocFort
        titre={`Examen ${enCours.numero} en cours`}
        texte={
          anciennes
            ? 'Nos questions ont changé : il repart de zéro, sans en utiliser un autre.'
            : `Il vous reste ${formaterDuree(enCours.enCours.time_remaining ?? 0)}. Vos réponses sont gardées.`
        }
      >
        <button type="button" onClick={() => onExamen(enCours.numero)} className="bouton-discret w-full sm:w-auto">
          Reprendre l’examen {enCours.numero}
        </button>
      </BlocFort>
    );
  }

  if (droits.disponibles > 0) {
    return (
      <BlocFort titre={resteEcrit(droits)}>
        <button type="button" onClick={() => onExamen(conseille)} className="bouton-discret w-full sm:w-auto">
          Commencer l’examen {conseille}
        </button>
      </BlocFort>
    );
  }

  if (droits.abonne) {
    const periode = droits.enEssai ? 'de l’essai' : 'de la semaine';
    return (
      <BlocFort titre={droits.premium ? `Vos examens ${periode} sont faits` : `Votre examen ${periode} est fait`} texte={retourDesExamens(droits)}>
        <button type="button" onClick={onOffre} className="bouton-discret w-full sm:w-auto">
          Passer un autre examen
        </button>
      </BlocFort>
    );
  }

  if (mini) {
    return (
      <BlocFort
        titre={`Mini examen : ${mini.score} sur ${mini.total}`}
        texte={`Soit ${rapporteAuVrai(mini.score, mini.total)} sur ${EXAMEN.questions}. Il en faut ${EXAMEN.seuil} pour réussir.`}
      >
        <button type="button" onClick={onOffre} className="bouton-discret w-full sm:w-auto">
          Passer un examen complet
        </button>
        <Link prefetch={false} href="/dashboard/examens/mini" className="px-3 py-3 text-center font-medium text-white underline-offset-4 hover:underline">
          Refaire le mini examen
        </Link>
      </BlocFort>
    );
  }

  return (
    <BlocFort titre="Où en êtes-vous ?" texte="10 questions comme à l’examen, gratuites et corrigées.">
      <Link prefetch={false} href="/dashboard/examens/mini" className="bouton-discret w-full sm:w-auto">
        Essayer un mini examen
      </Link>
    </BlocFort>
  );
}
