import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BoutonTest from '@/components/landing/BoutonTest';
import { EXAMEN, GRATUIT } from '@/lib/offres';

export const metadata: Metadata = {
  title: { absolute: 'Cours de Préparation au Test Civique 2026 | Test Civique France' },
  description: "Révisez les 5 thèmes officiels du test civique 2026 : un article à lire par thème, des questions d'entraînement corrigées et des examens blancs.",
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/cours',
  },
};

const themes = [
  {
    title: 'Principes et valeurs de la République',
    description: 'La devise, les symboles, la laïcité, l\'égalité, la fraternité et les valeurs fondamentales de la République française.',
    questions: 11,
    article: { slug: 'valeurs-republique-francaise-liberte-egalite-fraternite', texte: 'Les valeurs de la République' },
  },
  {
    title: 'Institutions françaises et européennes',
    description: 'Le Président de la République, le Parlement, le Gouvernement, le Conseil constitutionnel, l\'Union européenne et ses institutions.',
    questions: 6,
    article: { slug: 'institutions-francaises-president-assemblee-senat', texte: 'Le président, l’Assemblée et le Sénat' },
  },
  {
    title: 'Droits et devoirs du citoyen',
    description: 'Les droits fondamentaux, les libertés publiques, les obligations civiques, le service national et la participation à la vie démocratique.',
    questions: 11,
    article: { slug: 'droits-devoirs-citoyens-france-guide', texte: 'Les droits et les devoirs' },
  },
  {
    title: 'Histoire, géographie et culture françaises',
    description: 'Les grandes périodes de l\'histoire de France, la géographie du territoire, le patrimoine culturel, artistique et scientifique.',
    questions: 8,
    article: { slug: 'geographie-france-regions-departements-villes', texte: 'La géographie de la France' },
  },
  {
    title: 'Vivre dans la société française',
    description: 'L\'organisation sociale, le système éducatif, le système de santé, les services publics et la vie quotidienne en France.',
    questions: 4,
    article: { slug: 'systeme-sante-france-etranger-securite-sociale', texte: 'Le système de santé' },
  },
];

const outils = [
  `Gratuit : le premier niveau des ${GRATUIT.themes} thèmes, corrigé`,
  'Gratuit : un mini examen de 10 questions',
  "Avec l'abonnement : tous les niveaux, 600 questions",
  `Avec l'abonnement : des examens blancs de ${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes`,
  "Avec l'abonnement : les fiches de révision",
];

const LIEN = 'text-primary-700 underline underline-offset-4';

export default function CoursPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-14">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Cours de Préparation au Test Civique</h1>
        <p className="mt-3 text-gray-600 sm:text-lg">
          Le test civique, c&apos;est <strong className="font-semibold text-gray-900">{EXAMEN.questions} questions</strong> sur 5 thèmes. Il
          faut <strong className="font-semibold text-gray-900">{EXAMEN.seuil} bonnes réponses (80&nbsp;%)</strong>. Lisez les cours, puis
          entraînez-vous.
        </p>
        <BoutonTest source="cours" className="mt-6 w-full sm:w-auto" />

        <h2 className="mt-12 text-xl font-bold text-gray-900 sm:text-2xl">Les 5 thèmes officiels du programme</h2>
        <ol className="mt-5 divide-y divide-gray-200 border-y border-gray-200">
          {themes.map((theme) => (
            <li key={theme.title} className="py-5">
              <h3 className="text-lg font-semibold text-gray-900">{theme.title}</h3>
              <p className="text-sm text-gray-500">{theme.questions} questions à l&apos;examen</p>
              <p className="mt-2 text-gray-600">{theme.description}</p>
              <Link prefetch={false} href={`/articles/${theme.article.slug}`} className={`mt-2 inline-block ${LIEN}`}>
                Lire&nbsp;: {theme.article.texte}
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-4">
          <Link prefetch={false} href="/articles" className={LIEN}>
            Tous les articles, en accès libre
          </Link>
        </p>

        <h2 className="mt-12 text-xl font-bold text-gray-900 sm:text-2xl">Pour vous entraîner</h2>
        <ul className="mt-5 divide-y divide-gray-200 border-y border-gray-200 text-gray-700">
          {outils.map((outil) => (
            <li key={outil} className="py-3">
              {outil}
            </li>
          ))}
        </ul>
        <Link prefetch={false} href="/signup" className="bouton-discret mt-5 w-full sm:w-auto">
          Créer mon compte gratuit
        </Link>

        <h2 className="mt-12 text-xl font-bold text-gray-900 sm:text-2xl">Informations officielles sur le test civique</h2>
        <p className="mt-3 text-gray-600">
          L&apos;examen est fixé par le décret n° 2025-647 du 15 juillet 2025 et l&apos;arrêté du 10 octobre 2025. Il est obligatoire pour une
          première carte de séjour pluriannuelle, une première carte de résident et la naturalisation.
        </p>
        <p className="mt-3 text-gray-600">
          Test Civique France est un site privé, sans lien avec l&apos;État. Pour vos démarches, consultez{' '}
          <a href="https://www.service-public.gouv.fr" target="_blank" rel="noopener noreferrer" className={LIEN}>
            service-public.gouv.fr
          </a>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}
