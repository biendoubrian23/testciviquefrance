import { SEUIL } from '@/lib/progression';
import type { Resultat } from '@/lib/resultats';
import { styleResultat } from './couleurs';

const COMBIEN = 12;

/** Ses derniers scores, du plus ancien au plus récent, face aux 80 % qu'il faut. */
export default function ScoresRecents({ resultats, className }: { resultats: Resultat[]; className?: string }) {
  const derniers = resultats.slice(0, COMBIEN).reverse();
  const jour = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long' });
  return (
    <section className={className}>
      <h2 className="text-sm font-medium text-gray-600">Vos derniers scores</h2>
      <div className="mt-4 flex gap-3">
        <div aria-hidden="true" className="relative h-40 w-10 flex-none text-sm font-semibold text-gray-900">
          <span className="absolute right-0 translate-y-1/2" style={{ bottom: `${SEUIL * 100}%` }}>
            {SEUIL * 100}&nbsp;%
          </span>
        </div>
        <div className="relative flex-1">
          <ul className="flex h-40 items-end gap-1.5 border-b border-gray-300 sm:gap-3">
            {derniers.map((r) => {
              const texte = `${r.titre}${r.niveau ? `, niveau ${r.niveau}` : ''} : ${r.score} sur ${r.total}, le ${jour.format(new Date(r.le))}`;
              return (
                <li key={r.id} title={texte} className="flex h-full flex-1 items-end justify-center">
                  <span className="sr-only">{texte}</span>
                  <span aria-hidden="true" className="block w-full max-w-10 rounded-t border-2 border-b-0" style={{ ...styleResultat(r), height: `${Math.max(4, (r.score / r.total) * 100)}%` }} />
                </li>
              );
            })}
            {Array.from({ length: COMBIEN - derniers.length }, (_, i) => (
              <li key={i} aria-hidden="true" className="flex h-full flex-1 items-end justify-center">
                <span className="block h-1 w-full max-w-10 bg-gray-200" />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-gray-900" style={{ bottom: `${SEUIL * 100}%` }} />
        </div>
      </div>
    </section>
  );
}
