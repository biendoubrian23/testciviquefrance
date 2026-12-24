'use client';

import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import BoutonTest from '@/components/landing/BoutonTest';
import { useAuth } from '@/contexts/AuthContext';

const LIENS = [
  { href: '/cours', texte: 'Cours' },
  { href: '/articles', texte: 'Articles' },
  { href: '/eligibilite-examen-civique', texte: 'Suis-je concerné\u00a0?' },
  { href: '/tarifs', texte: 'Tarifs' },
  { href: '/faq', texte: 'FAQ' },
];

export default function Header() {
  const { user } = useAuth();
  const surLeTest = usePathname() === '/test-gratuit';
  const [ouvert, setOuvert] = useState(false);
  const fermer = () => setOuvert(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav aria-label="Navigation principale" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[4.25rem] items-center justify-between gap-3 lg:h-20">
          <Link prefetch={false} href="/" className="-ml-1.5 flex-none">
            {/* Le fichier a 7 % de marge transparente : l'image dépasse un peu de la barre, pas le dessin. */}
            <Image src="/logo.png" alt="Test Civique France" width={585} height={287} preload className="-my-2 h-[4.5rem] w-auto lg:h-20" />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {LIENS.map((l) => (
              <Link prefetch={false} key={l.href} href={l.href} className="py-2 font-medium text-gray-700 hover:text-primary-700">
                {l.texte}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1 lg:gap-3">
            {user ? (
              <Link prefetch={false} href="/dashboard" className="bouton-discret">
                Mon espace
              </Link>
            ) : (
              <>
                <Link prefetch={false} href="/login" className="px-2 py-3 text-[0.9375rem] font-semibold text-gray-900 hover:text-primary-700">
                  Se connecter
                </Link>
                {!surLeTest && <BoutonTest source="entete" texte="Test gratuit" className="hidden sm:inline-flex" />}
              </>
            )}
            <button
              type="button"
              className="-mr-2.5 p-2.5 text-gray-700 lg:hidden"
              onClick={() => setOuvert(!ouvert)}
              aria-expanded={ouvert}
              aria-controls="menu-mobile"
              aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {ouvert ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {ouvert && (
          <div id="menu-mobile" className="border-t border-gray-200 pb-5 pt-2 lg:hidden">
            {LIENS.map((l) => (
              <Link
                prefetch={false}
                key={l.href}
                href={l.href}
                onClick={fermer}
                className="block border-b border-gray-200 py-3.5 font-medium text-gray-900 last-of-type:border-b-0"
              >
                {l.texte}
              </Link>
            ))}
            {!surLeTest && <BoutonTest source="menu" onClick={fermer} className="mt-3 w-full" />}
          </div>
        )}
      </nav>
    </header>
  );
}
