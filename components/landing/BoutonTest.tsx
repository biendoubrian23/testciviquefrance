'use client';

import Link from 'next/link';
import { suivre } from '@/lib/mesure';
import { cn } from '@/lib/utils/cn';

type Props = {
  /** L'endroit du site, pour la mesure : `accueil-haut`, `entete`, `tarifs`… */
  source: string;
  texte?: string;
  /** Discret quand l'écran a déjà une autre action principale. */
  discret?: boolean;
  className?: string;
  onClick?: () => void;
};

/** Le lien vers le test gratuit, première marche de tout le parcours. */
export default function BoutonTest({ source, texte = 'Faire le test gratuit', discret = false, className, onClick }: Props) {
  return (
    <Link
      prefetch={false}
      href="/test-gratuit"
      className={cn(discret ? 'bouton-discret' : 'bouton-plein', className)}
      onClick={() => {
        suivre('cta_clic', { source, destination: 'test-gratuit' });
        onClick?.();
      }}
    >
      {texte}
    </Link>
  );
}
