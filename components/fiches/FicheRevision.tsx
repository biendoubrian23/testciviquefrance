import { enCouleur, IconeTheme } from '@/components/entrainement/CarresThemes';
import type { Fiche } from '@/lib/data/fiches';
import type { ThemeExamen } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';
import { insecable } from '@/lib/utils/typo';
import { categorieDe } from './CarresFiches';

type Props = { fiche: Fiche; theme: ThemeExamen; visible: boolean; className?: string };

/** Une fiche : la question sur la couleur du thème, la réponse dessous. La hauteur ne bouge pas quand la réponse arrive. */
export default function FicheRevision({ fiche, theme, visible, className }: Props) {
  const c = categorieDe(theme);
  return (
    <div className={cn('flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white', className)}>
      <div className="flex min-h-[12rem] flex-1 flex-col p-5 sm:min-h-[15rem] sm:p-8" style={enCouleur(c)}>
        <p className="flex items-center gap-2 text-sm font-semibold">
          <IconeTheme categorie={c} className="h-6 w-6" />
          {c.court}
        </p>
        <p className="mt-auto pt-4 text-[1.375rem] font-bold leading-snug sm:text-3xl sm:leading-tight">{insecable(fiche.question)}</p>
      </div>
      <div aria-live="polite" className="flex min-h-[7.5rem] items-center px-5 py-4 sm:min-h-[8.5rem] sm:px-8">
        {visible ? (
          <p className="text-lg font-semibold leading-snug text-gray-900 sm:text-xl">{insecable(fiche.reponse)}</p>
        ) : (
          <p className="text-gray-500">Répondez dans votre tête.</p>
        )}
      </div>
    </div>
  );
}
