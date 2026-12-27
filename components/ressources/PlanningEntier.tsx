'use client';

import { CalendarPlus, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { direVerdict, planning, semaines, type DonneesPlanning } from '@/lib/contacts/planning';
import { suivre } from '@/lib/mesure';
import LigneJour from './JoursPlanning';

const HEURES = ['07:00', '08:00', '12:30', '18:00', '19:00', '20:00', '21:00'];

/** Tout le planning : une case par jour, gardée sur cet appareil, l'impression et le fichier d'agenda. */
export default function PlanningEntier({ livraison, donnees, auj }: { livraison: string; donnees: DonneesPlanning; auj: string }) {
  const p = planning(donnees);
  const verdict = direVerdict(p);
  const cle = `tcf_planning_${livraison}`;
  const [faits, setFaits] = useState<string[]>([]);
  const [heure, setHeure] = useState('19:00');
  useEffect(() => {
    try {
      const lu: unknown = JSON.parse(localStorage.getItem(cle) ?? '[]');
      if (Array.isArray(lu)) setFaits(lu.filter((j): j is string => typeof j === 'string'));
    } catch {
      // Stockage refusé : les cases marchent quand même, le temps de la visite.
    }
  }, [cle]);
  const cocher = (jour: string) => {
    const suite = faits.includes(jour) ? faits.filter((j) => j !== jour) : [...faits, jour];
    setFaits(suite);
    if (!faits.includes(jour)) suivre('planning_jour_coche', { fait: suite.length });
    try {
      localStorage.setItem(cle, JSON.stringify(suite));
    } catch {
      // Même raison.
    }
  };

  return (
    <>
      <h1 className="mt-5 text-3xl font-bold text-gray-900">{verdict.titre}</h1>
      <p className="mt-2 text-gray-700">{verdict.texte}</p>
      <div className="mt-5 grid gap-3 print:hidden sm:grid-cols-2">
        <button type="button" onClick={() => window.print()} className="bouton-discret w-full py-3.5 text-base">
          <Printer aria-hidden="true" className="h-5 w-5" /> Imprimer
        </button>
        <div className="flex gap-2">
          <label className="flex-none">
            <span className="sr-only">L’heure de vos révisions</span>
            <select value={heure} onChange={(e) => setHeure(e.target.value)} className="champ h-full w-auto text-base">
              {HEURES.map((h) => (
                <option key={h} value={h}>
                  {h.replace(':', ' h ').replace(' h 00', ' h')}
                </option>
              ))}
            </select>
          </label>
          <a href={`/api/contacts/agenda/${livraison}?h=${heure}`} onClick={() => suivre('planning_agenda', {})} className="bouton-discret w-full py-3.5 text-base">
            <CalendarPlus aria-hidden="true" className="h-5 w-5" /> Mettre dans mon agenda
          </a>
        </div>
      </div>
      <p className="mt-6 font-semibold text-gray-900 print:hidden" role="status">
        {faits.length} sur {p.jours.length} jours faits
      </p>
      {semaines(p.jours).map((s, i) => (
        <section key={s[0].jour} className="mt-6 break-inside-avoid">
          <h2 className="text-lg font-bold text-gray-900">Semaine {i + 1}</h2>
          <ol className="mt-1 divide-y divide-gray-200 border-y border-gray-200">
            {s.map((j) => (
              <li key={j.jour + j.type} aria-current={j.jour === auj ? 'date' : undefined} className={j.jour === auj ? 'bg-amber-100 px-2' : undefined}>
                <LigneJour
                  jour={j}
                  enfant={
                    <label className="flex h-12 w-12 flex-none cursor-pointer items-center justify-center">
                      <span className="sr-only">C’est fait</span>
                      <input type="checkbox" checked={faits.includes(j.jour)} onChange={() => cocher(j.jour)} className="h-6 w-6 rounded border-gray-400 text-green-700 focus:ring-primary-600" />
                    </label>
                  }
                />
              </li>
            ))}
          </ol>
        </section>
      ))}
      {p.ensuite && <p className="mt-4 text-gray-700">Votre examen est plus loin : refaites votre planning quand vous arriverez au bout de celui-ci.</p>}
    </>
  );
}
