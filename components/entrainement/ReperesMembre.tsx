'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';
import { CATEGORIES } from '@/lib/data/categories';
import type { EtatTheme } from '@/lib/progression';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';

type Chiffres = { repondues: number; justes: number; examen: { score: number; total: number } | null };

/** Deux ou trois chiffres, en petit : ce qui dit si l'on s'approche de l'examen. */
export default function ReperesMembre({ etats }: { etats: Record<string, EtatTheme> }) {
  const { user } = useAuth();
  const supabase = useSupabase();
  const [chiffres, setChiffres] = useState<Chiffres | null>(null);
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;
    let actif = true;
    Promise.all([
      supabase.from('statistiques').select('total_questions_repondues, total_bonnes_reponses').eq('user_id', userId).limit(1),
      supabase.from('examens_blancs').select('score, total_questions').eq('user_id', userId).eq('is_completed', true).order('score', { ascending: false }).limit(1),
    ]).then(([stats, examens]) => {
      if (!actif) return;
      const s = stats.data?.[0];
      const e = examens.data?.[0];
      setChiffres({
        repondues: s?.total_questions_repondues ?? 0,
        justes: s?.total_bonnes_reponses ?? 0,
        examen: e ? { score: e.score, total: e.total_questions } : null,
      });
    });
    return () => {
      actif = false;
    };
  }, [supabase, userId]);

  const reussis = Object.values(etats).reduce((n, e) => n + e.reussis, 0);
  const lignes = [
    { nom: 'Niveaux réussis', valeur: `${reussis} sur ${CATEGORIES.length * NIVEAUX_PAR_THEME}` },
    ...(chiffres?.repondues ? [{ nom: 'Bonnes réponses', valeur: `${Math.round((chiffres.justes / chiffres.repondues) * 100)} %` }] : []),
    ...(chiffres?.examen ? [{ nom: 'Meilleur examen', valeur: `${chiffres.examen.score} sur ${chiffres.examen.total}` }] : []),
  ];

  return (
    <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
      {lignes.map((l) => (
        <div key={l.nom}>
          <dt className="text-gray-600">{l.nom}</dt>
          <dd className="font-semibold text-gray-900">{l.valeur}</dd>
        </div>
      ))}
    </dl>
  );
}
