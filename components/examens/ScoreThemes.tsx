import type { ScoreTheme } from '@/lib/examens';
import { NOM_THEME } from '@/lib/questions';

/** Le score par thème, du plus faible au plus fort. */
export default function ScoreThemes({ scores }: { scores: ScoreTheme[] }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-gray-900">Score par thème</h2>
      <ul className="carte mt-3 divide-y divide-gray-200 px-4 sm:px-5">
        {scores.map(({ theme, justes, total }) => (
          <li key={theme} className="flex items-center gap-4 py-3">
            <span className="min-w-0 flex-1 text-gray-900">{NOM_THEME[theme]}</span>
            <span aria-hidden="true" className="h-1.5 w-20 flex-none overflow-hidden rounded-sm bg-gray-200 sm:w-40">
              <span className="block h-full bg-gray-700" style={{ width: `${(justes / total) * 100}%` }} />
            </span>
            <span className="w-[4.5rem] flex-none whitespace-nowrap text-right text-sm font-semibold tabular-nums text-gray-900">
              {justes} sur {total}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
