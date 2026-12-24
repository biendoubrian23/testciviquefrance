'use client';

import ErreurChargement from '@/components/entrainement/ErreurChargement';
import CarresThemes from '@/components/entrainement/CarresThemes';
import { useProgression } from '@/hooks/useProgression';

export default function EntrainementPage() {
  const { etats, erreur, reessayer } = useProgression();

  return (
    // Sur ordinateur, la largeur suit la hauteur de l'écran : les deux rangées de carrés tiennent sans défiler.
    <div className="mx-auto max-w-3xl lg:max-w-[min(72rem,max(48rem,calc((100vh-10rem)*1.5)))]">
      <h1 className="text-2xl font-bold text-gray-900">S&apos;entraîner</h1>
      <p className="mt-1 text-gray-600">Choisissez un thème. Il faut 8 bonnes réponses sur 10 pour réussir un niveau.</p>
      <div className="mt-5">{erreur ? <ErreurChargement onReessayer={reessayer} /> : <CarresThemes etats={etats} />}</div>
    </div>
  );
}
