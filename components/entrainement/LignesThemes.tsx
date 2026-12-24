import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { CATEGORIES } from '@/lib/data/categories';
import type { EtatTheme } from '@/lib/progression';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';

/** Une ligne par thème : son nom, ses niveaux réussis. `etats` vaut `null` pendant le chargement. */
export default function LignesThemes({ etats }: { etats: Record<string, EtatTheme> | null }) {
  return (
    <ul className="carte divide-y divide-gray-200 overflow-hidden">
      {CATEGORIES.map((c) => {
        const reussis = etats?.[c.id]?.reussis;
        return (
          <li key={c.id}>
            <Link prefetch={false} href={`/dashboard/entrainement/${c.id}`} className="block px-4 py-3 transition-colors hover:bg-gray-50">
              <span className="flex items-center gap-2">
                <span className="min-w-0 flex-1 font-medium text-gray-900">{c.court}</span>
                <span className="text-sm text-gray-600">
                  {reussis === undefined ? '' : `${reussis} sur ${NIVEAUX_PAR_THEME}`}
                  <span className="sr-only"> niveaux réussis</span>
                </span>
                <ChevronRight className="-mr-1 h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
              </span>
              <span className="mt-2 block h-1 overflow-hidden rounded-sm bg-gray-200" aria-hidden="true">
                <span
                  className="block h-full bg-primary-600 transition-[width] duration-300"
                  style={{ width: `${((reussis ?? 0) / NIVEAUX_PAR_THEME) * 100}%` }}
                />
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
