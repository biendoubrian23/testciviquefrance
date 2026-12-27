import Link from 'next/link';
import BoutonTest from '@/components/landing/BoutonTest';
import Formules from '@/components/landing/Formules';
import QuestionsReponses from '@/components/landing/QuestionsReponses';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import CarresRessources from '@/components/ressources/CarresRessources';
import { ESSAI, FORMULES, GRATUIT, INCLUS } from '@/lib/offres';
import { QUESTIONS_ABONNEMENT } from '../faq/questions';
import VueTarifs from './VueTarifs';

const { premium, standard, examen } = FORMULES;

/** Ce qui se passe avec l'essai, dans l'ordre. */
const ESSAI_EN_CLAIR = [
  { titre: 'Le premier jour : 0 €', texte: 'Tout est ouvert : les niveaux, les examens blancs de votre formule, les fiches de révision.' },
  {
    titre: "Ensuite : l'abonnement commence",
    texte: `${premium.prix} ${premium.periode} pour ${premium.nom}, ${standard.prix} ${standard.periode} pour ${standard.nom}.`,
  },
  {
    titre: 'Pour arrêter : depuis votre espace',
    texte:
      "Ouvrez « Mon abonnement », puis « Gérer mon abonnement ». Avant la fin du jour gratuit, vous ne payez rien. Après, vous gardez l'accès jusqu'à la fin de la semaine payée.",
  },
];

export default function TarifsPage() {
  return (
    <>
      <VueTarifs />
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
          <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Choisissez votre formule</h1>
          <p className="mt-2 text-gray-600 sm:text-lg">Essayez tout avec {ESSAI}.</p>
          <div className="mt-6 lg:mt-8">
            <Formules source="tarifs" />
          </div>
        </section>

        <section className="fond-page border-y border-gray-200">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Comment marche le jour gratuit</h2>
              <ol className="mt-5 divide-y divide-gray-300 border-y border-gray-300">
                {ESSAI_EN_CLAIR.map((e) => (
                  <li key={e.titre} className="py-4">
                    <h3 className="font-semibold text-gray-900">{e.titre}</h3>
                    <p className="mt-1 text-gray-600">{e.texte}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Dans {premium.nom} et {standard.nom}
              </h2>
              <ul className="mt-5 divide-y divide-gray-300 border-y border-gray-300">
                {INCLUS.map((i) => (
                  <li key={i} className="py-3 text-gray-700">
                    {i}
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 text-2xl font-bold text-gray-900">Sans abonnement</h2>
              <p className="mt-3 text-gray-600">
                Le {examen.nom} contient 2 examens blancs de 40 questions pour {examen.prix}, {examen.periode}. Pas de date limite. Il
                n&apos;ouvre pas les niveaux d&apos;entraînement.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-bold text-gray-900">Sans payer</h2>
          <p className="mt-3 text-gray-600">
            Un compte gratuit ouvre le premier niveau des {GRATUIT.themes} thèmes et un mini examen de 10 questions. Le test gratuit se fait
            même sans compte.
          </p>
          <BoutonTest source="tarifs" discret className="mt-5 w-full sm:w-auto" />

          <h2 className="mb-4 mt-12 text-2xl font-bold text-gray-900">Pas encore prêt&nbsp;?</h2>
          <CarresRessources />

          <h2 className="mb-5 mt-12 text-2xl font-bold text-gray-900">Questions fréquentes</h2>
          <QuestionsReponses questions={QUESTIONS_ABONNEMENT} />
          <Link prefetch={false} href="/faq" className="mt-6 inline-block text-primary-700 underline underline-offset-4">
            Voir toutes les questions
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
