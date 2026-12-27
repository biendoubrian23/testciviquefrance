'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import BottomNav from '@/components/dashboard/BottomNav';
import { ConcentrationProvider } from '@/components/dashboard/Concentration';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import Sidebar from '@/components/dashboard/Sidebar';
import RetourPaiement from '@/components/offres/RetourPaiement';
import Clic from '@/components/ressources/Clic';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils/cn';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isLoading, user, authError, retryAuth } = useAuth();
  const router = useRouter();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [concentre, setConcentre] = useState(false);
  const fermerMenu = useCallback(() => setMenuOuvert(false), []);

  useEffect(() => {
    if (!isLoading && !user && !authError) router.push('/login');
  }, [isLoading, user, authError, router]);

  if (authError) {
    return (
      <main className="fond-page flex min-h-screen items-center justify-center p-4">
        <div className="carte w-full max-w-md p-6">
          <h1 className="text-xl font-bold text-gray-900">Connexion impossible</h1>
          <p className="mt-1 text-gray-600">{authError}</p>
          <button type="button" onClick={retryAuth} className="bouton-plein mt-5 w-full">
            Réessayer
          </button>
          <a href="/login" className="mt-3 block py-2 text-center text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
            Retour à la connexion
          </a>
        </div>
      </main>
    );
  }

  if (isLoading || !user) {
    return (
      <main className="fond-page flex min-h-screen items-center justify-center" role="status" aria-label="Chargement">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </main>
    );
  }

  return (
    <ConcentrationProvider regler={setConcentre}>
      <div className="fond-page min-h-screen lg:flex">
        <Sidebar ouverte={menuOuvert} onFermer={fermerMenu} />
        <div className="min-w-0 flex-1">
          {!concentre && <DashboardHeader onMenu={() => setMenuOuvert(true)} />}
          <main
            className={cn(
              'px-4 pt-5 sm:px-6 sm:pt-8 lg:pb-12',
              // La hauteur de la barre du bas, plus de l'air : rien n'est jamais caché derrière.
              !concentre && 'pb-[calc(6rem+env(safe-area-inset-bottom))]',
            )}
          >
            {children}
          </main>
        </div>
        {!concentre && <BottomNav />}
        <RetourPaiement />
        <Clic />
      </div>
    </ConcentrationProvider>
  );
}
