'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils/cn';

const VUES = [
  { image: '/carousselle1_opt.webp', titre: 'Plus de 1 000 questions,', texte: 'd’après la liste officielle 2026' },
  { image: '/carousselle2_opt.webp', titre: 'Comprenez vos erreurs', texte: 'Une explication à chaque réponse.' },
  { image: '/carousselle3_opt.webp', titre: 'Révisez où vous voulez', texte: 'Sur téléphone, à votre rythme.' },
  { image: '/carousselle4_opt.webp', titre: 'Avancez thème par thème', texte: '600 questions d’entraînement.' },
  { image: '/carousselle7_opt.webp', titre: 'Passez des examens blancs', texte: '40 questions, 45 minutes.' },
];

const DUREE = 6000;

/** Les photos de l'accueil. Elles défilent seules, et s'arrêtent dès qu'on y touche. */
export default function Carrousel({ className }: { className?: string }) {
  const [courante, setCourante] = useState(0);
  // La vue la plus loin déjà montrée : on ne télécharge que celles-là et la suivante.
  const [chargees, setChargees] = useState(0);
  const [arrete, setArrete] = useState(false);

  useEffect(() => {
    if (arrete || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const minuteur = setInterval(() => setCourante((c) => (c + 1) % VUES.length), DUREE);
    return () => clearInterval(minuteur);
  }, [arrete]);

  useEffect(() => setChargees((c) => Math.max(c, courante)), [courante]);

  const montrer = (i: number) => {
    setArrete(true);
    setCourante((i + VUES.length) % VUES.length);
  };

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Se préparer à l’examen civique"
      className={cn('carte overflow-hidden', className)}
      onFocus={() => setArrete(true)}
    >
      <div className="relative aspect-[4/3] bg-gray-200">
        {VUES.map((vue, i) =>
          i <= chargees + 1 ? (
            <Image
              key={vue.image}
              src={vue.image}
              alt=""
              fill
              preload={i === 0}
              sizes="(max-width: 1024px) 100vw, 560px"
              className={cn('object-cover transition-opacity duration-700', i === courante ? 'opacity-100' : 'opacity-0')}
            />
          ) : null,
        )}
      </div>

      {/* Les repères : un trait fin à l'œil, 44 px de haut sous le doigt (la zone déborde sur la photo). */}
      <div className="relative -mt-5 flex pl-2.5">
        {VUES.map((vue, i) => (
          <button
            key={vue.image}
            type="button"
            onClick={() => montrer(i)}
            aria-label={`Photo ${i + 1} sur ${VUES.length} : ${vue.titre}`}
            aria-current={i === courante}
            className="px-1.5 pb-2.5 pt-8"
          >
            <span className={cn('block h-0.5 w-4 transition-colors', i === courante ? 'bg-gray-900' : 'bg-gray-300')} />
          </button>
        ))}
      </div>

      <div className="flex items-center pb-3 pl-4 pr-2">
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-900">{VUES[courante].titre}</p>
          <p className="text-sm text-gray-600">{VUES[courante].texte}</p>
        </div>
        <button type="button" onClick={() => montrer(courante - 1)} aria-label="Photo précédente" className="p-3 text-gray-500 hover:text-gray-900">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => montrer(courante + 1)} aria-label="Photo suivante" className="p-3 text-gray-500 hover:text-gray-900">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
