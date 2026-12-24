import type { PlanType } from '@/lib/stripe/plans';
import { isSubscriptionActive } from '@/lib/utils/examCredits';

/**
 * Le paiement ouvert chez Stripe, noté dans le navigateur au moment du départ.
 * Au retour, il sert à deux choses (`components/offres/RetourPaiement.tsx`) :
 * confirmer l'achat dès que le profil change, ou proposer de reprendre à qui a
 * refermé la page de paiement (90 % des essais ouverts, 24/12/2026).
 */
const CLE = 'tcf_paiement_v1';
/** Au-delà de trois jours, on n'en parle plus. */
const DUREE = 3 * 24 * 3600 * 1000;

/** Ce que le compte avait déjà, pour reconnaître l'achat quand il arrive. */
export type DroitsAvant = { abonnement: string | null; prix: string | null; examens: number; fiches: string; dernierAchat: string | null };
export type PaiementEnCours = { compte: string; plan: PlanType; source: string; avant: DroitsAvant; le: number };

type Profil = {
  subscription_status: string | null;
  stripe_subscription_id: string | null;
  stripe_price_id: string | null;
  exam_credits: number | null;
  last_purchase_at: string | null;
  flashcards_2_themes?: boolean;
  flashcards_5_themes?: boolean;
  all_levels_unlocked?: boolean;
};

export function droitsDuCompte(profil: Profil | null | undefined): DroitsAvant {
  return {
    abonnement: isSubscriptionActive(profil?.subscription_status) ? (profil?.stripe_subscription_id ?? null) : null,
    prix: profil?.stripe_price_id ?? null,
    examens: profil?.exam_credits ?? 0,
    fiches: [profil?.flashcards_2_themes, profil?.flashcards_5_themes, profil?.all_levels_unlocked].map(Boolean).join(),
    dernierAchat: profil?.last_purchase_at ?? null,
  };
}

/** L'achat est-il arrivé sur le compte ? Un examen consommé entre-temps ne compte pas pour un achat. */
export function achatArrive({ plan, avant }: PaiementEnCours, profil: Profil | null | undefined): boolean {
  if (!profil) return false;
  const apres = droitsDuCompte(profil);
  if (plan === 'premium' || plan === 'standard') {
    return apres.abonnement !== null && (apres.abonnement !== avant.abonnement || apres.prix !== avant.prix);
  }
  if (plan === 'examen') return apres.examens > avant.examens;
  return apres.fiches !== avant.fiches || apres.dernierAchat !== avant.dernierAchat;
}

export function noterPaiement(p: Omit<PaiementEnCours, 'le'>): void {
  try {
    localStorage.setItem(CLE, JSON.stringify({ ...p, le: Date.now() }));
  } catch {
    // Stockage refusé : l'achat marche quand même, sans l'écran de confirmation.
  }
}

export function lirePaiement(compte: string | undefined): PaiementEnCours | null {
  try {
    const p = JSON.parse(localStorage.getItem(CLE) ?? 'null') as PaiementEnCours | null;
    return p && compte && p.compte === compte && Date.now() - p.le < DUREE ? p : null;
  } catch {
    return null;
  }
}

export function oublierPaiement(): void {
  try {
    localStorage.removeItem(CLE);
  } catch {
    // Rien à oublier.
  }
}
