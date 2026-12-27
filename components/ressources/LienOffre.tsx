'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { suivre } from '@/lib/mesure';

/** Le bouton de l'essai sur la page faite pour une personne : ses offres si elle a un compte, l'inscription sinon. */
export default function LienOffre({ compte, children }: { compte: boolean; children: ReactNode }) {
  return (
    <Link prefetch={false} href={compte ? '/dashboard/credits' : '/signup?c=pour-vous&m=email&e=essai'} onClick={() => suivre('offre_clic', { source: 'pour-vous', plan: 'premium' }, true)} className="bouton-plein w-full py-3.5 text-lg">
      {children}
    </Link>
  );
}
