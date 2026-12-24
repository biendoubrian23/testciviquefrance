import { ChevronDown } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ESSAI, EXAMEN, FORMULES } from '@/lib/offres';

export const metadata: Metadata = { title: 'Aide' };

const { premium, standard, examen } = FORMULES;

const QUESTIONS = [
  {
    q: 'Comment réussir un niveau\u00a0?',
    r: 'Un niveau, ce sont 10 questions sur un thème, sans chrono. Il faut 8 bonnes réponses. Vous pouvez le refaire autant de fois que vous voulez.',
  },
  {
    q: 'Comment se passe le vrai examen\u00a0?',
    r: `${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes, sur cinq thèmes. Il faut ${EXAMEN.seuil} bonnes réponses pour réussir.`,
  },
  {
    q: "Qu'est-ce qui est gratuit\u00a0?",
    r: 'Le niveau 1 des 6 thèmes, avec les explications, et un mini examen de 10 questions.',
  },
  {
    q: "Qu'est-ce que l'abonnement ajoute\u00a0?",
    r: `Tous les niveaux et des examens blancs. ${standard.nom} : ${standard.accroche}, ${standard.prix} ${standard.periode}. ${premium.nom} : ${premium.accroche}, ${premium.prix} ${premium.periode}. ${ESSAI} pour commencer.`,
  },
  {
    q: 'Comment arrêter mon abonnement\u00a0?',
    r: "Ouvrez « Mon abonnement » dans le menu, puis « Gérer mon abonnement ». Vous gardez l'accès jusqu'à la fin de la période déjà payée.",
  },
  {
    q: "J'ai utilisé tous mes examens blancs, que faire\u00a0?",
    r: `Ils reviennent chaque semaine avec votre abonnement. Pour ne pas attendre, le ${examen.nom} ajoute ${examen.accroche} : ${examen.prix}, ${examen.periode}, sans date limite.`,
  },
  {
    q: "J'ai payé et rien n'a changé",
    r: "Rechargez la page. Si rien ne change, écrivez-nous avec l'adresse e-mail utilisée pour payer.",
  },
];

export default function AidePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Aide</h1>

      <div className="carte mt-5 divide-y divide-gray-200 overflow-hidden">
        {QUESTIONS.map(({ q, r }) => (
          <details key={q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 font-medium text-gray-900 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
              <span className="flex-1">{q}</span>
              <ChevronDown className="h-5 w-5 flex-none text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="px-4 pb-4 text-gray-600">{r}</p>
          </details>
        ))}
      </div>

      <h2 className="mt-8 text-lg font-bold text-gray-900">Une autre question&nbsp;?</h2>
      <p className="mt-1 text-gray-600">Nous vous répondons par mail.</p>
      <Link prefetch={false} href="/contact" className="bouton-discret mt-4 w-full sm:w-auto">
        Nous écrire
      </Link>
      <Link prefetch={false} href="/faq" className="ml-0 mt-3 block py-2 text-center text-sm font-medium text-gray-600 underline-offset-4 hover:underline sm:ml-4 sm:mt-4 sm:inline-block">
        Toutes les questions
      </Link>
    </div>
  );
}
