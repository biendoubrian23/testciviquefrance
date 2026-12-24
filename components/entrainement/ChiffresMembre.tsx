import type { ReactNode } from 'react';
import type { Chiffres, Jour } from '@/hooks/useChiffres';
import { CATEGORIES } from '@/lib/data/categories';
import type { EtatTheme } from '@/lib/progression';
import { NB_EXAMENS } from '@/lib/questions';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';
import { cn } from '@/lib/utils/cn';

const NIVEAUX = CATEGORIES.length * NIVEAUX_PAR_THEME;
const nombre = new Intl.NumberFormat('fr-FR');

/** Ce qu'il a déjà fait, en quatre chiffres. */
export default function ChiffresMembre({ etats, chiffres }: { etats: Record<string, EtatTheme>; chiffres: Chiffres | null | undefined }) {
  const reussis = Object.values(etats).reduce((n, e) => n + e.reussis, 0);
  return (
    <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      <Chiffre nom="Niveaux réussis" valeur={reussis} sur={NIVEAUX} />
      <Chiffre nom="Questions faites" valeur={chiffres && nombre.format(chiffres.repondues)} />
      <Chiffre nom="Examens réussis" valeur={chiffres?.examensReussis} sur={chiffres ? NB_EXAMENS : undefined} />
      <div className="carte flex flex-col p-4 sm:p-5">
        <dt className="text-sm text-gray-600">Ces 7 jours</dt>
        <dd className="mt-auto pt-2">{chiffres ? <Semaine jours={chiffres.semaine} /> : <span className="block h-12" />}</dd>
      </div>
    </dl>
  );
}

function Chiffre({ nom, valeur, sur }: { nom: string; valeur: ReactNode; sur?: number }) {
  return (
    <div className="carte flex flex-col p-4 sm:p-5">
      <dt className="text-sm text-gray-600">{nom}</dt>
      <dd className="mt-auto pt-2">
        <span className="text-4xl font-bold leading-none tabular-nums text-gray-900">{valeur ?? '\u00a0'}</span>
        {sur !== undefined && <span className="text-base text-gray-500"> sur {sur}</span>}
      </dd>
    </div>
  );
}

/** Une barre par jour, aujourd'hui à droite. */
function Semaine({ jours }: { jours: Jour[] }) {
  const haut = Math.max(...jours.map((j) => j.questions), 10);
  return (
    <ul className="flex h-12 items-end gap-1.5">
      {jours.map((j, i) => {
        const nom = j.le.toLocaleDateString('fr-FR', { weekday: 'long' });
        const texte = `${nom} : ${j.questions} question${j.questions > 1 ? 's' : ''}`;
        const aujourdhui = i === jours.length - 1;
        return (
          <li key={nom} title={texte} className="flex h-full flex-1 flex-col justify-end">
            <span className="sr-only">{texte}</span>
            <span
              aria-hidden="true"
              className={cn('mx-auto w-full max-w-5 rounded-t-sm', j.questions ? 'bg-primary-600' : 'bg-gray-200')}
              style={{ height: j.questions ? `${Math.max(6, (j.questions / haut) * 30)}px` : '3px' }}
            />
            <span aria-hidden="true" className={cn('mt-1 text-center text-[0.6875rem] uppercase leading-none', aujourdhui ? 'font-bold text-gray-900' : 'text-gray-500')}>
              {nom[0]}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
