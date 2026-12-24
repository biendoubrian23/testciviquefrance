'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useSupabase } from '@/hooks/useSupabase';
import { chargerProgression, type EtatTheme } from '@/lib/progression';

/** Au-delà, le profil n'arrivera plus : on propose de réessayer au lieu d'attendre sans fin. */
const ATTENTE_PROFIL = 8000;

/** Où en est le membre, thème par thème. `etats` est `null` tant que rien n'est chargé. */
export function useProgression() {
  const { user, refreshProfile } = useAuth();
  const { pret, abonne, tousNiveaux } = useAcces();
  const supabase = useSupabase();
  const [etats, setEtats] = useState<Record<string, EtatTheme> | null>(null);
  const [erreur, setErreur] = useState(false);
  const [tentative, setTentative] = useState(0);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    if (!pret) {
      const attente = setTimeout(() => setErreur(true), ATTENTE_PROFIL);
      return () => clearTimeout(attente);
    }
    let actif = true;
    chargerProgression(supabase, userId, { abonne, tousNiveaux })
      .then((e) => {
        if (!actif) return;
        setEtats(e);
        setErreur(false);
      })
      .catch(() => actif && setErreur(true));
    return () => {
      actif = false;
    };
  }, [supabase, userId, pret, abonne, tousNiveaux, tentative]);

  const reessayer = useCallback(() => {
    setErreur(false);
    setTentative((t) => t + 1);
    if (!pret) refreshProfile();
  }, [pret, refreshProfile]);

  return { etats, erreur, reessayer };
}
