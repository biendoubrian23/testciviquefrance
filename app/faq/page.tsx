import Link from 'next/link';
import BoutonTest from '@/components/landing/BoutonTest';
import QuestionsReponses, { schemaQuestions } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import StructuredData from '@/components/seo/StructuredData';
import { getBreadcrumbSchema } from '@/lib/seo/schemas';
import { RUBRIQUES_FAQ } from './questions';

const FIL = [
  { name: 'Accueil', url: 'https://www.testciviquefrance.fr' },
  { name: 'FAQ', url: 'https://www.testciviquefrance.fr/faq' },
];

export default function FAQPage() {
  return (
    <>
      <StructuredData donnees={schemaQuestions(RUBRIQUES_FAQ.flatMap((r) => r.questions))} />
      <StructuredData donnees={getBreadcrumbSchema(FIL)} />
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-14">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Questions fréquentes</h1>
        <p className="mt-3 text-gray-600">
          L&apos;examen civique, obligatoire depuis le 1er janvier 2026, et la préparation sur ce site.
        </p>

        {RUBRIQUES_FAQ.map((r) => (
          <section key={r.id} id={r.id} className="scroll-mt-24 pt-10">
            <h2 className="mb-4 text-xl font-bold text-gray-900 sm:text-2xl">{r.titre}</h2>
            <QuestionsReponses questions={r.questions} />
          </section>
        ))}

        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <BoutonTest source="faq" />
          <Link prefetch={false} href="/contact" className="bouton-discret">
            Nous écrire
          </Link>
        </div>
        <p className="mt-8 text-sm text-gray-600">
          Sources&nbsp;: décret n° 2025-647 du 15 juillet 2025, arrêté du 10 octobre 2025, service-public.gouv.fr.
        </p>
      </main>
      <Footer />
    </>
  );
}
