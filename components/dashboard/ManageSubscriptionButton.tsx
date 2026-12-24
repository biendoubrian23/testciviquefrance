'use client';

import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

/** Ouvre l'espace Stripe du membre : carte, factures, arrêt de l'abonnement. Rien à montrer à qui n'a jamais payé. */
export default function ManageSubscriptionButton({ texte = 'Gérer mon abonnement' }: { texte?: string }) {
  const { profile } = useAuth();
  const [enCours, setEnCours] = useState(false);
  const [erreur, setErreur] = useState(false);

  // Revenir de Stripe par « Précédent » rend la page telle quelle, bouton encore occupé.
  useEffect(() => {
    const revenir = (e: PageTransitionEvent) => e.persisted && setEnCours(false);
    window.addEventListener('pageshow', revenir);
    return () => window.removeEventListener('pageshow', revenir);
  }, []);

  if (!profile?.stripe_customer_id) return null;

  const ouvrir = async () => {
    setEnCours(true);
    setErreur(false);
    try {
      const reponse = await fetch('/api/create-portal-session', { method: 'POST' });
      const { url } = (await reponse.json()) as { url?: string };
      if (!url) throw new Error();
      window.location.href = url;
    } catch {
      setErreur(true);
      setEnCours(false);
    }
  };

  return (
    <div>
      <button type="button" onClick={ouvrir} disabled={enCours} className="bouton-discret w-full sm:w-auto">
        {enCours && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {texte}
      </button>
      {erreur && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          La page ne s’ouvre pas. Réessayez dans un instant.
        </p>
      )}
    </div>
  );
}
