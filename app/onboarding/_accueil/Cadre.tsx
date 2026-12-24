import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

/** Le contenu d'un écran de l'accueil : pleine page sur téléphone, un bloc sur ordinateur. */
export function Cadre({ children }: { children: ReactNode }) {
  return <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pt-5 sm:mb-16 sm:mt-6 sm:block sm:flex-none sm:carte sm:p-8">{children}</main>;
}

/** L'action de l'écran : toujours sous le pouce sur téléphone, même quand le contenu défile. */
export function BarreAction({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'sticky bottom-0 -mx-5 mt-auto border-t border-gray-200 bg-white px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3',
        'sm:static sm:mx-0 sm:mt-6 sm:border-0 sm:p-0',
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Attente() {
  return (
    <Cadre>
      <Loader2 className="mx-auto my-24 h-7 w-7 animate-spin text-gray-400" aria-label="Chargement" />
    </Cadre>
  );
}
