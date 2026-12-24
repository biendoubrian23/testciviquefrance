import type { Fiche } from '@/lib/data/fiches';
import { cn } from '@/lib/utils/cn';
import { insecable } from '@/lib/utils/typo';

/** Une fiche : la question, puis la réponse dessous. La hauteur ne bouge pas quand la réponse arrive. */
export default function FicheRevision({ fiche, visible, className }: { fiche: Fiche; visible: boolean; className?: string }) {
  return (
    <div className={cn('carte min-h-[12rem] p-5 sm:min-h-[16rem] sm:p-6', className)}>
      <p className="text-xl font-bold leading-snug text-gray-900">{insecable(fiche.question)}</p>
      <div aria-live="polite">
        {visible && <p className="mt-5 border-t border-gray-200 pt-5 text-lg leading-relaxed text-gray-900">{insecable(fiche.reponse)}</p>}
      </div>
    </div>
  );
}
