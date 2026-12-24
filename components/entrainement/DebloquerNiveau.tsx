'use client';

import { Loader2 } from 'lucide-react';
import { useAchat } from '@/hooks/useAchat';
import { STRIPE_PLANS } from '@/lib/stripe/plans';

const PRIX = STRIPE_PLANS.unlockLevel.price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

/** L'achat à 0,99 € d'un abonné bloqué : avancer dès 5 sur 10, sans refaire le niveau. */
export default function DebloquerNiveau({ onClic }: { onClic: () => void }) {
  const { acheter, enCours, erreur } = useAchat('fin-niveau');
  return (
    <div className="text-center">
      <button
        type="button"
        disabled={enCours !== null}
        onClick={() => {
          onClic();
          acheter('unlockLevel');
        }}
        className="inline-flex items-center gap-2 py-2 text-sm font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
      >
        {enCours && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Débloquer le niveau suivant, {PRIX}
      </button>
      <p className="text-sm text-gray-600">Un seul paiement : vous avancez dès 5 sur 10, dans tous les thèmes.</p>
      {erreur && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          {erreur}
        </p>
      )}
    </div>
  );
}
