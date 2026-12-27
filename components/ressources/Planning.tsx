'use client';

import { useDeferredValue, useMemo, useState } from 'react';
import { ajouter, ecart, estJour } from '@/lib/contacts/dates';
import { direVerdict, MINUTES, planning, type DonneesPlanning } from '@/lib/contacts/planning';
import { suivre } from '@/lib/mesure';
import { cn } from '@/lib/utils/cn';
import ChoixDemarche, { etatTouche, TOUCHE } from './ChoixDemarche';
import LigneJour from './JoursPlanning';
import Recevoir from './Recevoir';

/** Trois réponses, et les sept premiers jours s'affichent. Tout se calcule dans la page ; `depart` est déjà écrit dans le HTML. */
export default function Planning({ depart }: { depart: DonneesPlanning }) {
  const [d, setD] = useState(depart);
  const [dateSaisie, setDateSaisie] = useState('');
  const [touche, setTouche] = useState(false);
  const changer = (x: Partial<DonneesPlanning>) => {
    if (!touche) suivre('planning_essaye', {});
    setTouche(true);
    setD((avant) => ({ ...avant, ...x }));
  };
  const lent = useDeferredValue(d);
  const p = useMemo(() => planning(lent), [lent]);
  const verdict = direVerdict(p);
  const valable = (v: string) => estJour(v) && ecart(d.debut, v) >= 1 && ecart(d.debut, v) <= 730;
  const reste = p.jours.length - 7;

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <div className="space-y-6">
        <ChoixDemarche valeur={d.demarche} onChoisir={(demarche) => changer({ demarche })} />
        <fieldset>
          <legend className="mb-2 font-semibold text-gray-900">Votre examen</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="button"
              aria-pressed={d.examen === null}
              onClick={() => {
                setDateSaisie('');
                changer({ examen: null });
              }}
              className={cn(TOUCHE, etatTouche(d.examen === null))}
            >
              Pas encore de date
            </button>
            <label className="block">
              <span className="sr-only">Date de l’examen</span>
              <input
                type="date"
                min={ajouter(d.debut, 1)}
                max={ajouter(d.debut, 730)}
                value={dateSaisie}
                onChange={(e) => {
                  setDateSaisie(e.target.value);
                  if (valable(e.target.value)) changer({ examen: e.target.value });
                }}
                className={cn('champ min-h-[3rem] text-base', d.examen !== null && 'border-primary-600 ring-1 ring-primary-600')}
              />
            </label>
          </div>
          {dateSaisie !== '' && !valable(dateSaisie) && <p className="mt-2 text-sm font-medium text-red-700">Choisissez une date à partir de demain.</p>}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold text-gray-900">Minutes par jour</legend>
          <div className="grid grid-cols-4 gap-2">
            {MINUTES.map((m) => (
              <button key={m} type="button" aria-pressed={d.minutes === m} onClick={() => changer({ minutes: m })} className={cn(TOUCHE, 'text-lg', etatTouche(d.minutes === m))}>
                {m}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="hidden lg:block">
          <Recevoir ressource="planning" donnees={d} />
        </div>
      </div>
      <div>
        <div aria-live="polite" className="rounded-xl bg-gray-900 p-5 text-white">
          <p className="text-xl font-bold sm:text-2xl">{verdict.titre}</p>
          <p className="mt-1.5 text-gray-200">{verdict.texte}</p>
        </div>
        <h2 className="mt-6 text-lg font-bold text-gray-900">Vos {Math.min(7, p.jours.length)} premiers jours</h2>
        <ol className="mt-1 divide-y divide-gray-200 border-b border-gray-200">
          {p.jours.slice(0, 7).map((j) => (
            <li key={j.jour + j.type}>
              <LigneJour jour={j} />
            </li>
          ))}
        </ol>
        {reste > 0 && <p className="mt-3 font-semibold text-gray-900">Et {reste} jours de plus dans l’e-mail, à cocher et à mettre dans votre agenda.</p>}
        <div className="mt-6 lg:hidden">
          <Recevoir ressource="planning" donnees={d} />
        </div>
      </div>
    </div>
  );
}
