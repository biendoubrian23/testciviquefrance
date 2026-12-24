import type { ThemeExamen } from '@/lib/questions';

/**
 * Les 50 fiches de révision : une question, une réponse courte.
 * Relues une par une le 24/12/2026. Une fiche se lit en quelques secondes par
 * quelqu'un qui apprend le français : mots simples, un seul fait par fiche.
 */
export type Fiche = { id: string; question: string; reponse: string };

export const FICHES: Record<ThemeExamen, readonly Fiche[]> = {
  principes: [
    { id: 'p1', question: 'Quelle est la devise de la République ?', reponse: 'Liberté, Égalité, Fraternité' },
    { id: 'p2', question: 'Quelles sont les trois couleurs du drapeau français ?', reponse: 'Bleu, blanc, rouge' },
    { id: 'p3', question: 'Comment s’appelle l’hymne national ?', reponse: 'La Marseillaise' },
    { id: 'p4', question: 'Quelle femme représente la République ?', reponse: 'Marianne' },
    { id: 'p5', question: 'En quelle année les Églises et l’État ont-ils été séparés ?', reponse: 'En 1905' },
    { id: 'p6', question: 'Quel jour est la fête nationale ?', reponse: 'Le 14 juillet' },
    { id: 'p7', question: 'Quelle est la langue de la République ?', reponse: 'Le français. C’est écrit dans la Constitution.' },
    { id: 'p8', question: 'Que veut dire la laïcité ?', reponse: 'Chacun est libre de croire ou de ne pas croire. L’État est neutre.' },
    { id: 'p9', question: 'Quel animal est un symbole de la France ?', reponse: 'Le coq' },
    { id: 'p10', question: 'Quels sont les quatre mots de la Constitution pour décrire la République ?', reponse: 'Indivisible, laïque, démocratique et sociale' },
  ],
  institutions: [
    { id: 'i1', question: 'Qui est le chef de l’État ?', reponse: 'Le président de la République' },
    { id: 'i2', question: 'Quels sont les trois pouvoirs ?', reponse: 'Le législatif vote les lois, l’exécutif les applique, le judiciaire juge.' },
    { id: 'i3', question: 'Quelles sont les deux chambres du Parlement ?', reponse: 'L’Assemblée nationale et le Sénat' },
    { id: 'i4', question: 'Combien de temps dure le mandat du président de la République ?', reponse: '5 ans' },
    { id: 'i5', question: 'À quel âge peut-on voter ?', reponse: 'À 18 ans' },
    { id: 'i6', question: 'Qui nomme le Premier ministre ?', reponse: 'Le président de la République' },
    { id: 'i7', question: 'Combien de temps dure le mandat d’un député ?', reponse: '5 ans' },
    { id: 'i8', question: 'Combien de temps dure le mandat d’un sénateur ?', reponse: '6 ans' },
    { id: 'i9', question: 'Combien de pays compte l’Union européenne ?', reponse: '27 pays' },
    { id: 'i10', question: 'Quelles sont les trois grandes institutions de l’Union européenne ?', reponse: 'Le Parlement européen, la Commission européenne et le Conseil de l’Union européenne' },
  ],
  droits: [
    { id: 'd1', question: 'Quel grand texte sur les droits date de 1789 ?', reponse: 'La Déclaration des droits de l’homme et du citoyen' },
    { id: 'd2', question: 'La polygamie est-elle autorisée en France ?', reponse: 'Non, elle est interdite.' },
    {
      id: 'd3',
      question: 'Que faut-il pour voter à toutes les élections ?',
      reponse: 'Être français, avoir 18 ans, avoir ses droits civiques et être inscrit sur la liste électorale. Les citoyens européens votent aux élections municipales et européennes.',
    },
    { id: 'd4', question: 'Qu’est-ce que l’État de droit ?', reponse: 'Un État où tout le monde respecte la loi, même le gouvernement.' },
    { id: 'd5', question: 'Payer ses impôts est-il obligatoire ?', reponse: 'Oui. Les impôts paient les écoles, les hôpitaux et les routes.' },
    { id: 'd6', question: 'Les femmes et les hommes ont-ils les mêmes droits ?', reponse: 'Oui. La Constitution le garantit.' },
    { id: 'd7', question: 'À quel âge l’instruction est-elle obligatoire ?', reponse: 'De 3 à 16 ans' },
    { id: 'd8', question: 'Qu’est-ce que la liberté d’expression ?', reponse: 'Le droit de dire ce qu’on pense. Les injures et les appels à la haine sont interdits.' },
    { id: 'd9', question: 'De quelle année date la Constitution actuelle ?', reponse: 'De 1958. C’est celle de la Ve République.' },
    { id: 'd10', question: 'Peut-on refuser un emploi à quelqu’un à cause de son origine ?', reponse: 'Non. C’est une discrimination, comme pour le sexe, la religion ou un handicap.' },
  ],
  histoire: [
    { id: 'h1', question: 'En quelle année commence la Révolution française ?', reponse: 'En 1789' },
    { id: 'h2', question: 'En quelle année les femmes ont-elles obtenu le droit de vote ?', reponse: 'En 1944. Elles ont voté pour la première fois en 1945.' },
    { id: 'h3', question: 'Qui a lancé l’appel du 18 juin 1940 ?', reponse: 'Le général de Gaulle' },
    { id: 'h4', question: 'En quelle année la peine de mort a-t-elle été abolie ?', reponse: 'En 1981' },
    { id: 'h5', question: 'Combien d’habitants compte la France ?', reponse: 'Environ 69 millions' },
    { id: 'h6', question: 'Quels sont les quatre grands fleuves français ?', reponse: 'La Seine, la Loire, la Garonne et le Rhône' },
    { id: 'h7', question: 'Quels sont les cinq départements d’outre-mer ?', reponse: 'La Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte' },
    { id: 'h8', question: 'Quand a eu lieu la Première Guerre mondiale ?', reponse: 'De 1914 à 1918' },
    { id: 'h9', question: 'Quand a eu lieu la Seconde Guerre mondiale ?', reponse: 'De 1939 à 1945' },
    { id: 'h10', question: 'Depuis quelle année paie-t-on avec des pièces et des billets en euros ?', reponse: 'Depuis 2002' },
  ],
  societe: [
    { id: 's1', question: 'Quel numéro appeler pour une urgence médicale ?', reponse: 'Le 15, c’est le SAMU. Le 112 marche dans toute l’Union européenne.' },
    { id: 's2', question: 'Quelle assurance est obligatoire pour conduire une voiture ?', reponse: 'L’assurance responsabilité civile, dite « au tiers ». Elle paie les dégâts faits aux autres.' },
    { id: 's3', question: 'Quelle est la durée légale du travail à temps plein ?', reponse: '35 heures par semaine' },
    { id: 's4', question: 'L’école publique est-elle payante ?', reponse: 'Non, elle est gratuite. Elle est aussi laïque.' },
    { id: 's5', question: 'Quel organisme aide à trouver un emploi ?', reponse: 'France Travail. Avant, il s’appelait Pôle emploi.' },
    { id: 's6', question: 'Qu’est-ce que l’autorité parentale ?', reponse: 'Les droits et les devoirs des parents envers leur enfant mineur' },
    { id: 's7', question: 'Faut-il déclarer ses revenus chaque année ?', reponse: 'Oui. Si la déclaration est déjà remplie, il faut la vérifier.' },
    { id: 's8', question: 'À quoi sert la Sécurité sociale ?', reponse: 'Elle aide à payer les soins, les retraites, les accidents du travail et les aides aux familles.' },
    { id: 's9', question: 'Peut-on choisir son médecin ?', reponse: 'Oui. On déclare ensuite un médecin traitant pour être mieux remboursé.' },
    { id: 's10', question: 'Des vaccins sont-ils obligatoires pour aller à la crèche ou à l’école ?', reponse: 'Oui, plusieurs : par exemple contre la diphtérie, le tétanos, la polio et la rougeole.' },
  ],
};

export const THEMES_FICHES = Object.keys(FICHES) as ThemeExamen[];

/** Le pack à 1,20 € : ces deux thèmes. Celui à 1,50 € ouvre les cinq. */
export const THEMES_PACK_2: readonly ThemeExamen[] = ['principes', 'histoire'];

export const nombreDeFiches = (themes: readonly ThemeExamen[]) => themes.reduce((n, t) => n + FICHES[t].length, 0);
