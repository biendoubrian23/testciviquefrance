'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';

/** Ouvre la connexion Google. `ouvrir` rend `false` si la page n'a pas pu partir. */
export function useGoogle() {
  const { signInWithGoogle } = useAuth();
  const [enCours, setEnCours] = useState(false);

  useEffect(() => {
    // Retour arrière depuis Google : le navigateur ressort la page telle quelle,
    // et le bouton resterait bloqué sur son attente.
    const retour = (e: PageTransitionEvent) => {
      if (e.persisted) setEnCours(false);
    };
    window.addEventListener('pageshow', retour);
    return () => window.removeEventListener('pageshow', retour);
  }, []);

  const ouvrir = useCallback(async () => {
    setEnCours(true);
    try {
      const { error } = await signInWithGoogle();
      if (!error) return true;
    } catch {
      // Réseau coupé : même message que les autres échecs.
    }
    setEnCours(false);
    return false;
  }, [signInWithGoogle]);

  return { ouvrir, enCours };
}
