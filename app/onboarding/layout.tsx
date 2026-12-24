import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Bienvenue',
  robots: { index: false, follow: false },
};

/** Pas de menu : l'accueil se suit d'écran en écran, jusqu'au premier quiz. */
export default function AccueilLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-white sm:fond-page">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-14 max-w-5xl items-center px-5">
          <Image src="/logo.png" alt="Test Civique France" width={585} height={287} priority className="-ml-2 h-12 w-auto" />
        </div>
      </header>
      {children}
    </div>
  );
}
