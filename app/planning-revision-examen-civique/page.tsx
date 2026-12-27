import QuestionsReponses, { schemaQuestions, type QuestionReponse } from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CarresRessources from '@/components/ressources/CarresRessources';
import Clic from '@/components/ressources/Clic';
import Planning from '@/components/ressources/Planning';
import Sources from '@/components/ressources/Sources';
import StructuredData from '@/components/seo/StructuredData';
import { balises, schemaRessource } from '@/lib/contacts/page';
import { planning, type DonneesPlanning } from '@/lib/contacts/planning';
import { comptePdf } from '@/lib/contacts/ressources';
import { SOURCE_EXAMEN, SOURCES_LISTES } from '@/lib/contacts/sources';
import { EXAMEN } from '@/lib/offres';
import { aParis } from '@/lib/rappels/decision';

const CHEMIN = '/planning-revision-examen-civique';
const TITRE = 'Planning de révision de l’examen civique : jour par jour, gratuit';
const DESCRIPTION = 'Votre démarche, votre date et vos minutes par jour : le planning de révision de l’examen civique s’affiche tout de suite. Gratuit, à imprimer ou dans votre agenda.';
export const metadata = balises(CHEMIN, TITRE, DESCRIPTION);
/** Le premier jour affiché est aujourd'hui. */
export const dynamic = 'force-dynamic';

const jours = (d: Omit<DonneesPlanning, 'debut' | 'examen'>) => planning({ ...d, debut: '2026-12-27', examen: null }).jours.length;
const QUESTIONS: QuestionReponse[] = [
  {
    question: 'Combien de temps faut-il pour préparer l’examen civique ?',
    reponse: `Pour voir une fois toutes les questions officielles, puis les refaire pendant une semaine : environ ${Math.round(jours({ demarche: 'CSP', minutes: 20 }) / 7)} semaines à 20 minutes par jour pour la carte de séjour pluriannuelle (${comptePdf('CSP')} questions), et environ ${Math.round(jours({ demarche: 'NAT', minutes: 20 }) / 7)} semaines pour la naturalisation (${comptePdf('NAT')} questions). C'est un calcul, pas une promesse : tout dépend de ce que vous savez déjà.`,
  },
  {
    question: 'Par quel thème commencer ?',
    reponse: 'Par les plus lourds : Principes et valeurs de la République, puis Droits et devoirs. Ils comptent 11 questions chacun sur 40. Viennent ensuite l’histoire et la géographie (8), les institutions (6) et la vie en France (4).',
  },
  {
    question: 'Je n’ai pas encore de date. Que faire ?',
    reponse: 'Choisissez « Pas encore de date ». Le planning compte le temps qu’il faut pour tout voir, puis vous réservez votre passage quand vous êtes prêt.',
    lien: { href: '/articles/inscription-test-civique-2026-ou-quand-comment-sinscrire', texte: 'Comment s’inscrire à l’examen' },
  },
  {
    question: 'Et si je saute un jour ?',
    reponse: 'Rien n’est perdu. Un jour par semaine est gardé pour reprendre les questions que vous n’avez pas cochées.',
  },
  {
    question: 'Le planning suffit-il pour réussir ?',
    reponse: `Il couvre les questions de connaissance, 28 sur ${EXAMEN.questions}. Les 12 mises en situation ne sont pas publiées : il faut aussi s'entraîner sur des cas.`,
    lien: { href: '/defi-7-jours', texte: 'Essayer une mise en situation' },
  },
];

export default function PagePlanning() {
  const depart: DonneesPlanning = { debut: aParis(new Date()).jour, demarche: 'CSP', examen: null, minutes: 20 };
  return (
    <>
      <Clic />
      <StructuredData donnees={schemaRessource(CHEMIN, 'Le planning de révision de l’examen civique', DESCRIPTION, 'Planning de révision')} />
      <StructuredData donnees={schemaQuestions(QUESTIONS)} />
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
          <h1 className="max-w-3xl text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Votre planning de révision pour l’examen civique</h1>
          <p className="mb-7 mt-3 max-w-3xl text-gray-700 sm:text-lg">Trois réponses, et vous savez quoi apprendre chaque jour, jusqu’à l’examen. Le planning suit les questions publiées par le ministère de l’Intérieur.</p>
          <Planning depart={depart} />
        </section>
        <section className="fond-page border-y border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Comment il est fait</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ['2 min', 'par question : lire, cacher la réponse, la redire', 'bg-[#2563EB] text-white'],
                ['1 jour sur 7', 'sans rien de nouveau, pour reprendre ce qui bloque', 'bg-[#F59E0B] text-gray-900'],
                ['5 jours', 'à la fin pour refaire et se tester, jamais pour découvrir', 'bg-[#0F766E] text-white'],
              ].map(([chiffre, texte, couleur]) => (
                <li key={chiffre} className={`flex min-h-[10rem] flex-col rounded-xl p-5 ${couleur}`}>
                  <span className="text-3xl font-bold">{chiffre}</span>
                  <span className="mt-auto pt-4 text-lg font-semibold leading-snug">{texte}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-gray-600">Quand il reste moins de deux semaines, le planning garde moins de jours pour refaire.</p>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <CarresRessources sauf="planning" />
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
              <QuestionsReponses questions={QUESTIONS} />
            </div>
            <Sources sources={[SOURCE_EXAMEN, ...SOURCES_LISTES]} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
