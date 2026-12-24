'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import Avancement from '@/components/questions/Avancement';
import { FICHES, type Fiche } from '@/lib/data/fiches';
import { CATEGORIE_DU_THEME, NOM_THEME, type ThemeExamen } from '@/lib/questions';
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

  if (fini) {
    return (
      <div className="carte p-5 sm:p-6">
        <h2 className="text-xl font-bold text-gray-900">
          Vous savez {sues.length} fiche{sues.length > 1 ? 's' : ''} sur {fiches.length}
        </h2>
        <p className="mt-1 text-gray-600">Vérifiez maintenant avec un quiz.</p>
        <Link prefetch={false} href={`/dashboard/entrainement/${CATEGORIE_DU_THEME[theme]}`} className="bouton-plein mt-5 w-full py-3">
          M’entraîner sur ce thème
        </Link>
        {suivant && (
          <button type="button" onClick={() => onSuivant(suivant)} className="bouton-discret mt-3 w-full py-3">
            Fiches suivantes&nbsp;: {NOM_THEME[suivant]}
          </button>
        )}
        <button type="button" onClick={() => recommencer(fiches)} className="mt-2 w-full py-3 text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
          Recommencer ces fiches
        </button>
      </div>
    );
  }

  return (
    <div>
      <Avancement numero={rang + 1} total={paquet.length} droite={revision ? 'À revoir' : aRevoir.length > 0 && `${aRevoir.length} à revoir`} />

      <FicheRevision fiche={fiche} visible={visible} className="mt-4" />

      <div className="mt-4 flex gap-3">
        {visible && (
          <button type="button" onClick={() => noter(false)} className="bouton-discret flex-1 py-3">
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
          className="bouton-plein flex-1 py-3"
        >
          {visible ? 'Je savais' : 'Voir la réponse'}
        </button>
      </div>

      <div className="mt-4 flex justify-between text-sm font-medium text-gray-700">
        <button
          type="button"
          onClick={() => {
            setVisible(false);
            setRang(rang - 1);
          }}
          disabled={rang === 0}
          className="flex items-center gap-1 py-3 pr-3 disabled:text-gray-400"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          Précédente
        </button>
        <button type="button" onClick={() => avancer()} className="flex items-center gap-1 py-3 pl-3">
          Suivante
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2 flex gap-6 border-t border-gray-200 pt-2 text-sm font-medium text-gray-600">
        <button type="button" onClick={() => recommencer([...fiches].sort(() => Math.random() - 0.5))} className="py-3 underline-offset-4 hover:underline">
          Mélanger les fiches
        </button>
        <button type="button" onClick={() => recommencer(fiches)} className="py-3 underline-offset-4 hover:underline">
          Recommencer
        </button>
      </div>
    </div>
  );
}
