import type { CSSProperties } from 'react';
import { trouverCategorie } from '@/lib/data/categories';
import type { Resultat } from '@/lib/resultats';

/** Un examen mélange tous les thèmes : il a sa couleur à lui. */
const EXAMEN_BLANC = { couleur: '#475569', encre: '#FFFFFF' };

/** Plein : réussi. Blanc, bordé de la couleur du thème : à refaire. */
export function styleResultat({ categorieId, reussi }: Pick<Resultat, 'categorieId' | 'reussi'>): CSSProperties {
  const { couleur, encre } = (categorieId && trouverCategorie(categorieId)) || EXAMEN_BLANC;
  return { borderColor: couleur, backgroundColor: reussi ? couleur : '#FFFFFF', color: reussi ? encre : '#111827' };
}
