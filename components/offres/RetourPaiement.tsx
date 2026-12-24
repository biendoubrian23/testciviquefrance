'use client';

import { Loader2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Modale from '@/components/ui/Modale';
import { useAuth } from '@/contexts/AuthContext';
import { suivre } from '@/lib/mesure';
import { ESSAI_JOURS } from '@/lib/offres';
import { achatArrive, lirePaiement, oublierPaiement } from '@/lib/paiementEnCours';
import type { PlanType } from '@/lib/stripe/plans';
import { examensParSemaine } from '@/lib/utils/examCredits';

/** Le webhook de Stripe arrive en général en une ou deux secondes ; on regarde pendant trente. */
const PAUSE = 2000;
const ESSAIS = 15;
/** Au-delà, l'arrivée sur « S'entraîner » n'est plus un retour de paiement. */
const RECENT = 45 * 60 * 1000;
const RETOUR = '/dashboard/entrainement';

type Etat = { etape: 'attente' } | { etape: 'tarde' } | { etape: 'ouvert'; plan: PlanType } | null;

/**
 * Le retour de Stripe. Le paiement renvoie sur « S'entraîner » : sans cet écran,
 * rien ne disait que l'achat était passé, et les niveaux restaient fermés
 * jusqu'à ce que la personne recharge la page.
 */
export default function RetourPaiement() {
  const { user, profile, refreshProfile } = useAuth();
  const chemin = usePathname();
  const router = useRouter();
  const [etat, setEtat] = useState<Etat>(null);
  const tour = useRef(0);
  // La page par laquelle on est arrivé : Stripe renvoie toujours sur la même.
  const arrivee = useRef(chemin);
  const compte = user?.id;

  useEffect(() => {
    const p = lirePaiement(compte);
    if (!p) return;

    if (achatArrive(p, profile)) {
      oublierPaiement();
      setEtat({ etape: 'ouvert', plan: p.plan });
      suivre('paiement_confirme', { plan: p.plan, source: p.source });
      return;
    }

    if (arrivee.current !== RETOUR || Date.now() - p.le > RECENT || tour.current >= ESSAIS) return;
    // Certains navigateurs cachent la page d'où l'on vient : on regarde quand
    // même si l'achat arrive, mais sans rien annoncer à qui n'a pas payé.
    const vientDeStripe = /(^|\.)stripe\.com$/.test(origine(document.referrer));
    if (vientDeStripe && tour.current === 0) setEtat({ etape: 'attente' });
    const minuterie = setInterval(() => {
      tour.current += 1;
      if (tour.current >= ESSAIS) {
        clearInterval(minuterie);
        if (!vientDeStripe) return;
        setEtat({ etape: 'tarde' });
        suivre('paiement_tarde', { plan: p.plan });
      } else refreshProfile();
    }, PAUSE);
    return () => clearInterval(minuterie);
  }, [compte, profile, refreshProfile]);

  if (!etat) return null;
  const fermer = () => setEtat(null);
  const aller = (adresse: string) => {
    fermer();
    router.push(adresse);
  };

  if (etat.etape === 'attente') {
    return (
      <Modale ouverte onFermer={fermer} titre="Merci" texte="Nous ouvrons votre accès, quelques secondes.">
        <Loader2 className="mx-auto my-6 h-8 w-8 animate-spin text-gray-400" aria-hidden="true" />
      </Modale>
    );
  }

  if (etat.etape === 'tarde') {
    return (
      <Modale
        ouverte
        onFermer={fermer}
        titre="Votre accès arrive"
        texte="La confirmation du paiement prend plus de temps que d’habitude. Rechargez la page dans une minute. Si rien ne change, écrivez-nous."
        pied={
          <>
            <button type="button" onClick={() => window.location.reload()} className="bouton-plein w-full">
              Recharger la page
            </button>
            <button type="button" onClick={() => aller('/dashboard/aide')} className="mt-1 w-full py-2 text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
              Écrire à l’aide
            </button>
          </>
        }
      />
    );
  }

  const { titre, texte, bouton, adresse, abonnement } = ecran(etat.plan, profile);
  return (
    <Modale
      ouverte
      onFermer={fermer}
      titre={titre}
      texte={texte}
      pied={
        <>
          <button type="button" onClick={() => aller(adresse)} className="bouton-plein w-full py-3.5 text-base">
            {bouton}
          </button>
          {abonnement && (
            <p className="mt-2 text-center text-sm text-gray-600">Pour arrêter&nbsp;: page Abonnement, puis «&nbsp;Gérer mon abonnement&nbsp;».</p>
          )}
        </>
      }
    />
  );
}

function origine(adresse: string): string {
  try {
    return new URL(adresse).hostname;
  } catch {
    return '';
  }
}

/** Le premier geste après l'achat : l'examen blanc, ce pour quoi les gens paient. */
function ecran(plan: PlanType, profil: { subscription_status?: string | null; stripe_price_id?: string | null } | null) {
  if (plan === 'premium' || plan === 'standard') {
    const n = examensParSemaine(profil?.subscription_status, profil?.stripe_price_id) || (plan === 'premium' ? 3 : 1);
    const essai = profil?.subscription_status === 'trialing';
    return {
      titre: essai ? (ESSAI_JOURS > 1 ? `Vos ${ESSAI_JOURS} jours gratuits commencent` : 'Votre jour gratuit commence') : 'Votre abonnement est ouvert',
      texte: `Tous les niveaux et toutes les fiches sont ouverts. Commencez par un examen blanc : vous en avez ${n}.`,
      bouton: 'Faire un examen blanc',
      adresse: '/dashboard/examens',
      abonnement: true,
    };
  }
  if (plan === 'examen') {
    return {
      titre: 'Vos 2 examens blancs sont prêts',
      texte: '40 questions, 45 minutes, comme le jour J.',
      bouton: 'Commencer un examen',
      adresse: '/dashboard/examens',
      abonnement: false,
    };
  }
  const fiches = plan === 'flashcards2Themes' || plan === 'flashcards5Themes';
  return {
    titre: 'Merci, c’est ouvert',
    texte: 'Votre achat est sur votre compte.',
    bouton: fiches ? 'Voir mes fiches' : 'Continuer',
    adresse: fiches ? '/dashboard/flashcards' : '/dashboard/entrainement',
    abonnement: false,
  };
}
