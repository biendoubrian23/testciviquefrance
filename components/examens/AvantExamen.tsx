'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Modale from '@/components/ui/Modale';
import { useAuth } from '@/contexts/AuthContext';
import { demarrerExamen } from '@/lib/examens';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';

type Props = {
  /** L'examen à confirmer, ou `null` : fenêtre fermée. */
  numero: number | null;
  /** Examens disponibles avant celui-ci. */
  disponibles: number;
  onFermer: () => void;
};

/** Ce qu'il faut savoir avant de commencer. L'examen n'est compté qu'au bouton du bas. */
export default function AvantExamen({ numero, disponibles, onFermer }: Props) {
  const router = useRouter();
  const { refreshProfile } = useAuth();
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState<string | null>(null);

  const fermer = () => {
    if (enCours) return;
    setErreur(null);
    onFermer();
  };

  const commencer = async () => {
    if (numero === null) return;
    setErreur(null);
    setEnCours(true);
    const r = await demarrerExamen(numero);
    if ('erreur' in r) {
      setErreur(r.erreur);
      setEnCours(false);
      return;
    }
    suivre('exam_started', { examNumber: numero, totalQuestions: EXAMEN.questions });
    void refreshProfile();
    router.push(`/dashboard/examens/passer/${numero}`);
  };

  const reste = disponibles - 1;

  return (
    <Modale
      ouverte={numero !== null}
      onFermer={fermer}
      titre={`Examen ${numero}`}
      pied={
        <>
          <button type="button" onClick={commencer} disabled={enCours} className="bouton-plein w-full py-3.5 text-base">
            {enCours && <Loader2 className="h-5 w-5 animate-spin" />}
            Commencer l’examen
          </button>
          {erreur && (
            <p role="alert" className="mt-3 text-center text-sm font-medium text-red-700">
              {erreur}
            </p>
          )}
        </>
      }
    >
      <ul className="divide-y divide-gray-200 text-gray-700">
        <li className="py-3">
          <strong className="font-semibold text-gray-900">{EXAMEN.questions} questions</strong> en {EXAMEN.minutes} minutes
        </li>
        <li className="py-3">
          <strong className="font-semibold text-gray-900">{EXAMEN.seuil} bonnes réponses</strong> pour réussir
        </li>
        <li className="py-3">Vous pouvez quitter et reprendre : le temps s’arrête.</li>
        <li className="py-3">
          Un examen est utilisé. {reste > 0 ? `Il vous en restera ${reste}.` : 'C’est le dernier disponible.'}
        </li>
      </ul>
    </Modale>
  );
}
