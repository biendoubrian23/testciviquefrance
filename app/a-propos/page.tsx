import Link from 'next/link';
import BoutonTest from '@/components/landing/BoutonTest';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';

const CONTACT = 'notification@testciviquefrance.fr';
const LIEN = 'text-primary-700 underline underline-offset-4';
const TITRE = 'text-xl font-bold text-gray-900 sm:text-2xl';

export default function AProposPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-14">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Préparez votre examen civique français</h1>
        <p className="mt-3 text-gray-600 sm:text-lg">
          <strong className="font-semibold text-gray-900">Test Civique France</strong> est un site privé pour préparer l&apos;examen civique,
          demandé pour la naturalisation, une première carte de séjour pluriannuelle ou une première carte de résident.
        </p>
        <BoutonTest source="a-propos" className="mt-6 w-full sm:w-auto" />

        <div className="mt-12 space-y-10 text-gray-600">
          <section>
            <h2 className={TITRE}>Ce que vous trouvez ici</h2>
            <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
              {[
                'Un test gratuit de 10 questions, sans inscription',
                "600 questions d'entraînement sur 6 thèmes, avec une explication à chaque réponse",
                '10 examens blancs de 40 questions en 45 minutes, comme le vrai',
                'Des articles gratuits sur l’examen et les démarches',
              ].map((t) => (
                <li key={t} className="py-3">
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={TITRE}>Notre mission</h2>
            <p className="mt-3">
              Aider chacun à réussir l&apos;examen, avec des mots simples. Les valeurs, les institutions et l&apos;histoire de la France
              s&apos;apprennent, même quand le français n&apos;est pas votre langue.
            </p>
          </section>

          <section id="politique-editoriale" className="scroll-mt-24">
            <h2 className={TITRE}>Politique éditoriale</h2>
            <p className="mt-3">
              Nous suivons le programme fixé par l&apos;arrêté du 10 octobre 2025. Nos articles citent leurs sources&nbsp;:
              service-public.gouv.fr, Légifrance, le Journal officiel, le ministère de l&apos;Intérieur. La date de la dernière mise à jour est
              écrite sur chaque article.
            </p>
            <p className="mt-3">
              Nous ne sommes liés ni à l&apos;État, ni à un parti, ni à un syndicat. Vous voyez une erreur&nbsp;?{' '}
              <Link prefetch={false} href="/contact" className={LIEN}>
                Écrivez-nous
              </Link>
              .
            </p>
          </section>

          <section id="equipe" className="scroll-mt-24">
            <h2 className={TITRE}>Équipe éditoriale</h2>
            <h3 className="mt-3 font-semibold text-gray-900">Brian B</h3>
            <p>Fondateur de Test Civique France en 2024 et rédacteur en chef.</p>
            <Link prefetch={false} href="/auteurs/brian-biendou" className={`mt-2 inline-block ${LIEN}`}>
              Voir tous ses articles
            </Link>
          </section>

          <section id="financement" className="scroll-mt-24">
            <h2 className={TITRE}>Financement</h2>
            <p className="mt-3">
              Le site vit des abonnements et de la publicité. Il ne reçoit aucune subvention. Les annonceurs ne choisissent pas ce que nous
              écrivons.{' '}
              <Link prefetch={false} href="/tarifs" className={LIEN}>
                Voir les tarifs
              </Link>
            </p>
          </section>

          <section>
            <h2 className={TITRE}>Contact</h2>
            <p className="mt-3">
              Par e-mail à{' '}
              <a href={`mailto:${CONTACT}`} className={`break-words ${LIEN}`}>
                {CONTACT}
              </a>{' '}
              ou avec le{' '}
              <Link prefetch={false} href="/contact" className={LIEN}>
                formulaire de contact
              </Link>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
