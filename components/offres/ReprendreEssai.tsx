'use client';

import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAcces } from '@/hooks/useAcces';
import { useAchat } from '@/hooks/useAchat';
import { useAuth } from '@/contexts/AuthContext';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI_BOUTON, FORMULES } from '@/lib/offres';
import { lirePaiement, oublierPaiement } from '@/lib/paiementEnCours';

type Formule = keyof typeof FORMULES;

/** Une formule ouverte chez Stripe puis refermée : son nom, sinon null. */
export function useEssaiInterrompu(): { formule: Formule | null; oublier: () => void } {
  const { user, profile } = useAuth();
  const { pret, abonne } = useAcces();
  const [formule, setFormule] = useState<Formule | null>(null);
  const compte = user?.id;
  const impaye = profile?.subscription_status === 'past_due';

  useEffect(() => {
    if (!pret || abonne || impaye) return setFormule(null);
    const plan = lirePaiement(compte)?.plan;
    setFormule(plan && plan in FORMULES ? (plan as Formule) : null);
  }, [pret, abonne, impaye, compte]);

  return {
    formule,
    oublier: () => {
      oublierPaiement();
      setFormule(null);
    },
  };
}

/** Pour qui a ouvert la page de paiement sans aller au bout : reprendre en un geste, ou ne plus en entendre parler. */
export default function ReprendreEssai({ formule, onOublier, className = '' }: { formule: Formule; onOublier: () => void; className?: string }) {
  const { acheter, enCours, erreur } = useAchat('reprise');
  const { essai } = FORMULES[formule];

  useEffect(() => {
    suivre('offre_vue', { source: 'reprise', plan: formule });
  }, [formule]);

  return (
    <section className={`carte border-primary-600 p-5 ${className}`}>
      <h2 className="text-lg font-bold text-gray-900">{essai ? 'Votre jour gratuit vous attend' : 'Vos 2 examens blancs vous attendent'}</h2>
      <p className="mt-1 text-gray-600">Vous n’avez pas terminé. Rien n’a été prélevé.</p>
      <button type="button" onClick={() => acheter(formule)} disabled={enCours !== null} className="bouton-plein mt-4 w-full sm:w-auto">
        {enCours && <Loader2 className="h-5 w-5 animate-spin" />}
        {essai ? ESSAI_BOUTON : 'Prendre mes 2 examens blancs'}
      </button>
      <p className="mt-2 text-sm text-gray-600">{conditions(formule)}</p>
      {erreur && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          {erreur}
        </p>
      )}
      <button
        type="button"
        onClick={() => {
          suivre('reprise_refusee', { plan: formule });
          onOublier();
        }}
        className="mt-1 py-2 text-sm font-medium text-gray-600 underline underline-offset-4"
      >
        Non merci
      </button>
    </section>
  );
}
