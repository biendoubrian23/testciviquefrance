import { Lock } from 'lucide-react';
import { CARRE, enCouleur, IconeTheme } from '@/components/entrainement/CarresThemes';
import { trouverCategorie } from '@/lib/data/categories';
import { FICHES, THEMES_FICHES } from '@/lib/data/fiches';
import { CATEGORIE_DU_THEME, type ThemeExamen } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';

export const categorieDe = (theme: ThemeExamen) => trouverCategorie(CATEGORIE_DU_THEME[theme])!;

type Props = {
  ouverts: readonly ThemeExamen[];
  onChoisir: (theme: ThemeExamen) => void;
};

/** Un paquet de fiches par thème, dans la même couleur que dans « S'entraîner ». */
export default function CarresFiches({ ouverts, onChoisir }: Props) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
      {THEMES_FICHES.map((theme) => {
        const c = categorieDe(theme);
        const reserve = !ouverts.includes(theme);
        return (
          <li key={theme} className="last:max-sm:col-span-2">
            <button
              type="button"
              onClick={() => onChoisir(theme)}
              style={enCouleur(c)}
              className={cn(CARRE, 'relative w-full p-3 text-left min-[360px]:p-4 sm:p-5', theme === THEMES_FICHES[THEMES_FICHES.length - 1] && 'max-sm:aspect-[2/1]')}
            >
              <IconeTheme categorie={c} className="h-9 w-9 sm:h-11 sm:w-11" />
              {/* Un cadenas seulement s'il distingue : quand tout est réservé, la page le dit une fois. */}
              {reserve && ouverts.length > 0 && <Lock aria-hidden="true" className="absolute right-4 top-4 h-5 w-5 sm:right-5 sm:top-5" />}
              <span className="mt-auto text-[1.0625rem] font-bold leading-[1.25] sm:text-xl sm:leading-6">{c.court}</span>
              <span className="mt-1 text-sm font-medium">
                {FICHES[theme].length} fiches
                {reserve && <span className="sr-only">, réservées</span>}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
