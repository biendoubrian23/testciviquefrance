'use client';

import CadreAuth from '@/components/auth/CadreAuth';

/** La base ne répond pas : le lien est bon, il suffit de réessayer. Sert d'`error.tsx` aux pages ouvertes depuis un e-mail. */
export default function Panne() {
  return (
    <CadreAuth titre="La page n’a pas pu s’ouvrir" texte="Votre lien est bon, c’est notre site qui n’a pas répondu. Réessayez dans une minute.">
      <button type="button" onClick={() => window.location.reload()} className="bouton-plein w-full py-3.5 text-base">
        Réessayer
      </button>
    </CadreAuth>
  );
}
