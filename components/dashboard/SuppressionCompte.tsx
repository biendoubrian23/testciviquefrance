'use client';

import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import Modale from '@/components/ui/Modale';
import { useAuth } from '@/contexts/AuthContext';

/**
 * Demander la suppression du compte. Le site ne sait pas l'effacer lui-même : la
 * demande part par le formulaire de contact, traitée à la main sous 30 jours
 * (politique de confidentialité, « Suppression de compte »).
 */
export default function SuppressionCompte({ abonne }: { abonne: boolean }) {
  const { profile, user } = useAuth();
  const [ouverte, setOuverte] = useState(false);
  const [etat, setEtat] = useState<'repos' | 'envoi' | 'fait' | 'erreur'>('repos');
  const email = user?.email ?? '';

  const demander = async () => {
    setEtat('envoi');
    const envoye = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom: [profile?.prenom, profile?.nom].filter(Boolean).join(' ') || email,
        email,
        sujet: 'Suppression de compte',
        message: `Je demande la suppression de mon compte et de mes données.\nCompte : ${user?.id}`,
      }),
    })
      .then(async (r) => r.ok && (await r.json()).success === true)
      .catch(() => false);
    setEtat(envoye ? 'fait' : 'erreur');
  };

  return (
    <>
      <button type="button" onClick={() => setOuverte(true)} className="py-2.5 text-red-700 underline-offset-4 hover:underline">
        Supprimer mon compte
      </button>
      <Modale
        ouverte={ouverte}
        onFermer={() => setOuverte(false)}
        titre={etat === 'fait' ? 'Demande envoyée' : 'Supprimer mon compte'}
        texte={
          etat === 'fait'
            ? `Votre compte ${email} sera supprimé sous 30 jours.`
            : 'Vos résultats et votre progression seront effacés. On ne peut pas revenir en arrière.'
        }
      >
        {etat === 'fait' ? (
          <button type="button" onClick={() => setOuverte(false)} className="bouton-discret w-full">
            Fermer
          </button>
        ) : (
          <div className="space-y-3">
            {abonne && <p className="font-medium text-gray-900">Arrêtez d&apos;abord votre abonnement : supprimer le compte ne l&apos;arrête pas.</p>}
            {etat === 'erreur' && (
              <p role="alert" className="text-sm font-medium text-red-700">
                La demande n&apos;est pas partie. Réessayez, ou écrivez-nous par la page Contact.
              </p>
            )}
            <button type="button" onClick={demander} disabled={etat === 'envoi'} className="bouton-danger w-full">
              {etat === 'envoi' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
              Demander la suppression
            </button>
            <button type="button" onClick={() => setOuverte(false)} className="bouton-discret w-full">
              Garder mon compte
            </button>
          </div>
        )}
      </Modale>
    </>
  );
}
