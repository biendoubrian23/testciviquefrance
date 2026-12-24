'use client';

import { useState } from 'react';
import ModaleOffre from '@/components/offres/ModaleOffre';
import { useAcces } from '@/hooks/useAcces';
import { suivre } from '@/lib/mesure';
import { ESSAI_BOUTON, conditions } from '@/lib/offres';
import { cn } from '@/lib/utils/cn';

type Props = {
  source: string;
  titre: string;
  texte?: string;
  className?: string;
};

/** Le bouton de l'essai, sa condition écrite dessous, et la fenêtre qu'il ouvre. `titre` et `texte` sont repris dans la fenêtre. */
export function BoutonEssai({ source, titre, texte, className }: Props) {
  const [ouverte, setOuverte] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => {
          suivre('offre_clic', { source });
          setOuverte(true);
        }}
        className={cn('bouton-plein', className)}
      >
        {ESSAI_BOUTON}
      </button>
      <p className="mt-2 text-sm text-gray-500">{conditions('premium')}</p>
      <ModaleOffre ouverte={ouverte} onFermer={() => setOuverte(false)} source={source} titre={titre} texte={texte} />
    </>
  );
}

/** Le rappel de l'essai dans une page. Ne s'affiche jamais à un abonné. */
export default function RappelEssai({ source, titre, texte, className }: Props) {
  const { pret, abonne } = useAcces();
  if (!pret || abonne) return null;
  return (
    <section className={cn('carte p-5', className)}>
      <h2 className="text-lg font-bold text-gray-900">{titre}</h2>
      {texte && <p className="mt-1 text-gray-600">{texte}</p>}
      <BoutonEssai source={source} titre={titre} texte={texte} className="mt-4 w-full sm:w-auto" />
    </section>
  );
}
