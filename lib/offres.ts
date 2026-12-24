/**
 * Ce que le site dit de ses formules : un seul endroit (24/12/2026).
 *
 * Chaque mot est vérifiable : les prix sont ceux des Payment Links
 * (`lib/stripe/plans.ts`), l'essai dure le temps réglé chez Stripe. Changer la
 * durée de l'essai chez Stripe sans changer `ESSAI_JOURS` ferait mentir le site.
 * Jamais de prix barré, de compte à rebours ni de « satisfait ou remboursé »
 * (retiré par Brian le 24/12/2026) : rien de tout ça n'existe.
 */
import type { PlanType } from '@/lib/stripe/plans';

/** Jours d'essai des Payment Links Standard et Premium (lu chez Stripe le 24/12/2026). */
export const ESSAI_JOURS = 1;
export const ESSAI = ESSAI_JOURS > 1 ? `${ESSAI_JOURS} jours gratuits` : '1 jour gratuit';
export const ESSAI_BOUTON = ESSAI_JOURS > 1 ? `Commencer mes ${ESSAI_JOURS} jours gratuits` : 'Commencer mon jour gratuit';

/** Le vrai examen, tel que le décrit le ministère de l'Intérieur. */
export const EXAMEN = { questions: 40, minutes: 45, seuil: 32, ratio: 0.8 } as const;

/**
 * Le prix d'un passage du vrai examen, à repayer si on échoue. Source : réponse
 * du ministère de l'Intérieur à la question n° 11488, Assemblée nationale, 11/08/2026.
 */
export const PRIX_PASSAGE = '60 à 80 €';

/** Ce que voit un inscrit qui ne paie pas. */
export const GRATUIT = { niveauxParTheme: 1, themes: 6, questionsParNiveau: 10, extraitExamen: true } as const;

export type FormuleId = Extract<PlanType, 'premium' | 'standard' | 'examen'>;

export type Formule = {
  id: FormuleId;
  nom: string;
  /** Ce qui la distingue des autres, en quelques mots. */
  accroche: string;
  prix: string;
  periode: string;
  /** `true` : abonnement avec essai ; `false` : achat unique. */
  essai: boolean;
  badge?: string;
};

export const FORMULES: Record<FormuleId, Formule> = {
  premium: {
    id: 'premium',
    nom: 'Premium',
    accroche: '3 examens blancs par semaine',
    prix: '6,99 €',
    periode: 'par semaine',
    essai: true,
    // Vrai : 22 Premium vendus contre 16 Standard au 24/12/2026.
    badge: 'Le plus choisi',
  },
  standard: {
    id: 'standard',
    nom: 'Standard',
    accroche: '1 examen blanc par semaine',
    prix: '2,99 €',
    periode: 'par semaine',
    essai: true,
  },
  examen: {
    id: 'examen',
    nom: 'Pack Examen',
    accroche: '2 examens blancs, sans abonnement',
    prix: '2,50 €',
    periode: 'une seule fois',
    essai: false,
  },
};

/** Ce que Premium et Standard ont en commun. */
export const INCLUS = [
  'Tous les niveaux des 6 thèmes, 600 questions',
  'Des examens blancs comme le vrai : 40 questions, 45 minutes',
  'Une explication à chaque réponse',
  'Toutes les fiches de révision',
] as const;

/** La ligne sous le bouton : jamais de bouton d'essai sans elle. */
export function conditions(id: FormuleId): string {
  const f = FORMULES[id];
  if (!f.essai) return `${f.prix}, ${f.periode}. Sans abonnement.`;
  return `0 € aujourd'hui, puis ${f.prix} ${f.periode}. Vous arrêtez quand vous voulez.`;
}
