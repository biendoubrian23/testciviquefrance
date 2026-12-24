'use client';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import AttenteProfil from '@/components/dashboard/AttenteProfil';
import CarresFiches from '@/components/fiches/CarresFiches';
import { FicheAEssayer, SeulementLesFiches, TOTAL_FICHES } from '@/components/fiches/FichesReservees';
import Paquet from '@/components/fiches/Paquet';
import ModaleOffre from '@/components/offres/ModaleOffre';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { THEMES_FICHES, THEMES_PACK_2 } from '@/lib/data/fiches';
import { suivre } from '@/lib/mesure';
import { NOM_THEME, type ThemeExamen } from '@/lib/questions';

const adresse = (theme: ThemeExamen) => `/dashboard/flashcards?theme=${theme}`;

export default function FichesPage() {
  return (
    <Suspense>
      <Fiches />
    </Suspense>
  );
}

function Fiches() {
  const { profile } = useAuth();
  const { pret, abonne } = useAcces();
  const router = useRouter();
  const demande = useSearchParams().get('theme');
  const [bloque, setBloque] = useState<ThemeExamen | null>(null);

  let ouverts: readonly ThemeExamen[] = [];
  if (abonne || profile?.flashcards_5_themes) ouverts = THEMES_FICHES;
  else if (profile?.flashcards_2_themes) ouverts = THEMES_PACK_2;
  const theme = ouverts.find((t) => t === demande);

  if (theme) {
    return (
      <div className="mx-auto max-w-6xl">
        <Link prefetch={false} href="/dashboard/flashcards" className="-ml-1 inline-flex items-center gap-1 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Toutes les fiches
        </Link>
        <h1 className="sr-only">Fiches de révision, {NOM_THEME[theme]}</h1>
        <Paquet key={theme} theme={theme} suivant={ouverts[ouverts.indexOf(theme) + 1]} onSuivant={(t) => router.push(adresse(t))} />
      </div>
    );
  }

  const choisir = (t: ThemeExamen) => {
    if (ouverts.includes(t)) return router.push(adresse(t));
    suivre('fiches_bloquees', { theme: t });
    setBloque(t);
  };

  return (
    <div className="mx-auto max-w-[90rem]">
      <h1 className="text-2xl font-bold text-gray-900">Fiches de révision</h1>
      <p className="mb-5 mt-1 text-gray-600">Répondez dans votre tête, puis regardez la réponse.</p>

      {!pret ? (
        <AttenteProfil />
      ) : (
        <>
          {ouverts.length === 0 && (
            <>
              <FicheAEssayer />
              <h2 className="mb-3 mt-7 text-lg font-bold text-gray-900">Les {TOTAL_FICHES} fiches</h2>
            </>
          )}
          <CarresFiches ouverts={ouverts} onChoisir={choisir} />
          {ouverts.length < THEMES_FICHES.length && (
            <div className="mt-7">
              <SeulementLesFiches deux={ouverts.length > 0} />
            </div>
          )}
        </>
      )}

      <ModaleOffre
        ouverte={bloque !== null}
        onFermer={() => setBloque(null)}
        source="fiches"
        titre={bloque ? `Fiches\u00a0: ${NOM_THEME[bloque]}` : ''}
        texte={`L’essai ouvre les ${TOTAL_FICHES} fiches, tous les niveaux et les examens blancs.`}
      />
    </div>
  );
}
