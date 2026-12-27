import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import CadreAuth from '@/components/auth/CadreAuth';
import { cn } from '@/lib/utils/cn';

/** Une page ouverte depuis un e-mail : le logo, ce que la personne est venue faire, et rien d'autre. */
export default function PagePrivee({ children, large = false }: { children: ReactNode; large?: boolean }) {
  return (
    <div className="min-h-dvh bg-white sm:fond-page print:bg-white">
      <main className={cn('mx-auto w-full px-5 pb-10 pt-5 sm:my-8 sm:carte sm:p-8 print:my-0 print:max-w-none print:border-0 print:p-0', large ? 'max-w-5xl' : 'max-w-2xl')}>
        <Link prefetch={false} href="/" className="inline-block print:hidden">
          <Image src="/logo.png" alt="Test Civique France, accueil" width={585} height={287} priority className="-ml-2 h-12 w-auto" />
        </Link>
        {children}
      </main>
    </div>
  );
}

/** Une fiche effacée, ou un lien mal copié. */
export function LienPerdu() {
  return (
    <CadreAuth titre="Ce lien ne marche plus" texte="L’adresse a été effacée, ou le lien est incomplet. Les ressources restent gratuites.">
      <Link prefetch={false} href="/ressources-gratuites" className="bouton-plein w-full py-3.5 text-base">
        Voir les ressources gratuites
      </Link>
    </CadreAuth>
  );
}
