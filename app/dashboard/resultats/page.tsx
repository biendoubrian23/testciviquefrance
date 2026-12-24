'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import BlocFort from '@/components/dashboard/BlocFort';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import BilanResultats from '@/components/resultats/BilanResultats';
import CarreResultat from '@/components/resultats/CarreResultat';
import ScoresRecents from '@/components/resultats/ScoresRecents';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';
import { chargerResultats, type Resultat } from '@/lib/resultats';

/** Deux rangées sur ordinateur, quatre sur téléphone. */
const VISIBLES = 12;

/** Ses derniers quiz et examens blancs. */
export default function ResultatsPage() {
  const { user } = useAuth();
  const supabase = useSupabase();
  const [resultats, setResultats] = useState<Resultat[] | null>(null);
  const [erreur, setErreur] = useState(false);
  const userId = user?.id;

  const charger = useCallback(() => {
    if (!userId) return;
    setErreur(false);
    chargerResultats(supabase, userId).then(setResultats, () => setErreur(true));
  }, [supabase, userId]);

  useEffect(charger, [charger]);

  return (
    <div className="mx-auto max-w-[90rem]">
      <h1 className="text-2xl font-bold text-gray-900">Mes résultats</h1>
      <p className="mt-1 text-gray-600">Il faut 80&nbsp;% de bonnes réponses pour réussir.</p>

      <div className="mt-5">
        {erreur ? (
          <ErreurChargement onReessayer={charger} />
        ) : resultats === null ? (
          <div className="carte h-64" role="status" aria-label="Chargement" />
        ) : resultats.length === 0 ? (
          <BlocFort titre="Pas encore de résultat" texte="Faites un premier quiz de 10 questions : votre score s’affichera ici.">
            <Link prefetch={false} href="/dashboard/entrainement" className="bouton-discret w-full py-3 sm:w-auto">
              Choisir un thème
            </Link>
          </BlocFort>
        ) : (
          <Bilan resultats={resultats} />
        )}
      </div>
    </div>
  );
}

function Bilan({ resultats }: { resultats: Resultat[] }) {
  const [tout, setTout] = useState(false);
  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[3fr_2fr] lg:gap-4">
        <ScoresRecents resultats={resultats} className="carte p-5 sm:p-6" />
        <BilanResultats resultats={resultats} className="carte flex flex-col p-5 sm:p-6" />
      </div>

      <div className="mb-3 mt-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <h2 className="text-lg font-bold text-gray-900">{resultats.length > 1 ? `Vos ${resultats.length} derniers résultats` : 'Votre premier résultat'}</h2>
        <p className="flex gap-4 text-sm text-gray-600">
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm bg-gray-700" />
            Réussi
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden="true" className="h-3.5 w-3.5 rounded-sm border-2 border-gray-700 bg-white" />À refaire
          </span>
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-2 min-[350px]:grid-cols-3 sm:gap-3 md:grid-cols-4 xl:grid-cols-6 xl:gap-4">
        {(tout ? resultats : resultats.slice(0, VISIBLES)).map((r) => (
          <li key={r.id}>
            <CarreResultat resultat={r} />
          </li>
        ))}
      </ul>
      {!tout && resultats.length > VISIBLES && (
        <button type="button" onClick={() => setTout(true)} className="bouton-discret mt-4 w-full sm:w-auto">
          Voir les {resultats.length} résultats
        </button>
      )}
    </>
  );
}
