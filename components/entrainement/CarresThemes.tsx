import { Castle, Flag, HeartHandshake, House, Landmark, Scale, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import {
  CATEGORIE_DROITS_DEVOIRS_ID,
  CATEGORIE_HISTOIRE_GEO_CULTURE_ID,
  CATEGORIE_INSTITUTIONS_ID,
  CATEGORIE_PRINCIPES_VALEURS_ID,
  CATEGORIE_SYMBOLES_ID,
  CATEGORIE_VIVRE_SOCIETE_ID,
  CATEGORIES,
  type Categorie,
} from '@/lib/data/categories';
import type { EtatTheme } from '@/lib/progression';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';
import { cn } from '@/lib/utils/cn';

const ICONES: Record<string, LucideIcon> = {
  [CATEGORIE_PRINCIPES_VALEURS_ID]: HeartHandshake,
  [CATEGORIE_VIVRE_SOCIETE_ID]: House,
  [CATEGORIE_HISTOIRE_GEO_CULTURE_ID]: Castle,
  [CATEGORIE_INSTITUTIONS_ID]: Landmark,
  [CATEGORIE_DROITS_DEVOIRS_ID]: Scale,
  [CATEGORIE_SYMBOLES_ID]: Flag,
};

export function IconeTheme({ categorie, className }: { categorie: Categorie; className: string }) {
  const Icone = ICONES[categorie.id];
  return <Icone className={cn('flex-none', className)} strokeWidth={1.75} aria-hidden="true" />;
}

/** Un trait par niveau, plein quand il est réussi. */
function TraitsNiveaux({ categorie, reussis, className }: { categorie: Categorie; reussis: number; className?: string }) {
  return (
    <span className={cn('flex gap-0.5', className)} aria-hidden="true">
      {Array.from({ length: NIVEAUX_PAR_THEME }, (_, i) => (
        <span key={i} className="h-1 flex-1 rounded-sm" style={{ backgroundColor: i < reussis ? categorie.encre : categorie.creux }} />
      ))}
    </span>
  );
}

export const enCouleur = (c: Categorie) => ({ backgroundColor: c.couleur, color: c.encre });
export const CARRE =
  'flex aspect-square flex-col rounded-xl transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900';

type Props = {
  /** `null` pendant le chargement. */
  etats: Record<string, EtatTheme> | null;
  /** Trois par ligne sur téléphone, les six côte à côte sur ordinateur : pour le tableau de bord. */
  serre?: boolean;
};

/** Un carré par thème, reconnaissable à sa couleur. */
export default function CarresThemes({ etats, serre = false }: Props) {
  return (
    <ul className={serre ? 'grid grid-cols-2 gap-2 min-[350px]:grid-cols-3 md:grid-cols-6 xl:gap-4' : 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4'}>
      {CATEGORIES.map((c) => {
        const reussis = etats?.[c.id]?.reussis;
        const compte = reussis === undefined ? '\u00a0' : `${reussis} sur ${NIVEAUX_PAR_THEME}`;
        return (
          <li key={c.id}>
            {serre ? (
              <Link prefetch={false} href={`/dashboard/entrainement/${c.id}`} style={enCouleur(c)} className={cn(CARRE, 'p-2.5 xl:p-4')}>
                <IconeTheme categorie={c} className="h-6 w-6 xl:h-9 xl:w-9" />
                <span className="mt-auto text-[0.8125rem] font-bold leading-4 xl:text-base xl:leading-5">{c.court}</span>
                <span className="sr-only">, {compte} niveaux réussis</span>
                <TraitsNiveaux categorie={c} reussis={reussis ?? 0} className="mt-2" />
              </Link>
            ) : (
              <Link prefetch={false} href={`/dashboard/entrainement/${c.id}`} style={enCouleur(c)} className={cn(CARRE, 'p-3 min-[360px]:p-4 sm:p-5')}>
                <IconeTheme categorie={c} className="h-7 w-7 min-[360px]:h-9 min-[360px]:w-9 sm:h-11 sm:w-11 xl:h-16 xl:w-16" />
                <span className="mt-auto text-[0.9375rem] font-bold leading-[1.25] min-[360px]:text-[1.0625rem] sm:text-xl sm:leading-6 xl:text-2xl">{c.court}</span>
                <span className="mt-1 text-sm font-medium">
                  {compte}
                  <span className="sr-only"> niveaux réussis</span>
                </span>
                <TraitsNiveaux categorie={c} reussis={reussis ?? 0} className="mt-2.5 sm:mt-3 sm:gap-1" />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Le haut d'un thème : la même couleur que son carré, pour savoir où on est. */
export function TeteTheme({ categorie, etat }: { categorie: Categorie; etat: EtatTheme | undefined }) {
  return (
    <div className="rounded-xl p-5" style={enCouleur(categorie)}>
      <div className="flex items-center gap-4">
        <IconeTheme categorie={categorie} className="h-10 w-10" />
        <div className="min-w-0">
          <h1 className="text-xl font-bold leading-tight sm:text-2xl">{categorie.court}</h1>
          <p className="mt-0.5 text-sm font-medium">
            {etat ? `${etat.reussis} niveau${etat.reussis > 1 ? 'x réussis' : ' réussi'} sur ${NIVEAUX_PAR_THEME}` : '\u00a0'}
          </p>
        </div>
      </div>
      <TraitsNiveaux categorie={categorie} reussis={etat?.reussis ?? 0} className="mt-4 gap-1" />
    </div>
  );
}
