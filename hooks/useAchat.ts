'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { suivre } from '@/lib/mesure';
import { droitsDuCompte, noterPaiement, oublierPaiement } from '@/lib/paiementEnCours';
import { reglerRappels } from '@/lib/rappels/client';
import { ouvrirPaiement } from '@/lib/stripe/ouvrirPaiement';
import { STRIPE_PLANS, type PlanType } from '@/lib/stripe/plans';

/**
 * Le seul chemin vers Stripe depuis l'interface : mesure le clic avec sa
 * `source` (l'endroit du site), ouvre le paiement, et rend l'erreur à écrire
 * sous le bouton (jamais une `alert`). `revenu` : la personne est revenue de
 * Stripe avec « Précédent », sans payer.
 */
export function useAchat(source: string) {
  const { user, profile } = useAuth();
  const [enCours, setEnCours] = useState<PlanType | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [revenu, setRevenu] = useState(false);

  // Retour depuis Stripe avec « Précédent » : le navigateur rend la page telle
  // qu'elle était, bouton occupé compris. On le libère.
  useEffect(() => {
    const liberer = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setEnCours(null);
      setRevenu(true);
      suivre('checkout_retour', { source });
    };
    window.addEventListener('pageshow', liberer);
    return () => window.removeEventListener('pageshow', liberer);
  }, [source]);

  const acheter = useCallback(
    async (plan: PlanType) => {
      setErreur(null);
      if (!user?.email) {
        setErreur('Connectez-vous pour continuer.');
        return;
      }
      setEnCours(plan);
      suivre('checkout_started', { plan, price: STRIPE_PLANS[plan].price, source }, true);
      // Pour qui a accepté les rappels : un e-mail deux heures après s'il referme la page de paiement.
      void reglerRappels({ action: 'paiement' });
      noterPaiement({ compte: user.id, plan, source, avant: droitsDuCompte(profile) });
      const message = await ouvrirPaiement(plan, user.email);
      if (message) {
        oublierPaiement();
        suivre('checkout_erreur', { plan, source, message });
        setErreur(message);
        setEnCours(null);
      }
      // Sinon la page part chez Stripe : le bouton reste occupé jusque-là.
    },
    [user, profile, source],
  );

  return { acheter, enCours, erreur, revenu };
}
