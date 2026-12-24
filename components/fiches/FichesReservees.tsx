'use client';

import { useState } from 'react';
import AchatsUnite, { packsDeFiches } from '@/components/dashboard/AchatsUnite';
import RappelEssai from '@/components/offres/RappelEssai';
import { FICHES, nombreDeFiches, THEMES_FICHES } from '@/lib/data/fiches';
import FicheRevision from './FicheRevision';

export const TOTAL_FICHES = nombreDeFiches(THEMES_FICHES);

/** Sans accès : une vraie fiche à essayer, et l'essai gratuit à côté. */
export function FicheAEssayer() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="grid gap-3 lg:grid-cols-[3fr_2fr] lg:gap-4">
      <div className="flex flex-col">
        <FicheRevision fiche={FICHES.institutions[1]} theme="institutions" visible={visible} className="flex-1" />
        <button type="button" onClick={() => setVisible(!visible)} className="bouton-discret mt-3 w-full py-3">
          {visible ? 'Cacher la réponse' : 'Voir la réponse'}
        </button>
      </div>
      <RappelEssai
        source="fiches"
        titre={`Ouvrez les ${TOTAL_FICHES} fiches`}
        texte="Avec tous les niveaux et les examens blancs."
        className="lg:flex lg:flex-col lg:justify-center lg:p-8"
      />
    </div>
  );
}

/** Les packs de fiches, sans abonnement. `deux` : il a déjà le petit. */
export function SeulementLesFiches({ deux }: { deux: boolean }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-gray-900">Seulement les fiches</h2>
      <p className="mb-3 text-gray-600">Vous payez une seule fois.</p>
      <AchatsUnite source="fiches" articles={packsDeFiches({ deux, cinq: false })} />
    </section>
  );
}
