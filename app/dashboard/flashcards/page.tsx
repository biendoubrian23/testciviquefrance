'use client';

import { useState } from 'react';
import AttenteProfil from '@/components/dashboard/AttenteProfil';
import FichesReservees, { ThemeReserve } from '@/components/fiches/FichesReservees';
import Paquet from '@/components/fiches/Paquet';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { THEMES_FICHES, THEMES_PACK_2 } from '@/lib/data/fiches';
import { NOM_THEME, type ThemeExamen } from '@/lib/questions';

export default function FichesPage() {
  const { profile } = useAuth();
  const { pret, abonne } = useAcces();
  const [theme, setTheme] = useState<ThemeExamen>(THEMES_FICHES[0]);

  let ouverts: readonly ThemeExamen[] = [];
  if (abonne || profile?.flashcards_5_themes) ouverts = THEMES_FICHES;
  else if (profile?.flashcards_2_themes) ouverts = THEMES_PACK_2;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Fiches de révision</h1>
      <p className="mb-5 mt-1 text-gray-600">Répondez dans votre tête, puis regardez la réponse.</p>

      {!pret ? (
        <AttenteProfil />
      ) : ouverts.length === 0 ? (
        <FichesReservees />
      ) : (
        <>
          <label className="mb-5 block text-sm font-medium text-gray-700">
            Thème
            <select value={theme} onChange={(e) => setTheme(e.target.value as ThemeExamen)} className="champ mt-1.5 font-normal">
              {THEMES_FICHES.map((t) => (
                <option key={t} value={t}>
                  {NOM_THEME[t]}
                  {!ouverts.includes(t) && ' (réservé)'}
                </option>
              ))}
            </select>
          </label>
          {ouverts.includes(theme) ? <Paquet key={theme} theme={theme} suivant={ouverts[ouverts.indexOf(theme) + 1]} onSuivant={setTheme} /> : <ThemeReserve />}
        </>
      )}
    </div>
  );
}
