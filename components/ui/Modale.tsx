'use client';

import { X } from 'lucide-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '@/lib/utils/cn';

type Props = {
  ouverte: boolean;
  onFermer: () => void;
  titre: string;
  texte?: string;
  children?: ReactNode;
  /** Les boutons : toujours visibles en bas, même quand le contenu défile. */
  pied?: ReactNode;
  large?: boolean;
};

/**
 * La fenêtre du site : feuille qui monte du bas sur téléphone, boîte centrée
 * sur ordinateur. Fond plein. Elle passe au-dessus de la barre du bas
 * (z-index 9999), qui cachait le bouton d'achat des anciennes fenêtres.
 */
export default function Modale({ ouverte, onFermer, titre, texte, children, pied, large = false }: Props) {
  const id = useId();
  const boite = useRef<HTMLDivElement>(null);
  const fermer = useRef(onFermer);
  useEffect(() => {
    fermer.current = onFermer;
  }, [onFermer]);

  useEffect(() => {
    if (!ouverte) return;
    const avant = document.activeElement as HTMLElement | null;
    const defilement = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    boite.current?.focus();
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fermer.current();
      if (e.key !== 'Tab' || !boite.current) return;
      const cibles = boite.current.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], input:not(:disabled), select, textarea');
      if (!cibles.length) return;
      const premier = cibles[0];
      const dernier = cibles[cibles.length - 1];
      if (e.shiftKey && (document.activeElement === premier || document.activeElement === boite.current)) {
        e.preventDefault();
        dernier.focus();
      } else if (!e.shiftKey && document.activeElement === dernier) {
        e.preventDefault();
        premier.focus();
      }
    };
    document.addEventListener('keydown', touche);
    return () => {
      document.removeEventListener('keydown', touche);
      document.body.style.overflow = defilement;
      avant?.focus?.();
    };
  }, [ouverte]);

  if (!ouverte || typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center sm:p-4">
      <div className="absolute inset-0 bg-gray-900/60" onClick={onFermer} aria-hidden="true" />
      <div
        ref={boite}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        tabIndex={-1}
        className={cn(
          'relative flex w-full max-h-[92dvh] flex-col overflow-hidden bg-white outline-none animate-slide-up',
          'rounded-t-2xl sm:rounded-xl border border-gray-200',
          large ? 'sm:max-w-2xl' : 'sm:max-w-md',
        )}
      >
        <div className="flex items-start gap-3 px-5 pt-5 pb-3">
          <div className="min-w-0 flex-1">
            <h2 id={id} className="text-xl font-bold text-gray-900">
              {titre}
            </h2>
            {texte && <p className="mt-1 text-gray-600">{texte}</p>}
          </div>
          <button type="button" onClick={onFermer} aria-label="Fermer" className="-mr-2 -mt-1 p-2 text-gray-500 hover:text-gray-900">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children && <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-5">{children}</div>}
        {pied && (
          <div className="border-t border-gray-200 px-5 pt-4" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
            {pied}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
