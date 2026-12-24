'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';
import { chargerSessions, lireMini, type ScoreMini, type SessionExamen } from '@/lib/examens';
import { chargerDroitsExamens, type DroitsExamens } from '@/lib/utils/examCredits';

export type Examens = {
  droits: DroitsExamens;
  sessions: SessionExamen[];
  /** Le dernier mini examen fait dans ce navigateur. */
  mini: ScoreMini | null;
};

/** Ce qu'il reste au membre et ce qu'il a déjà passé, relus à chaque visite. */
export function useExamens() {
  const { user } = useAuth();
  const userId = user?.id;
  const supabase = useSupabase();
  const [examens, setExamens] = useState<Examens | null>(null);
  const [erreur, setErreur] = useState(false);
  const [essai, setEssai] = useState(0);

  useEffect(() => {
    if (!userId) return;
    let quitte = false;
    Promise.all([chargerDroitsExamens(supabase, userId), chargerSessions(supabase, userId)])
      .then(([droits, sessions]) => {
        if (!quitte) setExamens({ droits, sessions, mini: lireMini() });
      })
      .catch(() => {
        if (!quitte) setErreur(true);
      });
    return () => {
      quitte = true;
    };
  }, [userId, supabase, essai]);

  const recharger = useCallback(() => {
    setErreur(false);
    setEssai((n) => n + 1);
  }, []);

  return { examens, erreur, recharger };
}
