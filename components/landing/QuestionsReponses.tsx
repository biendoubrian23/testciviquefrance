import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { insecables } from '@/lib/article';

export type QuestionReponse = {
  question: string;
  reponse: string;
  /** Pour aller plus loin : un article du site. */
  lien?: { href: string; texte: string };
};

/** Des questions repliées. Le texte est dans la page dès le départ : les moteurs le lisent, sans JavaScript. */
export default function QuestionsReponses({ questions }: { questions: readonly QuestionReponse[] }) {
  return (
    <div className="divide-y divide-gray-200 border-y border-gray-200">
      {questions.map(({ question, reponse, lien }) => (
        <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <h3 className="font-semibold text-gray-900">{insecables(question)}</h3>
            <ChevronDown aria-hidden="true" className="h-5 w-5 flex-none text-gray-500 transition-transform group-open:rotate-180" />
          </summary>
          <div className="pb-5 pr-9 text-gray-600">
            <p>{insecables(reponse)}</p>
            {lien && (
              <Link prefetch={false} href={lien.href} className="mt-2 inline-block text-primary-700 underline underline-offset-4">
                {lien.texte}
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

/** Les mêmes questions pour les moteurs de recherche. */
export const schemaQuestions = (questions: readonly QuestionReponse[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map((q) => ({
    '@type': 'Question',
    name: q.question,
    acceptedAnswer: { '@type': 'Answer', text: q.reponse },
  })),
});
