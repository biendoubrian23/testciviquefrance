'use client';

import ErreurChargement from '@/components/entrainement/ErreurChargement';
import LignesThemes from '@/components/entrainement/LignesThemes';
import { useProgression } from '@/hooks/useProgression';

export default function EntrainementPage() {
  const { etats, erreur, reessayer } = useProgression();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">S&apos;entraîner</h1>
      <p className="mt-1 text-gray-600">Choisissez un thème. Il faut 8 bonnes réponses sur 10 pour réussir un niveau.</p>
      <div className="mt-5">{erreur ? <ErreurChargement onReessayer={reessayer} /> : <LignesThemes etats={etats} />}</div>
    </div>
  );
}
