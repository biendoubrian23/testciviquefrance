'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { testDuCompte } from '@/lib/accueil';
import { questionsDuTestGratuit, type QuestionPrete } from '@/lib/questions';
import type { ResultatTest } from '@/lib/testGratuit';
import { isSubscriptionActive } from '@/lib/utils/examCredits';
import { relireTest } from './base';
import { lireFil, noterFil } from './memoire';

/** Au-delà, l'accueil s'ouvre sans attendre le profil. */
const ATTENTE_PROFIL = 2500;

/**
 * Qui a le droit d'être ici : un compte qui n'a pas fini son accueil, ou qui est
 * en train de le finir dans cet onglet. Les autres vont au tableau de bord.
 */
export function useAccueil() {
  const { user, profile, isLoading } = useAuth();
  const router = useRouter();
  const [attendu, setAttendu] = useState(false);
  /** Une fois entré, on n'est plus mis dehors en cours d'écran : le profil passe à « accueil fait » pendant qu'on le finit. */
  const [admis, setAdmis] = useState(false);
  const compte = user?.id ?? null;

  useEffect(() => {
    const t = setTimeout(() => setAttendu(true), ATTENTE_PROFIL);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (admis) return;
    if (compte === null) {
      if (!isLoading) router.replace('/login');
      return;
    }
    if (profile === null && !attendu) return;
    const dejaFait = (profile as { has_completed_onboarding?: boolean } | null)?.has_completed_onboarding === true;
    if (isSubscriptionActive(profile?.subscription_status) || (dejaFait && !lireFil(compte))) {
      router.replace('/dashboard');
      return;
    }
    noterFil(compte);
    setAdmis(true);
  }, [admis, attendu, compte, isLoading, profile, router]);

  return { compte: admis ? compte : null, profile };
}

/** Le test de ce compte : fait avant l'inscription, à l'instant, ou sur un autre appareil. */
export function useTest(compte: string | null) {
  const [etat, setEtat] = useState<{ pret: boolean; test: ResultatTest | null; questions: QuestionPrete[]; panne: boolean }>({
    pret: false,
    test: null,
    questions: [],
    panne: false,
  });

  useEffect(() => {
    if (!compte) return;
    let monte = true;
    const local = testDuCompte(compte) ?? lireFil(compte)?.test ?? null;
    Promise.all([local ?? relireTest(compte), questionsDuTestGratuit().catch(() => null)]).then(([test, questions]) => {
      if (monte) setEtat({ pret: true, test, questions: questions ?? [], panne: !questions?.length });
    });
    return () => {
      monte = false;
    };
  }, [compte]);

  return etat;
}
