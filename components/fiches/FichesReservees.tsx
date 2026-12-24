'use client';

import { useState } from 'react';
import AchatsUnite, { packsDeFiches } from '@/components/dashboard/AchatsUnite';
import RappelEssai from '@/components/offres/RappelEssai';
import { FICHES, nombreDeFiches, THEMES_FICHES } from '@/lib/data/fiches';
import FicheRevision from './FicheRevision';

const TOTAL = nombreDeFiches(THEMES_FICHES);

/** Sans accès : une vraie fiche à essayer, l'essai gratuit, puis les fiches seules. */
export default function FichesReservees() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="space-y-6">
      <div>
        <FicheRevision fiche={FICHES.institutions[1]} visible={visible} className="sm:min-h-[12rem]" />
        <button type="button" onClick={() => setVisible(!visible)} className="bouton-discret mt-3 w-full">
          {visible ? 'Cacher la réponse' : 'Voir la réponse'}
        </button>
      </div>
      <RappelEssai source="fiches" titre={`Ouvrez les ${TOTAL} fiches`} texte="Avec tous les niveaux et les examens blancs." />
      <SeulementLesFiches deux={false} />
    </div>
  );
}

/** Il a le petit pack, et touche un thème qui n'y est pas. */
export function ThemeReserve() {
  return (
    <div className="space-y-6">
      <RappelEssai source="fiches" titre="Ce thème n’est pas dans votre pack" texte={`L’essai ouvre les ${TOTAL} fiches, tous les niveaux et les examens blancs.`} />
      <SeulementLesFiches deux />
    </div>
  );
}

function SeulementLesFiches({ deux }: { deux: boolean }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-gray-900">Seulement les fiches</h2>
      <p className="mb-3 text-gray-600">Vous payez une seule fois.</p>
      <AchatsUnite source="fiches" articles={packsDeFiches({ deux, cinq: false })} />
    </section>
  );
}
