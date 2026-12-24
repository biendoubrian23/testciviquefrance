import { X } from 'lucide-react';
import Link from 'next/link';

/** Le haut d'une épreuve : la croix est la seule sortie, l'en-tête et la barre du bas s'effacent sur téléphone. */
export default function TitreEpreuve({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1 flex items-center justify-between">
      <h1 className="text-sm font-semibold text-gray-900">{children}</h1>
      <Link prefetch={false} href="/dashboard/examens" aria-label="Quitter l’examen" className="-mr-3 p-3 text-gray-500 hover:text-gray-900">
        <X className="h-5 w-5" />
      </Link>
    </div>
  );
}
