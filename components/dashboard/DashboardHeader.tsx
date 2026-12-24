import { Menu } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

/** L'en-tête du téléphone : le logo et le menu. Sur ordinateur, le menu de gauche suffit. */
export default function DashboardHeader({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-gray-200 bg-white pl-2 pr-1 lg:hidden">
      <Link prefetch={false} href="/dashboard" aria-label="Tableau de bord">
        <Image src="/logo.png" alt="Test Civique France" width={585} height={287} priority className="h-[3.25rem] w-auto" />
      </Link>
      <button type="button" onClick={onMenu} aria-label="Ouvrir le menu" className="p-3 text-gray-700">
        <Menu className="h-6 w-6" />
      </button>
    </header>
  );
}
