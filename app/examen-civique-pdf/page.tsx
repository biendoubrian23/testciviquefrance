import Link from 'next/link';
import QuestionsReponses, { schemaQuestions, type QuestionReponse } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CarresRessources from '@/components/ressources/CarresRessources';
import ChoisirPdf from '@/components/ressources/ChoisirPdf';
import Sources from '@/components/ressources/Sources';
import StructuredData from '@/components/seo/StructuredData';
import { balises, schemaRessource } from '@/lib/contacts/page';
import { POIDS } from '@/lib/contacts/planning';
import { comptePdf } from '@/lib/contacts/ressources';
import { SOURCE_EXAMEN, SOURCES_LISTES } from '@/lib/contacts/sources';
import { trouverCategorie } from '@/lib/data/categories';
import { EXAMEN } from '@/lib/offres';
import { CATEGORIE_DU_THEME } from '@/lib/questions';
import { LISTES, OFFICIELLES, THEMES_OFFICIELS } from '@/lib/questions/officielles';
import { insecable } from '@/lib/utils/typo';

const CHEMIN = '/examen-civique-pdf';
const NOMBRES = { CSP: comptePdf('CSP'), CR: comptePdf('CR'), NAT: comptePdf('NAT') };
const TITRE = 'Examen civique PDF : questions officielles avec réponses (gratuit)';
const DESCRIPTION = `Le PDF gratuit des questions de l'examen civique avec les réponses : ${NOMBRES.CSP} pour la carte pluriannuelle, ${NOMBRES.CR} pour la carte de résident, ${NOMBRES.NAT} pour la naturalisation.`;
export const metadata = balises(CHEMIN, TITRE, DESCRIPTION);

/** Deux questions par thème, dans leur texte officiel. */
const EXTRAIT = [35, 31, 123, 119, 218, 234, 298, 308, 464, 450].map((n) => OFFICIELLES.find((q) => q.n === n)!);

const QUESTIONS: QuestionReponse[] = [
  {
    question: 'Le ministère publie-t-il les réponses ?',
    reponse: 'Non. Il publie seulement les questions de connaissance. Les réponses du PDF sont écrites par nous, d’après les fiches de révision du ministère et les textes officiels, puis relues le 27 décembre 2026. Chaque réponse a sa source.',
  },
  {
    question: 'Les questions du jour J sont-elles exactement celles-ci ?',
    reponse: `Pas toutes. L'examen a ${EXAMEN.questions} questions : 28 de connaissance, prises dans la liste officielle, et 12 mises en situation, qui ne sont pas publiées. Le jour J, vous choisissez entre quatre réponses, et leurs mots peuvent être différents des nôtres.`,
    lien: { href: '/articles/examen-civique-2026-exemples-questions-corrigees', texte: 'Des exemples de questions corrigées' },
  },
  {
    question: 'Quelle liste choisir ?',
    reponse: 'Celle de votre démarche : première carte de séjour pluriannuelle, première carte de résident, ou naturalisation par décret. Les trois listes sont différentes.',
    lien: { href: '/eligibilite-examen-civique', texte: 'Vérifier si je suis concerné' },
  },
  {
    question: 'Combien de bonnes réponses faut-il ?',
    reponse: `${EXAMEN.seuil} sur ${EXAMEN.questions}, en ${EXAMEN.minutes} minutes au plus. C'est le même seuil pour les trois démarches.`,
  },
  {
    question: 'Pourquoi demander mon e-mail ?',
    reponse: 'Pour vous envoyer le lien du PDF, que vous gardez. Vous choisissez : le PDF seul, ou le PDF avec le défi 7 jours et nos conseils. Vous arrêtez ou effacez votre adresse en un clic.',
    lien: { href: '/politique-confidentialite', texte: 'Ce que nous gardons' },
  },
];

