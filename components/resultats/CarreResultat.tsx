import Link from 'next/link';
import { CARRE } from '@/components/entrainement/CarresThemes';
import type { Resultat } from '@/lib/resultats';
import { cn } from '@/lib/utils/cn';
import { styleResultat } from './couleurs';

const jour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });

/** Un résultat : son score en grand, dans la couleur de son thème. */
export default function CarreResultat({ resultat: r }: { resultat: Resultat }) {
  return (
    <Link prefetch={false} href={r.lien} style={styleResultat(r)} className={cn(CARRE, 'border-2 p-2 sm:p-4')}>
      <span className="font-bold leading-none">
        <span className="text-2xl sm:text-4xl">{r.score}</span>
        <span className="text-sm sm:text-lg">
          <span className="sr-only"> sur </span>
          <span aria-hidden="true">/</span>
          {r.total}
        </span>
      </span>
      <span className="sr-only">{r.reussi ? ', réussi. ' : ', à refaire. '}</span>
      <span className="mt-auto text-[0.8125rem] font-bold leading-4 sm:text-base sm:leading-5">{r.titre}</span>
      <span className="mt-0.5 text-[0.6875rem] font-medium leading-4 sm:mt-1 sm:text-sm">
        {r.niveau && <span className="block">Niveau {r.niveau}</span>}
        <span className="hidden sm:block">{jour.format(new Date(r.le))}</span>
      </span>
    </Link>
  );
}
