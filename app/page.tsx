import { Metadata } from 'next';
import Link from 'next/link';
import Enjeu from '@/components/landing/Enjeu';
import EnTroisEtapes from '@/components/landing/EnTroisEtapes';
import Formules from '@/components/landing/Formules';
import Hero from '@/components/landing/Hero';
import { QUESTIONS_ACCUEIL } from '@/components/landing/questions';
import QuestionsReponses, { schemaQuestions } from '@/components/landing/QuestionsReponses';
import RecentArticles from '@/components/landing/RecentArticles';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import StructuredData from '@/components/seo/StructuredData';
import { ESSAI } from '@/lib/offres';
import { getCourseSchema } from '@/lib/seo/schemas';

const SITE = 'https://www.testciviquefrance.fr';
const DESCRIPTION =
  "Test civique 2026 : faites le test gratuit de 10 questions, puis préparez l'examen civique avec 600 questions corrigées et 10 examens blancs. Naturalisation, carte de séjour pluriannuelle, carte de résident.";

export const metadata: Metadata = {
  title: 'Test Civique 2026 - Entraînement Gratuit Examen Civique Naturalisation | Test Civique France',
  description: DESCRIPTION,
  keywords: [
    'test civique',
    'test civique 2026',
    'examen civique',
    'test civique gratuit',
    'préparation test civique',
    'test civique naturalisation',
    'naturalisation française',
    'titre de séjour',
    'carte de séjour pluriannuelle',
    'QCM test civique',
    'entraînement test civique',
    'questions test civique',
    'valeurs république française',
    'institutions françaises',
    'droits et devoirs citoyen',
    'histoire de france',
    'loi immigration 2026',
    'conditions naturalisation',
    'comment réussir test civique',
    'où passer le test civique',
  ],
  alternates: {
    canonical: SITE,
  },
  openGraph: {
    title: 'Test Civique 2026 - Entraînement Gratuit Examen Civique Naturalisation',
    description: DESCRIPTION,
    url: SITE,
    type: 'website',
  },
};

const PAGES = [
  { nom: 'Test civique gratuit', description: '10 questions corrigées, sans inscription', chemin: '/test-gratuit' },
  { nom: 'Connexion', description: 'Accéder à votre compte et vos tests', chemin: '/login' },
  { nom: 'Inscription gratuite', description: "Créer un compte pour s'entraîner", chemin: '/signup' },
  { nom: 'Nos tarifs', description: 'Les formules Standard, Premium et Pack Examen', chemin: '/tarifs' },
  { nom: 'Guides et articles', description: "L'actualité de l'examen civique et de la naturalisation", chemin: '/articles' },
];

const PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE}/#webpage`,
  url: SITE,
  name: 'Test Civique France 2026 - Préparation Examen Naturalisation & Titre de Séjour',
  description: DESCRIPTION,
  isPartOf: { '@id': `${SITE}/#website` },
  about: {
    '@type': 'Thing',
    name: 'Examen civique français 2026',
    description:
      'Examen de 40 questions à choix multiples, obligatoire pour la naturalisation française, une première carte de séjour pluriannuelle ou une première carte de résident.',
  },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: PAGES.map((p, i) => ({
      '@type': 'SiteNavigationElement',
      position: i + 1,
      name: p.nom,
      description: p.description,
      url: `${SITE}${p.chemin}`,
    })),
  },
};

const COURS_SCHEMA = getCourseSchema({
  name: 'Préparation au Test Civique Français 2026',
  description:
    "Préparation à l'examen civique, réussi à partir de 32 bonnes réponses sur 40 : 6 thèmes, 600 questions corrigées et 10 examens blancs de 40 questions, sur le programme officiel.",
  url: `${SITE}/cours`,
  duration: 'P4W',
  level: 'Beginner',
});

export default function HomePage() {
  return (
    <>
      <StructuredData donnees={PAGE_SCHEMA} />
      <StructuredData donnees={COURS_SCHEMA} />
      <StructuredData donnees={schemaQuestions(QUESTIONS_ACCUEIL)} />
      <Header />
      <main>
        <Hero />
        <Enjeu />
        <EnTroisEtapes />
        <section className="fond-page border-y border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Essayez tout avec {ESSAI}</h2>
            <div className="mt-6">
              <Formules source="accueil" />
            </div>
            <Link prefetch={false} href="/tarifs" className="mt-6 inline-block text-primary-700 underline underline-offset-4">
              Comment marche le jour gratuit
            </Link>
          </div>
        </section>
        <RecentArticles />
        <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Questions fréquentes sur le test civique</h2>
          <QuestionsReponses questions={QUESTIONS_ACCUEIL} />
        </section>
      </main>
      <Footer />
    </>
  );
}
