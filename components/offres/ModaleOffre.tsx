'use client';

import Modale from '@/components/ui/Modale';
import ChoixOffre from '@/components/offres/ChoixOffre';
import { useAcces } from '@/hooks/useAcces';

type Props = {
  ouverte: boolean;
  onFermer: () => void;
  source: string;
  titre: string;
  /** Une phrase, avec un fait vrai (son score, le seuil de 32 sur 40…). */
  texte?: string;
};

/** L'offre ouverte sur place, là où le besoin apparaît, sans changer de page. */
export default function ModaleOffre({ ouverte, onFermer, source, titre, texte }: Props) {
  const { abonne } = useAcces();
  return (
    <Modale ouverte={ouverte} onFermer={onFermer} titre={titre} texte={texte}>
      <ChoixOffre
        source={source}
        colle
        sousBouton={
          <button type="button" onClick={onFermer} className="mt-1 w-full py-2 text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
            {abonne ? 'Plus tard' : 'Continuer gratuitement'}
          </button>
        }
      />
    </Modale>
  );
}
