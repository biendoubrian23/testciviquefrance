import { schemaQuestions } from '@/components/landing/QuestionsReponses';
import StructuredData from '@/components/seo/StructuredData';
import { FORMULES } from '@/lib/offres';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';
import { getProductSchema } from '@/lib/seo/schemas';
import { STRIPE_PLANS } from '@/lib/stripe/plans';
import { QUESTIONS_ABONNEMENT } from '../faq/questions';

const PRODUITS = [
  {
    name: 'Test Civique France - Standard',
    description: `Tous les niveaux d'entraînement et ${FORMULES.standard.accroche}. Abonnement à la semaine.`,
    price: STRIPE_PLANS.standard.price,
    sku: 'tcf-standard',
  },
  {
    name: 'Test Civique France - Premium',
    description: `Tous les niveaux d'entraînement et ${FORMULES.premium.accroche}. Abonnement à la semaine.`,
    price: STRIPE_PLANS.premium.price,
    sku: 'tcf-premium',
  },
  {
    name: 'Test Civique France - Pack Examen',
    description: `${FORMULES.examen.accroche}, de 40 questions en 45 minutes.`,
    price: STRIPE_PLANS.examen.price,
    sku: 'tcf-decouverte',
  },
];

/** Les formules et les questions de la page, pour les moteurs de recherche. */
export function TarifsSchemas() {
  return (
    <>
      {PRODUITS.map((p) => (
        <StructuredData key={p.sku} donnees={getProductSchema({ ...p, image: `https://www.testciviquefrance.fr${IMAGE_PARTAGE.url}` })} />
      ))}
      <StructuredData donnees={schemaQuestions(QUESTIONS_ABONNEMENT)} />
    </>
  );
}
