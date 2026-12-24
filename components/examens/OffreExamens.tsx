'use client';

import ChoixOffre from '@/components/offres/ChoixOffre';
import Modale from '@/components/ui/Modale';
import { rapporteAuVrai, type ScoreMini } from '@/lib/examens';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { retourDesExamens, type DroitsExamens } from '@/lib/utils/examCredits';

type Props = {
  ouverte: boolean;
  onFermer: () => void;
  droits: DroitsExamens;
  /** L'examen touché, s'il y en a un. */
  numero: number | null;
  mini: ScoreMini | null;
};

/**
 * L'offre ouverte depuis un examen réservé : l'essai pour un membre gratuit,
 * plus d'examens pour un abonné. En version courte, parce que le bouton doit se
 * voir sans défiler sur un petit téléphone : `ModaleOffre` le pousse sous le bord.
 */
export default function OffreExamens({ ouverte, onFermer, droits, numero, mini }: Props) {
  const textes = droits.abonne
    ? { titre: 'Plus d’examens, dès maintenant', texte: retourDesExamens(droits), sortie: 'Attendre mes prochains examens' }
    : { titre: numero ? `Passez l’examen ${numero}` : 'Passez un examen complet', texte: faitVrai(mini), sortie: 'Continuer gratuitement' };

  return (
    <Modale ouverte={ouverte} onFermer={onFermer} titre={textes.titre} texte={textes.texte}>
      <ChoixOffre source="examens" court className="pt-px" />
      <button type="button" onClick={onFermer} className="mt-1 w-full py-3 text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
        {textes.sortie}
      </button>
    </Modale>
  );
}

function faitVrai(mini: ScoreMini | null): string {
  const seuil = mini
    ? `Votre mini examen : ${rapporteAuVrai(mini.score, mini.total)} sur ${EXAMEN.questions}, il faut ${EXAMEN.seuil}.`
    : `Il faut ${EXAMEN.seuil} sur ${EXAMEN.questions}.`;
  return `${seuil} Rater le vrai examen, c’est repayer ${PRIX_PASSAGE}.`;
}
