'use client';

import { useState } from 'react';
import type { Demarche } from '@/lib/contacts/cerveau';
import ChoixDemarche from './ChoixDemarche';
import Recevoir from './Recevoir';

/** La démarche, puis l'adresse : le PDF n'est pas le même pour les trois. */
export default function ChoisirPdf({ nombres }: { nombres: Record<Demarche, number> }) {
  const [demarche, setDemarche] = useState<Demarche>('CSP');
  return (
    <div className="space-y-4">
      <ChoixDemarche valeur={demarche} onChoisir={setDemarche} nombres={nombres} />
      <Recevoir ressource="pdf" donnees={{ demarche }} />
    </div>
  );
}
