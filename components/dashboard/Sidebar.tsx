'use client';

import { BookOpen, CreditCard, FileText, HelpCircle, History, Home, Layers, Settings, X, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { cn } from '@/lib/utils/cn';

type Entree = { nom: string; href: string; icone: LucideIcon };

const REVISER: Entree[] = [
  { nom: 'Tableau de bord', href: '/dashboard', icone: Home },
  { nom: "S'entraîner", href: '/dashboard/entrainement', icone: BookOpen },
  { nom: 'Examens blancs', href: '/dashboard/examens', icone: FileText },
  { nom: 'Fiches de révision', href: '/dashboard/flashcards', icone: Layers },
  { nom: 'Mes résultats', href: '/dashboard/resultats', icone: History },
];

/** Le menu : toujours là sur ordinateur, tiroir sur téléphone. */
export default function Sidebar({ ouverte, onFermer }: { ouverte: boolean; onFermer: () => void }) {
  const pathname = usePathname();
  const { profile, user, signOut } = useAuth();
  const { pret, abonne } = useAcces();
  const compte: Entree[] = [
    { nom: !pret ? 'Offres' : abonne ? 'Mon abonnement' : 'Essai gratuit', href: '/dashboard/credits', icone: CreditCard },
    { nom: 'Aide', href: '/dashboard/aide', icone: HelpCircle },
    { nom: 'Paramètres', href: '/dashboard/parametres', icone: Settings },
  ];
  const nom = [profile?.prenom, profile?.nom].filter(Boolean).join(' ');

  // Tiroir ouvert : la page derrière ne défile plus, Échap le ferme.
  useEffect(() => {
    if (!ouverte) return;
    const defilement = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const touche = (e: KeyboardEvent) => e.key === 'Escape' && onFermer();
    const ecran = () => window.innerWidth >= 1024 && onFermer();
    document.addEventListener('keydown', touche);
    window.addEventListener('resize', ecran);
    return () => {
      document.body.style.overflow = defilement;
      document.removeEventListener('keydown', touche);
      window.removeEventListener('resize', ecran);
    };
  }, [ouverte, onFermer]);

  const liste = (entrees: Entree[]) => (
    <ul className="space-y-1">
      {entrees.map(({ nom: titre, href, icone: Icone }) => {
        const actif = href === '/dashboard' ? pathname === href : pathname.startsWith(href);
        return (
          <li key={href}>
            <Link
              prefetch={false}
              href={href}
              onClick={onFermer}
              aria-current={actif ? 'page' : undefined}
              className={cn(
                'flex min-h-11 items-center gap-3 rounded-lg px-3 font-medium transition-colors',
                actif ? 'nav-active' : 'text-gray-700 hover:bg-gray-100',
              )}
            >
              <Icone className="h-5 w-5 flex-none" aria-hidden="true" />
              {titre}
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      {ouverte && <div className="fixed inset-0 z-[10000] bg-gray-900/60 lg:hidden" onClick={onFermer} aria-hidden="true" />}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-[10001] flex h-[100dvh] w-72 flex-col border-r border-gray-200 bg-white transition-[transform,visibility] duration-200',
          'lg:visible lg:sticky lg:top-0 lg:z-20 lg:h-screen lg:w-64 lg:flex-none lg:translate-x-0',
          ouverte ? 'visible translate-x-0' : 'invisible -translate-x-full',
        )}
      >
        <div className="flex items-center justify-between pl-3 pr-1 pt-2">
          <Link prefetch={false} href="/" onClick={onFermer} aria-label="Page d'accueil du site">
            <Image src="/logo.png" alt="Test Civique France" width={585} height={287} className="h-[4.5rem] w-auto" />
          </Link>
          <button type="button" onClick={onFermer} aria-label="Fermer le menu" className="p-3 text-gray-700 lg:hidden">
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Menu" className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {liste(REVISER)}
          <div className="my-4 border-t border-gray-200" />
          {liste(compte)}
        </nav>

        <div className="border-t border-gray-200 px-6 py-3">
          {nom && <p className="truncate text-sm font-medium text-gray-900">{nom}</p>}
          <p className="truncate text-sm text-gray-600">{user?.email}</p>
          <button type="button" onClick={signOut} className="-ml-1 mt-1 px-1 py-2 text-sm font-medium text-gray-600 underline-offset-4 hover:text-gray-900 hover:underline">
            Se déconnecter
          </button>
        </div>
      </aside>
    </>
  );
}
