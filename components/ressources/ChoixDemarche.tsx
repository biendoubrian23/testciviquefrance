'use client';

import type { Demarche } from '@/lib/contacts/cerveau';
import { cn } from '@/lib/utils/cn';

export const DEMARCHES: { id: Demarche; nom: string }[] = [
  { id: 'CSP', nom: 'Carte de séjour pluriannuelle' },
  { id: 'CR', nom: 'Carte de résident' },
  { id: 'NAT', nom: 'Naturalisation' },
];
/** La taille d'une réponse à toucher, la même dans tous les outils. */
export const TOUCHE = 'min-h-[3rem] rounded-lg border px-3 py-2 text-base font-semibold transition-colors';
export const etatTouche = (prise: boolean) => (prise ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300 bg-white text-gray-900 hover:border-gray-500');

/** Une démarche sur trois. `nombres` : combien de questions dans la liste de chacune. */
export default function ChoixDemarche({ valeur, onChoisir, nombres }: { valeur: Demarche; onChoisir: (d: Demarche) => void; nombres?: Record<Demarche, number> }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold text-gray-900">Votre démarche</legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {DEMARCHES.map((d) => (
          <button key={d.id} type="button" aria-pressed={valeur === d.id} onClick={() => onChoisir(d.id)} className={cn(TOUCHE, 'flex items-center justify-between gap-3 text-left sm:flex-col sm:items-start sm:justify-start sm:gap-1', etatTouche(valeur === d.id))}>
            {nombres && <span className="order-2 text-2xl font-bold sm:order-none sm:text-3xl">{nombres[d.id]}</span>}
            <span className="leading-tight">{d.nom}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}
