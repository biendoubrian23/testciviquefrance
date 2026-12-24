'use client';

import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import QuizNiveau from '@/components/entrainement/QuizNiveau';
import { trouverCategorie } from '@/lib/data/categories';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';

export default function QuizPage() {
  const { categorieId } = useParams<{ categorieId: string }>();
  const niveau = Number(useSearchParams().get('niveau') ?? 1);
  const router = useRouter();
  const categorie = trouverCategorie(categorieId);
  const existe = categorie && Number.isInteger(niveau) && niveau >= 1 && niveau <= NIVEAUX_PAR_THEME;

  useEffect(() => {
    if (!existe) router.replace(categorie ? `/dashboard/entrainement/${categorie.id}` : '/dashboard/entrainement');
  }, [existe, categorie, router]);

  if (!existe) return null;
  // Un niveau, une partie : passer au suivant repart d'un écran neuf.
  return <QuizNiveau key={`${categorie.id}-${niveau}`} categorie={categorie} niveau={niveau} />;
}
