import type { Metadata } from 'next';
import Link from 'next/link';
import QuestionsReponses, { schemaQuestions, type QuestionReponse } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import Clic from '@/components/ressources/Clic';
import StructuredData from '@/components/seo/StructuredData';
import { EXAMEN, GRATUIT } from '@/lib/offres';
import { questionsDuTestGratuit } from '@/lib/questions';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';
import TestGratuit from './TestGratuit';

const ADRESSE = 'https://www.testciviquefrance.fr/test-gratuit';
const TITRE = 'Test civique gratuit 2026 : 10 questions corrigées, sans inscription';
const DESCRIPTION =
  "Faites un test civique gratuit en ligne : 10 questions sur le programme de l'examen civique 2026, votre score tout de suite, sans créer de compte.";

export const metadata: Metadata = {
  title: { absolute: TITRE },
  description: DESCRIPTION,
  keywords: ['test civique gratuit', 'test civique en ligne', 'examen civique gratuit', 'QCM test civique', 'quiz examen civique 2026'],
  alternates: { canonical: ADRESSE },
  openGraph: { title: TITRE, description: DESCRIPTION, url: ADRESSE, type: 'website', siteName: 'Test Civique France', images: [IMAGE_PARTAGE] },
  twitter: { card: 'summary_large_image', title: TITRE, description: DESCRIPTION, images: [IMAGE_PARTAGE.url] },
};

const QUESTIONS: QuestionReponse[] = [
  {
    question: 'Ce test civique est-il vraiment gratuit ?',
    reponse: `Oui. Les 10 questions et le score sont gratuits, sans compte. Avec un compte gratuit, vous lisez vos corrections, vous faites le premier niveau des ${GRATUIT.themes} thèmes et un mini examen de 10 questions.`,
  },
  {
    question: "Ces questions sont-elles celles de l'examen ?",
    reponse:
      "Nous les avons écrites d'après la liste officielle 2026, publiée par le ministère de l'Intérieur. Le jour de l'examen, les vôtres peuvent être différentes. Les mises en situation, elles, ne sont pas publiées.",
    lien: { href: '/articles/examen-civique-2026-exemples-questions-corrigees', texte: 'Des exemples de questions corrigées' },
  },
  {
    question: 'Quel score faut-il pour réussir le vrai examen ?',
    reponse: `Il faut ${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}, en ${EXAMEN.minutes} minutes au plus. Sur 10 questions, c'est 8.`,
  },
  {
    question: "Ce test remplace-t-il l'examen civique ?",
    reponse:
      "Non. Pour votre dossier, seule compte l'attestation de réussite d'un centre agréé. Ce test sert à savoir où vous en êtes avant de payer un passage.",
    lien: { href: '/articles/test-civique-gratuit-en-ligne-2026-examen-blanc-entrainement-qcm', texte: 'S’entraîner gratuitement en ligne' },
  },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Quiz',
  '@id': `${ADRESSE}#quiz`,
  name: 'Test civique gratuit',
  description: DESCRIPTION,
  url: ADRESSE,
  inLanguage: 'fr-FR',
  isAccessibleForFree: true,
  educationalUse: 'Auto-évaluation',
  about: { '@type': 'Thing', name: 'Examen civique' },
  provider: { '@id': 'https://www.testciviquefrance.fr/#organization' },
};

export default async function PageTestGratuit() {
  const questions = await questionsDuTestGratuit();
  return (
    <>
      <Clic />
      <StructuredData donnees={SCHEMA} />
      <StructuredData donnees={schemaQuestions(QUESTIONS)} />
      <Header />
      <main>
        <div className="mx-auto max-w-2xl px-4 pb-10 pt-4 sm:px-6 lg:pt-10">
          <h1 className="mb-3 text-sm font-semibold text-gray-600">Test civique gratuit</h1>
          <TestGratuit questions={questions} />
        </div>
        <section className="fond-page border-t border-gray-200">
          <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
            <h2 className="text-2xl font-bold text-gray-900">Le vrai examen civique</h2>
            <p className="mt-3 text-gray-600">
              {EXAMEN.questions} questions à choix multiples, {EXAMEN.minutes} minutes, sur ordinateur ou tablette&nbsp;: 28 questions de
              connaissance et 12 mises en situation. Il est demandé pour une première carte de séjour pluriannuelle, une première carte de
              résident et la naturalisation.
            </p>
            <p className="mt-3">
              <Link prefetch={false} href="/eligibilite-examen-civique" className="text-primary-700 underline underline-offset-4">
                Vérifier si vous devez le passer
              </Link>
            </p>
            <h2 className="mb-5 mt-10 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
            <QuestionsReponses questions={QUESTIONS} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
