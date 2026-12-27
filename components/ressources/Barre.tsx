import { Check, X } from 'lucide-react';
import type { Case } from '@/lib/contacts/defi';
import { cn } from '@/lib/utils/cn';

const STYLE: Record<Case, string> = {
  juste: 'bg-green-700 text-white', faux: 'bg-red-700 text-white', ici: 'bg-primary-600 text-white', vide: 'bg-amber-100 text-amber-900', avenir: 'bg-gray-200 text-gray-600',
};
const DIT: Record<Case, string> = { juste: 'juste', faux: 'faux', ici: 'aujourd’hui', vide: 'sans réponse', avenir: 'à venir' };

/** Les sept carrés du défi, comme dans l'e-mail. */
export default function Barre({ cases }: { cases: Case[] }) {
  return (
    <ol className="grid grid-cols-7 gap-1.5" aria-label="Les sept questions du défi">
      {cases.map((c, i) => (
        <li key={i} className={cn('flex h-10 items-center justify-center rounded-md font-bold', STYLE[c])}>
          <span className="sr-only">
            Question {i + 1}, {DIT[c]}
          </span>
          <span aria-hidden="true">{c === 'juste' ? <Check className="h-5 w-5" strokeWidth={3} /> : c === 'faux' ? <X className="h-5 w-5" strokeWidth={3} /> : i + 1}</span>
        </li>
      ))}
    </ol>
  );
}
