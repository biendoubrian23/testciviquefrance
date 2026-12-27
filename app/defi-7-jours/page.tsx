import QuestionsReponses, { schemaQuestions, type QuestionReponse } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CarresRessources from '@/components/ressources/CarresRessources';
import DefiPublic from '@/components/ressources/DefiPublic';
import Sources from '@/components/ressources/Sources';
import StructuredData from '@/components/seo/StructuredData';
import { QUESTION_PUBLIQUE } from '@/lib/contacts/defi';
import { balises, schemaRessource } from '@/lib/contacts/page';
import { SOURCE_EXAMEN } from '@/lib/contacts/sources';
import { EXAMEN } from '@/lib/offres';
import { banqueDuDefi } from '@/lib/questions';

const CHEMIN = '/defi-7-jours';
const TITRE = 'Défi 7 jours : une question d’examen civique par jour, corrigée';
const DESCRIPTION = 'Une question d’examen civique par jour pendant 7 jours, corrigée tout de suite. La première est sur la page, sans compte. Gratuit.';
export const metadata = balises(CHEMIN, TITRE, DESCRIPTION);

const QUESTIONS: QuestionReponse[] = [
  { question: 'Comment marche le défi ?', reponse: 'Vous répondez à la première question ici. Ensuite, une question arrive par e-mail chaque jour. Vous touchez votre réponse dans l’e-mail, et la correction s’affiche. Sept jours, puis un bilan.' },
  { question: 'Est-ce que les questions s’adaptent ?', reponse: 'Oui. Si vous vous trompez, le même sujet revient deux jours plus tard, avec une autre question. Si vous avez juste, vous passez à un autre sujet.' },
  {
    question: 'Ces questions sont-elles celles de l’examen ?',
    reponse: `Non. Nous les avons écrites d'après le programme officiel. Le jour J, il y a ${EXAMEN.questions} questions : 28 viennent de la liste publiée par le ministère, 12 sont des mises en situation qui ne sont pas publiées.`,
    lien: { href: '/examen-civique-pdf', texte: 'Le PDF des questions officielles' },
  },
  { question: 'Que se passe-t-il après les 7 jours ?', reponse: 'Vous recevez votre bilan, puis des conseils et des messages sur nos formules, selon votre date d’examen. Un clic suffit pour tout arrêter. Vous pouvez aussi demander seulement les 7 questions : elles se font alors à votre rythme, sans autre e-mail.' },
];

export default async function PageDefi() {
  const question = (await banqueDuDefi()).get(QUESTION_PUBLIQUE)!;
  return (
    <>
      <StructuredData donnees={schemaRessource(CHEMIN, 'Le défi 7 jours de l’examen civique', DESCRIPTION, 'Quiz', { timeRequired: 'P7D' })} />
      <StructuredData donnees={schemaQuestions(QUESTIONS)} />
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
          <h1 className="max-w-3xl text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Le défi 7 jours de l’examen civique</h1>
          <p className="mb-7 mt-3 max-w-3xl text-gray-700 sm:text-lg">Une question par jour, corrigée tout de suite. Vous vous trompez&nbsp;? Le même sujet revient deux jours plus tard. Voici la première.</p>
          <DefiPublic question={question} />
        </section>
        <section className="fond-page border-y border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Pour aller plus loin</h2>
            <CarresRessources sauf="defi" />
            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <div>
                <h2 className="mb-5 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
                <QuestionsReponses questions={QUESTIONS} />
              </div>
              <Sources sources={[SOURCE_EXAMEN]} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
