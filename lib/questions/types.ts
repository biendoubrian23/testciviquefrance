/**
 * Les questions du site (24/12/2026).
 *
 * Une question s'écrit en trois champs : `q` l'intitulé, `r` les quatre
 * réponses **la bonne toujours en premier**, `e` l'explication en une phrase.
 * L'ordre affiché est mélangé par le code (`preparer`), jamais à la main.
 *
 * Le niveau visé est celui du vrai examen de 2026 : phrases courtes, mots de
 * tous les jours, pas de numéro d'article ni de date rare. Source du
 * programme : les listes publiques de formation-civique.interieur.gouv.fr.
 */
export type QuestionSource = {
  q: string;
  /** Quatre réponses, la bonne en premier. */
  r: [string, string, string, string];
  e: string;
};

/** Les cinq thèmes de l'examen officiel. */
export type ThemeExamen = 'principes' | 'institutions' | 'droits' | 'histoire' | 'societe';

export type QuestionExamenSource = QuestionSource & {
  theme: ThemeExamen;
  /** Mise en situation : 12 sur 40, 6 en principes et 6 en droits. */
  situation?: true;
};

/** Une question prête à l'écran : réponses mélangées, index de la bonne. */
export type QuestionPrete = {
  id: number;
  question: string;
  options: string[];
  bonne: number;
  explication: string;
  theme?: ThemeExamen;
  situation?: boolean;
};
