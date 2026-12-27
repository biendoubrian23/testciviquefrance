import BoutonTest from '@/components/landing/BoutonTest';
import QuestionsReponses, { schemaQuestions, type QuestionReponse } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CarresRessources from '@/components/ressources/CarresRessources';
import Sources from '@/components/ressources/Sources';
import StructuredData from '@/components/seo/StructuredData';
import { balises, schemaRessource } from '@/lib/contacts/page';
import { SOURCE_EXAMEN, SOURCES_LISTES } from '@/lib/contacts/sources';
import { GRATUIT } from '@/lib/offres';

const CHEMIN = '/ressources-gratuites';
const TITRE = 'Examen civique : 3 ressources gratuites pour se préparer';
const DESCRIPTION = 'Trois ressources gratuites pour préparer l’examen civique : le PDF des questions officielles avec réponses, un planning de révision et un défi de 7 jours.';
export const metadata = balises(CHEMIN, TITRE, DESCRIPTION);

const QUESTIONS: QuestionReponse[] = [
  { question: 'Est-ce vraiment gratuit ?', reponse: 'Oui, les trois. Pas de compte, pas de carte bancaire. Vous donnez seulement votre e-mail pour recevoir le PDF, le planning entier ou les questions du défi.' },
  { question: 'Laquelle choisir en premier ?', reponse: 'Le défi si vous avez deux minutes, pour voir à quoi ressemble une question. Le planning si vous avez une date. Le PDF pour apprendre les questions officielles.' },
  { question: 'Allez-vous m’écrire ensuite ?', reponse: 'Seulement si vous le choisissez. Sous chaque formulaire, il y a deux boutons : la ressource seule, ou la ressource avec le défi 7 jours, nos conseils et nos offres. Jamais plus d’un message automatique par jour, et un clic pour arrêter.' },
];

export default function PageRessources() {
  return (
    <>
      <StructuredData donnees={schemaRessource(CHEMIN, 'Ressources gratuites', DESCRIPTION, 'Collection')} />
      <StructuredData donnees={schemaQuestions(QUESTIONS)} />
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
          <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Préparer l’examen civique, gratuitement</h1>
          <p className="mb-7 mt-3 max-w-3xl text-gray-700 sm:text-lg">Trois ressources, sans compte. Chacune s’essaie tout de suite sur sa page.</p>
          <CarresRessources grand />
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-gray-300 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-gray-800">
              <b>Vous préférez un score tout de suite&nbsp;?</b> Le test de 10 questions est gratuit aussi. Un compte gratuit ouvre ensuite le premier niveau des {GRATUIT.themes} thèmes.
            </p>
            <BoutonTest source="ressources-gratuites" className="flex-none" />
          </div>
        </section>
        <section className="fond-page border-t border-gray-200">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-16">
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
