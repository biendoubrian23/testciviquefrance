'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CLE_ANNONCE } from './annonce';

/** Les écrans où l'on fait quelque chose : rien ne doit y détourner l'attention. */
const SANS_ANNONCE = ['/dashboard', '/onboarding', '/signup', '/login', '/test-gratuit', '/question', '/rappels', '/tarifs', '/mot-de-passe-oublie', '/reinitialiser-mot-de-passe'];

export default function AnnouncementBanner() {
  const chemin = usePathname();
  if (chemin === '/' || SANS_ANNONCE.some((p) => chemin === p || chemin.startsWith(`${p}/`))) return null;

  const fermer = () => {
    document.documentElement.dataset.annonce = 'fermee';
    try {
      localStorage.setItem(CLE_ANNONCE, 'true');
    } catch {
      // Stockage refusé : fermée pour cette visite seulement.
    }
  };

  return (
    <div className="border-b border-gray-200 bg-gray-50 text-sm text-gray-700 [[data-annonce=fermee]_&]:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between pl-4 pr-1 sm:pl-6 lg:pl-8 lg:pr-5">
        <p className="min-w-0 truncate">
          Où passer l&apos;examen&nbsp;?{' '}
          <Link prefetch={false} href="/articles/centres-agrees-examen-civique-2026" className="py-2.5 font-semibold text-gray-900 underline underline-offset-4">
            Les centres agréés
          </Link>
        </p>
        <button type="button" onClick={fermer} aria-label="Fermer l’annonce" className="flex-none px-3.5 py-3 text-gray-500 hover:text-gray-900">
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
