import type { QuestionPrete } from '@/lib/questions';
import { insecable } from '@/lib/utils/typo';

type Props = {
  /** Les questions à relire, avec la réponse donnée (`null` : pas répondu). */
  erreurs: { question: QuestionPrete; choix: number | null }[];
};

/** Les erreurs relues : la question, sa réponse, la bonne, pourquoi. */
export default function Corrections({ erreurs }: Props) {
  return (
    <ol className="divide-y divide-gray-200">
      {erreurs.map(({ question, choix }) => (
        <li key={question.id} className="py-4 first:pt-0 last:pb-0">
          <p className="font-semibold text-gray-900">{insecable(question.question)}</p>
          <p className="mt-1.5 text-sm text-red-700">
            Votre réponse : {choix === null ? 'aucune' : question.options[choix]}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-green-700">Bonne réponse : {question.options[question.bonne]}</p>
          <p className="mt-1.5 text-sm text-gray-600">{question.explication}</p>
        </li>
      ))}
    </ol>
  );
}
