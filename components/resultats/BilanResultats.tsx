import Link from 'next/link';
import { SEUIL } from '@/lib/progression';
import { aRefaire, type Resultat } from '@/lib/resultats';

/** Combien de réussis, la moyenne, et ce qu'il faut refaire en premier. */
export default function BilanResultats({ resultats, className }: { resultats: Resultat[]; className?: string }) {
  const reussis = resultats.filter((r) => r.reussi).length;
  const moyenne = Math.round((resultats.reduce((s, r) => s + r.score / r.total, 0) / resultats.length) * 100);
  const rate = aRefaire(resultats);
  return (
    <section className={className}>
      <dl className="flex divide-x divide-gray-200">
        <div className="flex-1 pr-4">
          <dt className="text-sm text-gray-600">Réussis</dt>
          <dd className="mt-2">
            <span className="text-4xl font-bold leading-none text-gray-900 lg:text-5xl">{reussis}</span>
            <span className="text-base text-gray-500"> sur {resultats.length}</span>
          </dd>
        </div>
        <div className="flex-1 pl-4 sm:pl-6">
          <dt className="text-sm text-gray-600">Moyenne</dt>
          <dd className="mt-2 whitespace-nowrap text-4xl font-bold leading-none text-gray-900 lg:text-5xl">{moyenne}&nbsp;%</dd>
        </div>
      </dl>
      <div className="mt-auto pt-5">
        {rate ? (
          <>
            <p className="text-gray-600">
              <strong className="font-semibold text-gray-900">{rate.titre}</strong>&nbsp;: vous avez {rate.score} sur {rate.total}, il faut&nbsp;
              {Math.ceil(rate.total * SEUIL)}.
            </p>
            <Link prefetch={false} href={rate.refaire} className="bouton-plein mt-3 w-full py-3">
              Refaire le niveau {rate.niveau}
            </Link>
          </>
        ) : (
          <>
            <p className="text-gray-600">Tout est réussi. Essayez le vrai format.</p>
            <Link prefetch={false} href="/dashboard/examens" className="bouton-plein mt-3 w-full py-3">
              Passer un examen blanc
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
