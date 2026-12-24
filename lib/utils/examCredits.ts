/** Les examens blancs auxquels un membre a droit : achetés à l'unité, ou compris dans son abonnement. */
import type { SupabaseClient } from '@supabase/supabase-js';
import { ALL_PREMIUM_PRICE_IDS, ALL_STANDARD_PRICE_IDS } from '@/lib/stripe/plans';

/** Un abonnement donne accès au site : payé, ou en période d'essai. */
export function isSubscriptionActive(status: string | null | undefined): boolean {
  return status === 'active' || status === 'trialing';
}

/** Le nombre d'examens compris dans l'abonnement, par semaine. */
export function examensParSemaine(status: string | null | undefined, priceId: string | null | undefined): number {
  if (!isSubscriptionActive(status) || !priceId) return 0;
  if (ALL_PREMIUM_PRICE_IDS.includes(priceId)) return 3;
  return ALL_STANDARD_PRICE_IDS.includes(priceId) ? 1 : 0;
}

export type DroitsExamens = {
  /** Examens du Pack Examen, achetés à l'unité. */
  achetes: number;
  /** Examens de l'abonnement encore disponibles cette semaine. */
  compris: number;
  disponibles: number;
  abonne: boolean;
  premium: boolean;
  /** Abonnement encore dans son essai gratuit. */
  enEssai: boolean;
  /** Fin de la semaine payée : les examens de l'abonnement reviennent à ce paiement. */
  finPeriode: string | null;
};

/** Relu à chaque visite de la page : le profil gardé en mémoire date d'avant le dernier examen. */
export async function chargerDroitsExamens(supabase: SupabaseClient, userId: string): Promise<DroitsExamens> {
  const { data, error } = await supabase
    .from('profiles')
    .select('exam_credits, stripe_price_id, subscription_status, subscription_exams_used, subscription_end_date')
    .eq('id', userId)
    .single();
  if (error) throw error;
  const limite = examensParSemaine(data.subscription_status, data.stripe_price_id);
  const achetes = data.exam_credits ?? 0;
  const compris = Math.max(0, limite - (data.subscription_exams_used ?? 0));
  return {
    achetes,
    compris,
    disponibles: achetes + compris,
    abonne: isSubscriptionActive(data.subscription_status),
    premium: limite === 3,
    enEssai: data.subscription_status === 'trialing',
    finPeriode: data.subscription_end_date,
  };
}

const examens = (n: number) => `${n} examen${n > 1 ? 's' : ''}`;

/** « Il vous reste 2 examens cette semaine, et 1 acheté » */
export function resteEcrit({ compris, achetes, enEssai }: DroitsExamens): string {
  const mot = achetes > 1 ? 'achetés' : 'acheté';
  if (!compris) return `Il vous reste ${examens(achetes)} ${mot}`;
  const semaine = `Il vous reste ${examens(compris)} ${enEssai ? 'pendant votre essai' : 'cette semaine'}`;
  return achetes ? `${semaine}, et ${achetes} ${mot}` : semaine;
}

/**
 * Quand reviennent les examens de l'abonnement : au paiement suivant
 * (`invoice.paid` remet le compteur à zéro). Le profil ne dit pas si
 * l'abonnement est résilié, d'où « au renouvellement ».
 */
export function retourDesExamens({ finPeriode, enEssai, premium }: DroitsExamens): string {
  const moment = enEssai ? 'quand votre abonnement commence' : 'au renouvellement de votre abonnement';
  const prochains = premium ? 'Les prochains arrivent' : 'Le prochain arrive';
  const fin = finPeriode ? new Date(finPeriode) : null;
  if (!fin || Number.isNaN(fin.getTime()) || fin.getTime() < Date.now()) return `${prochains} ${moment}.`;
  return `${prochains} le ${fin.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}, ${moment}.`;
}
