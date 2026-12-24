'use client';

import { useAuth } from '@/contexts/AuthContext';
import { ALL_PREMIUM_PRICE_IDS } from '@/lib/stripe/plans';
import { isSubscriptionActive } from '@/lib/utils/examCredits';

/**
 * Ce à quoi le membre a droit, lu dans son profil déjà chargé.
 * `pret` est faux tant que le profil n'est pas arrivé : n'affiche ni offre ni
 * cadenas avant, un abonné verrait passer « essai gratuit ».
 */
export function useAcces() {
  const { profile, isLoading } = useAuth();
  const abonne = isSubscriptionActive(profile?.subscription_status);
  const premium = abonne && ALL_PREMIUM_PRICE_IDS.includes(profile?.stripe_price_id ?? '');
  const tousNiveaux = Boolean((profile as { all_levels_unlocked?: boolean } | null)?.all_levels_unlocked);
  return {
    pret: !isLoading && profile !== null,
    abonne,
    formule: premium ? ('premium' as const) : abonne ? ('standard' as const) : ('gratuit' as const),
    tousNiveaux,
    /** Examen dans moins de trois mois : ceux qui paient (3,9 % contre 0 à 1,2 %). */
    presse: profile?.test_deadline === 'urgent' || profile?.test_deadline === 'soon',
  };
}
