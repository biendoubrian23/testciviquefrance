import {
  CATEGORIE_DROITS_DEVOIRS_ID,
  CATEGORIE_HISTOIRE_GEO_CULTURE_ID,
  CATEGORIE_INSTITUTIONS_ID,
  CATEGORIE_PRINCIPES_VALEURS_ID,
  CATEGORIE_SYMBOLES_ID,
  CATEGORIE_VIVRE_SOCIETE_ID,
} from '@/lib/data/categories';

/** Dix niveaux de dix questions par thème, du plus simple au bilan. */
export const NIVEAUX_PAR_THEME = 10;
export const QUESTIONS_PAR_NIVEAU = 10;

export type ThemeId = 'principes' | 'symboles' | 'institutions' | 'droits' | 'histoire' | 'societe';

export const THEME_DE_CATEGORIE: Record<string, ThemeId> = {
  [CATEGORIE_PRINCIPES_VALEURS_ID]: 'principes',
  [CATEGORIE_SYMBOLES_ID]: 'symboles',
  [CATEGORIE_INSTITUTIONS_ID]: 'institutions',
  [CATEGORIE_DROITS_DEVOIRS_ID]: 'droits',
  [CATEGORIE_HISTOIRE_GEO_CULTURE_ID]: 'histoire',
  [CATEGORIE_VIVRE_SOCIETE_ID]: 'societe',
};

/** Le sujet de chaque niveau, dans l'ordre. */
export const TITRES_NIVEAUX: Record<ThemeId, readonly string[]> = {
  principes: [
    'Les bases',
    'La devise',
    'La liberté',
    "L'égalité",
    'La fraternité',
    'La laïcité',
    'La laïcité au quotidien',
    'Contre les discriminations',
    'La langue française',
    'Révision finale',
  ],
  symboles: [
    'Les bases',
    'Le drapeau',
    'La Marseillaise',
    'Marianne',
    'La devise',
    'Le 14 juillet',
    'Le coq et les emblèmes',
    'Les monuments',
    'Les lieux de mémoire',
    'Révision finale',
  ],
  institutions: [
    'Les bases',
    'Le droit de vote',
    'Le président de la République',
    'Le Gouvernement',
    'Le Parlement',
    'La justice',
    'Communes, départements, régions',
    "L'Union européenne",
    'Les institutions européennes',
    'Révision finale',
  ],
  droits: [
    'Les bases',
    'Les grandes libertés',
    'Les textes importants',
    'Les femmes et les hommes',
    'Respecter la loi',
    'Police, justice et secours',
    'Impôts et cotisations',
    "L'environnement",
    'Les gestes du citoyen',
    'Révision finale',
  ],
  histoire: [
    'Les bases',
    'Les rois et la Révolution',
    'Le XIXe siècle',
    'Les deux guerres mondiales',
    'La France depuis 1945',
    'La géographie',
    "L'outre-mer",
    'Les monuments et les musées',
    'Les artistes et les écrivains',
    'Révision finale',
  ],
  societe: [
    'Les bases',
    "S'installer et se loger",
    'Les démarches',
    'Se soigner',
    'Travailler',
    'Les droits au travail',
    'La famille',
    "L'école",
    'La vie quotidienne',
    'Révision finale',
  ],
};

export function titreDuNiveau(categorieId: string, niveau: number): string {
  const theme = THEME_DE_CATEGORIE[categorieId];
  return (theme && TITRES_NIVEAUX[theme][niveau - 1]) || `Niveau ${niveau}`;
}
