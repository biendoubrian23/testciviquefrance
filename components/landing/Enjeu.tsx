import Link from 'next/link';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';

const FAITS = [
  { chiffre: `${EXAMEN.seuil} sur ${EXAMEN.questions}`, texte: `Le minimum pour réussir, en ${EXAMEN.minutes} minutes.` },
  { chiffre: PRIX_PASSAGE, texte: 'À repayer à chaque nouveau passage. Le prix dépend du centre.' },
  {
    chiffre: 'Obligatoire',
    texte: 'Sans attestation de réussite, il manque une pièce à votre dossier : carte de séjour pluriannuelle, carte de résident ou naturalisation.',
  },
];

/** Ce que coûte un échec, en trois faits vérifiables. */
export default function Enjeu() {
  return (
    <section className="fond-page border-y border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Avec {EXAMEN.seuil - 1} bonnes réponses, l&apos;examen est raté
        </h2>
        <p className="mt-3 text-gray-600">
          Près d&apos;un candidat sur cinq échoue&nbsp;: 81&nbsp;% de réussite au 26 mai 2026, selon le ministère de l&apos;Intérieur.
        </p>
        <dl className="mt-6 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-10">
          {FAITS.map((f) => (
            <div key={f.chiffre} className="border-t border-gray-300 py-4 lg:py-5">
              <dt className="text-2xl font-bold text-gray-900">{f.chiffre}</dt>
              <dd className="mt-1 text-gray-600">{f.texte}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-gray-600 lg:mt-6">
          <Link prefetch={false} href="/eligibilite-examen-civique" className="font-semibold text-primary-700 underline underline-offset-4">
            Vérifier si vous devez passer l&apos;examen
          </Link>
          <span className="mt-3 block">
            Sources&nbsp;: service-public.gouv.fr et le ministère de l&apos;Intérieur, détaillées dans{' '}
            <Link
              prefetch={false}
              href="/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture"
              className="underline underline-offset-4 hover:text-gray-900"
            >
              notre article sur le prix de l&apos;examen
            </Link>
            .
          </span>
        </p>
      </div>
    </section>
  );
}
