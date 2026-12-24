'use client';

import { BookOpen, CreditCard, FileText, Home } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAcces } from '@/hooks/useAcces';
import { cn } from '@/lib/utils/cn';

/** La barre du bas du téléphone. */
export default function BottomNav() {
  const pathname = usePathname();
  const { pret, abonne } = useAcces();
  const entrees = [
    { href: '/dashboard', nom: 'Accueil', icone: Home },
    { href: '/dashboard/entrainement', nom: "S'entraîner", icone: BookOpen },
    { href: '/dashboard/examens', nom: 'Examens', icone: FileText },
    { href: '/dashboard/credits', nom: !pret ? 'Offres' : abonne ? 'Abonnement' : 'Essai gratuit', icone: CreditCard },
  ];

  return (
    <nav aria-label="Navigation principale" className="bottom-nav-fixed border-t border-gray-200 bg-white lg:hidden">
      <ul className="flex h-16">
        {entrees.map(({ href, nom, icone: Icone }) => {
          const actif = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                prefetch={false}
                href={href}
                aria-current={actif ? 'page' : undefined}
                className={cn(
                  'flex h-full flex-col items-center justify-center gap-1 text-xs',
                  actif ? 'font-semibold text-primary-700' : 'font-medium text-gray-600',
                )}
              >
                <Icone className="h-5 w-5" aria-hidden="true" />
                {nom}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
