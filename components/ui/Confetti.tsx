'use client';

import { useEffect, useState } from 'react';

const BLEUS = ['#1D4ED8', '#2563EB', '#60A5FA', '#BFDBFE'];
const DUREE = 1800;

const tirer = () =>
  Array.from({ length: 28 }, (_, i) => ({
    gauche: 4 + (i / 27) * 92 + (Math.random() - 0.5) * 4,
    chute: 90 + Math.random() * 110,
    derive: (Math.random() - 0.5) * 50,
    tour: 120 + Math.random() * 240,
    retard: Math.random() * 250,
    couleur: BLEUS[i % BLEUS.length],
  }));

/**
 * Quelques papiers bleus qui tombent une fois en haut de l'écran, pour un niveau
 * réussi. Rien du tout si l'utilisateur demande moins de mouvement.
 */
export default function Confetti() {
  const [papiers, setPapiers] = useState<ReturnType<typeof tirer>>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPapiers(tirer());
    const fin = setTimeout(() => setPapiers([]), DUREE + 400);
    return () => clearTimeout(fin);
  }, []);

  if (!papiers.length) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-40 h-80 overflow-hidden" aria-hidden="true">
      <style>{`@keyframes papier { 0% { opacity: 0; transform: translate3d(0, -12px, 0) } 15% { opacity: 1 } 70% { opacity: 1 } 100% { opacity: 0; transform: translate3d(var(--derive), var(--chute), 0) rotate(var(--tour)) } }`}</style>
      {papiers.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block h-2.5 w-1.5"
          style={
            {
              left: `${p.gauche}%`,
              backgroundColor: p.couleur,
              animation: `papier ${DUREE}ms cubic-bezier(0.25, 0.6, 0.45, 1) ${p.retard}ms both`,
              '--derive': `${p.derive}px`,
              '--chute': `${p.chute}px`,
              '--tour': `${p.tour}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
