'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import BlocFort from '@/components/dashboard/BlocFort';
import { FICHES, type Fiche } from '@/lib/data/fiches';
import { CATEGORIE_DU_THEME, NOM_THEME, type ThemeExamen } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';
import { categorieDe } from './CarresFiches';
import FicheRevision from './FicheRevision';

type Props = {
  theme: ThemeExamen;
  /** Le thème ouvert qui vient après, s'il y en a un. */
  suivant?: ThemeExamen;
  onSuivant: (theme: ThemeExamen) => void;
};

/**
 * Les fiches d'un thème, une par une. Celles qu'il ne savait pas reviennent à
 * la fin, jusqu'à ce qu'il les sache toutes. Se remonte à chaque thème (`key`).
 */
export default function Paquet({ theme, suivant, onSuivant }: Props) {
  const fiches = FICHES[theme];
  const [paquet, setPaquet] = useState<readonly Fiche[]>(fiches);
  const [rang, setRang] = useState(0);
  const [visible, setVisible] = useState(false);
  const [sues, setSues] = useState<readonly string[]>([]);
  const [aRevoir, setARevoir] = useState<readonly Fiche[]>([]);
  const [revision, setRevision] = useState(false);
  const [fini, setFini] = useState(false);
  const fiche = paquet[rang];

  const recommencer = (ordre: readonly Fiche[]) => {
    setPaquet(ordre);
    setRang(0);
    setVisible(false);
    setSues([]);
    setARevoir([]);
    setRevision(false);
    setFini(false);
  };

  const avancer = (reste = aRevoir) => {
    setVisible(false);
    if (rang < paquet.length - 1) {
      setRang(rang + 1);
    } else if (reste.length > 0) {
      setPaquet(reste);
      setRang(0);
      setARevoir([]);
      setRevision(true);
    } else {
      setFini(true);
    }
  };

  const noter = (su: boolean) => {
    const autres = sues.filter((id) => id !== fiche.id);
    const reste = aRevoir.filter((f) => f.id !== fiche.id);
    setSues(su ? [...autres, fiche.id] : autres);
    if (!su) reste.push(fiche);
    setARevoir(reste);
    avancer(reste);
  };

  const couleurDe = (f: Fiche) => (sues.includes(f.id) ? 'bg-green-700' : aRevoir.some((x) => x.id === f.id) ? 'bg-amber-500' : 'bg-gray-200');

  if (fini) {
    return (
      <BlocFort
        categorie={categorieDe(theme)}
        titre={`Vous savez ${sues.length} fiche${sues.length > 1 ? 's' : ''} sur\u00a0${fiches.length}`}
        texte="Vérifiez maintenant avec un quiz."
        className="min-h-[18rem]"
      >
        <Link prefetch={false} href={`/dashboard/entrainement/${CATEGORIE_DU_THEME[theme]}`} className="bouton-discret w-full py-3 sm:w-auto">
          M’entraîner sur ce thème
        </Link>
        {suivant && (
          <button type="button" onClick={() => onSuivant(suivant)} className="px-3 py-3 text-center font-medium underline-offset-4 hover:underline">
            Fiches suivantes&nbsp;: {NOM_THEME[suivant]}
          </button>
        )}
        <button type="button" onClick={() => recommencer(fiches)} className="px-3 py-3 text-center font-medium underline-offset-4 hover:underline">
          Recommencer
        </button>
      </BlocFort>
    );
  }

  const fleche = 'flex items-center gap-1 py-3 text-sm font-medium text-gray-700 disabled:text-gray-400';
  return (
    <div className="mt-1 grid gap-3 lg:grid-cols-[1fr_20rem] lg:gap-4">
      <div>
        <FicheRevision fiche={fiche} theme={theme} visible={visible} />

        <div className="mt-3 flex gap-3">
          {visible && (
            <button type="button" onClick={() => noter(false)} className="bouton-discret flex-1 py-3 text-base">
              À revoir
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              if (!visible) setVisible(true);
              // Un double appui sur « Voir la réponse » ne doit pas compter la fiche comme sue.
              else if (e.detail < 2) noter(true);
            }}
            className="bouton-plein flex-1 py-3 text-base"
          >
            {visible ? 'Je savais' : 'Voir la réponse'}
          </button>
        </div>
      </div>

      <section className="carte flex flex-col p-5">
        <h2 className="text-sm font-medium text-gray-600">{revision ? 'Fiches à revoir' : 'Fiche'}</h2>
        <p className="mt-1">
          <span className="text-4xl font-bold leading-none tabular-nums text-gray-900">{rang + 1}</span>
          <span className="text-base text-gray-500"> sur {paquet.length}</span>
        </p>
        <ul className="mt-4 flex gap-1" aria-hidden="true">
          {paquet.map((f, i) => (
            <li key={f.id} className={cn('h-2 flex-1 rounded-sm', couleurDe(f))} style={i === rang ? { backgroundColor: '#111827' } : undefined} />
          ))}
        </ul>
        <dl className="mt-4 flex gap-8">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-green-700" />
            <dt className="text-gray-600">Sues</dt>
            <dd className="font-bold tabular-nums text-gray-900">{sues.length}</dd>
          </div>
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-amber-500" />
            <dt className="text-gray-600">À revoir</dt>
            <dd className="font-bold tabular-nums text-gray-900">{aRevoir.length}</dd>
          </div>
        </dl>

        <div className="mt-auto pt-3">
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                setRang(rang - 1);
              }}
              disabled={rang === 0}
              className={fleche}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              Précédente
            </button>
            <button type="button" onClick={() => avancer()} className={fleche}>
              Suivante
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="flex justify-between border-t border-gray-200 pt-1 text-sm font-medium text-gray-600">
            <button type="button" onClick={() => recommencer([...fiches].sort(() => Math.random() - 0.5))} className="py-3 underline-offset-4 hover:underline">
              Mélanger
            </button>
            <button type="button" onClick={() => recommencer(fiches)} className="py-3 underline-offset-4 hover:underline">
              Recommencer
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
