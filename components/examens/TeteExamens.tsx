'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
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
      <Bloc
        titre={`Examen ${enCours.numero} en cours`}
        texte={
          anciennes
            ? 'Nos questions ont changé : il repart de zéro, sans en utiliser un autre.'
            : `Il vous reste ${formaterDuree(enCours.enCours.time_remaining ?? 0)}. Vos réponses sont gardées.`
        }
      >
        <button type="button" onClick={() => onExamen(enCours.numero)} className="bouton-plein w-full sm:w-auto">
          Reprendre l’examen {enCours.numero}
        </button>
      </Bloc>
    );
  }

  if (droits.disponibles > 0) {
    return (
      <Bloc titre={resteEcrit(droits)}>
        <button type="button" onClick={() => onExamen(conseille)} className="bouton-plein w-full sm:w-auto">
          Commencer l’examen {conseille}
        </button>
      </Bloc>
    );
  }

  if (droits.abonne) {
    const periode = droits.enEssai ? 'de l’essai' : 'de la semaine';
    return (
      <Bloc titre={droits.premium ? `Vos examens ${periode} sont faits` : `Votre examen ${periode} est fait`} texte={retourDesExamens(droits)}>
        <button type="button" onClick={onOffre} className="bouton-plein w-full sm:w-auto">
          Passer un autre examen
        </button>
      </Bloc>
    );
  }

  if (mini) {
    return (
      <Bloc
        titre={`Mini examen : ${mini.score} sur ${mini.total}`}
        texte={`Soit ${rapporteAuVrai(mini.score, mini.total)} sur ${EXAMEN.questions}. Il en faut ${EXAMEN.seuil} pour réussir.`}
      >
        <button type="button" onClick={onOffre} className="bouton-plein w-full sm:w-auto">
          Passer un examen complet
        </button>
        <Link prefetch={false} href="/dashboard/examens/mini" className="bouton-discret w-full sm:w-auto">
          Refaire le mini examen
        </Link>
      </Bloc>
    );
  }

  return (
    <Bloc titre="Où en êtes-vous ?" texte="10 questions comme à l’examen, gratuites et corrigées.">
      <Link prefetch={false} href="/dashboard/examens/mini" className="bouton-plein w-full sm:w-auto">
        Essayer un mini examen
      </Link>
    </Bloc>
  );
}

function Bloc({ titre, texte, children }: { titre: string; texte?: string; children: ReactNode }) {
  return (
    <section className="carte p-5">
      <h2 className="text-lg font-bold text-gray-900">{titre}</h2>
      {texte && <p className="mt-1 text-gray-600">{texte}</p>}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">{children}</div>
    </section>
  );
}
