/**
 * Les six thèmes de l'entraînement, dans l'ordre de l'écran. Ils ne changent
 * jamais : les identifiants sont ceux de la table `categories`.
 */
export const CATEGORIE_PRINCIPES_VALEURS_ID = 'f4ade348-dbe7-4fc3-bd11-02889a31b9fd';
export const CATEGORIE_VIVRE_SOCIETE_ID = '5a452914-91fc-4e4d-aa3f-5318eb95fb0a';
export const CATEGORIE_HISTOIRE_GEO_CULTURE_ID = '98ce105f-bfc6-425c-a1d9-b841ddae4016';
export const CATEGORIE_INSTITUTIONS_ID = '1631db93-aa8a-451b-ab61-9f5c30c0248f';
export const CATEGORIE_DROITS_DEVOIRS_ID = '664907da-cad7-47e1-ade1-d7f4044c83db';
export const CATEGORIE_SYMBOLES_ID = '85fffbbc-168f-4aa9-9e0d-361a758afff3';

export type Categorie = {
  id: string;
  /** Le nom du programme officiel. */
  nom: string;
  /** Le nom à l'écran : il tient sur une ligne de téléphone. */
  court: string;
  /** Sa couleur, la même partout. Les six restent distinctes pour un daltonien. */
  couleur: string;
  /** Le texte posé dessus : 4,5 de contraste au moins. */
  encre: string;
  /** Un niveau pas encore réussi, sur cette couleur. */
  creux: string;
};

export const CATEGORIES: readonly Categorie[] = [
  {
    id: CATEGORIE_PRINCIPES_VALEURS_ID,
    nom: 'Principes et valeurs de la République',
    court: 'Principes et valeurs',
    couleur: '#2563EB',
    encre: '#FFFFFF',
    creux: '#1E3A8A',
  },
  {
    id: CATEGORIE_VIVRE_SOCIETE_ID,
    nom: 'Vivre dans la société française',
    court: 'Vivre en France',
    couleur: '#0F766E',
    encre: '#FFFFFF',
    creux: '#134E4A',
  },
  {
    id: CATEGORIE_HISTOIRE_GEO_CULTURE_ID,
    nom: 'Histoire, géographie et culture',
    court: 'Histoire et géographie',
    couleur: '#F59E0B',
    encre: '#111827',
    creux: '#FCD34D',
  },
  {
    id: CATEGORIE_INSTITUTIONS_ID,
    nom: 'Système institutionnel et politique',
    court: 'Institutions',
    couleur: '#172554',
    encre: '#FFFFFF',
    creux: '#3B4F87',
  },
  {
    id: CATEGORIE_DROITS_DEVOIRS_ID,
    nom: 'Droits et devoirs',
    court: 'Droits et devoirs',
    couleur: '#A21CAF',
    encre: '#FFFFFF',
    creux: '#701A75',
  },
  {
    id: CATEGORIE_SYMBOLES_ID,
    nom: 'Symboles de la France',
    court: 'Symboles de la France',
    couleur: '#DC2626',
    encre: '#FFFFFF',
    creux: '#7F1D1D',
  },
];

export const trouverCategorie = (id: string): Categorie | undefined => CATEGORIES.find((c) => c.id === id);