export default function PageExamenCiviquePdf() {
  return (
    <>
      <StructuredData donnees={schemaRessource(CHEMIN, 'Les questions officielles de l’examen civique avec réponses, en PDF', DESCRIPTION, 'Fiche de révision', { encodingFormat: 'application/pdf' })} />
      <StructuredData donnees={schemaQuestions(QUESTIONS)} />
      <Header />
      <main>
        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-6 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:pb-16 lg:pt-12">
          <div>
            <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Examen civique&nbsp;: le PDF des questions officielles, avec les réponses</h1>
            <p className="mt-3 text-gray-700 sm:text-lg">
              Le ministère de l’Intérieur publie les questions, pas les réponses. Nous les avons écrites, une par une, avec leur source. Gratuit, à imprimer, avec un carré à cocher.
            </p>
            <div className="mt-6">
              <ChoisirPdf nombres={NOMBRES} />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">Essayez&nbsp;: 10 questions de la liste</h2>
            <p className="mt-1 text-gray-600">Répondez à voix haute, puis touchez la question.</p>
            <ol className="mt-4 space-y-2">
              {EXTRAIT.map((q) => {
                const c = trouverCategorie(CATEGORIE_DU_THEME[q.theme])!;
                return (
                  <li key={q.n}>
                    <details className="group overflow-hidden rounded-lg border border-gray-300 bg-white">
                      <summary className="flex cursor-pointer list-none items-stretch gap-3 [&::-webkit-details-marker]:hidden">
                        <span aria-hidden="true" className="w-2 flex-none" style={{ backgroundColor: c.couleur }} />
                        <span className="min-w-0 flex-1 py-3 pr-3 font-semibold leading-snug text-gray-900">{insecable(q.q)}</span>
                      </summary>
                      <p className="border-t border-gray-200 bg-gray-50 px-5 py-3 text-gray-800">{insecable(q.r!)}</p>
                    </details>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="fond-page border-y border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Ce que le PDF contient</h2>
            <p className="mt-2 text-gray-600">Les cinq thèmes de l’examen, et combien de questions chacun pèse le jour J, sur {EXAMEN.questions}.</p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {THEMES_OFFICIELS.map((t) => {
                const c = trouverCategorie(CATEGORIE_DU_THEME[t])!;
                return (
                  <li key={t} className="flex min-h-[9.5rem] flex-col rounded-xl p-4 max-sm:last:col-span-2" style={{ backgroundColor: c.couleur, color: c.encre }}>
                    <span className="text-4xl font-bold">{POIDS[t]}</span>
                    <span className="mt-auto pt-4 text-lg font-bold leading-tight">{c.court}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8">
              <table className="w-full border-collapse text-left text-sm sm:text-base">
                <caption className="sr-only">Nombre de questions officielles par démarche</caption>
                <thead>
                  <tr className="border-b-2 border-gray-900">
                    <th scope="col" className="py-3 pr-4">Votre démarche</th>
                    <th scope="col" className="py-3 pr-4">Publiées</th>
                    <th scope="col" className="py-3 pr-4">Avec réponse</th>
                    <th scope="col" className="py-3">Liste</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-300">
                  {(['CSP', 'CR', 'NAT'] as const).map((l) => (
                    <tr key={l}>
                      <th scope="row" className="py-3 pr-4 font-semibold text-gray-900">{LISTES[l].court}</th>
                      <td className="py-3 pr-4">{LISTES[l].publiees}</td>
                      <td className="py-3 pr-4">{NOMBRES[l]}</td>
                      <td className="py-3 text-gray-700">{l === 'NAT' ? 'datée du 12/12/2025' : 'relevée le 27/12/2026'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-gray-700">
              L’écart&nbsp;: une question est parfois publiée deux fois, et quatre questions ont plusieurs réponses possibles sans les choix. Nous ne devinons pas, elles sont listées à la fin du PDF.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-bold text-gray-900">12 questions sur 40 ne sont dans aucun PDF</h2>
          <p className="mt-2 max-w-3xl text-gray-700">
            Ce sont les mises en situation&nbsp;: un cas de tous les jours, et vous dites ce que la loi permet. Le ministère ne les publie pas. Elles se travaillent sur des exemples, comme la première question du{' '}
            <Link prefetch={false} href="/defi-7-jours" className="text-primary-700 underline underline-offset-4">
              défi 7 jours
            </Link>
            .
          </p>
          <div className="mt-6">
            <CarresRessources sauf="pdf" />
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
              <QuestionsReponses questions={QUESTIONS} />
            </div>
            <Sources sources={[...SOURCES_LISTES, SOURCE_EXAMEN]} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
