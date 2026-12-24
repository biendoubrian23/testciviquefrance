'use client';

import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

/** Le profil arrive après la page. S'il n'arrive pas (réseau coupé), on propose de réessayer au lieu de tourner sans fin. */
export default function AttenteProfil() {
  const { refreshProfile } = useAuth();
  const [longue, setLongue] = useState(false);

  useEffect(() => {
    const minuteur = setTimeout(() => setLongue(true), 8000);
    return () => clearTimeout(minuteur);
  }, []);

  if (!longue) {
    return (
      <div role="status" aria-label="Chargement" className="flex justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }
  return (
    <div role="alert" className="carte p-5">
      <p className="text-gray-900">Votre compte ne s’affiche pas. Vérifiez votre connexion internet.</p>
      <button type="button" onClick={refreshProfile} className="bouton-plein mt-4">
        Réessayer
      </button>
    </div>
  );
}
