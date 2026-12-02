import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-buzz-generaux.ts`
 * et `lib/data/seo-articles.ts`, sans changer d'adresse.
 * Réécrit en entier par le robot éditorial le 02/12/2026 (liste « à
 * revérifier » de `docs/seo/MOTS-CLES.md`), au format court et visuel. La
 * version migrée était fausse sur presque chaque montant : timbre à 225 €
 * pour tous les titres (350 € ou 250 € depuis le 01/05/2026), naturalisation
 * à 55 € (255 €), taxe OFII de 200 € et validation du VLS-TS « gratuite »
 * (300 €, ou 100 € au tarif minoré), examen civique à 90 € (60 à 80 €),
 * « examens blancs gratuits » (un compte gratuit n'en a pas), prix de
 * traductions, d'avocats et de déplacements sans source.
 * Sources lues le 02/12/2026 : service-public, actualité A18881 (mise à jour
 * le 12/05/2026) ; Assemblée nationale, question écrite n° 11488 et réponse du
 * ministère de l'Intérieur (JO du 11/08/2026) ; arrêté du 10 octobre 2025.
 * Non écrit faute de source officielle : le prix des traductions, des photos
 * et des avocats (prix libres).
 */
const article: Article = {
  slug: "cout-regularisation-situation-france-2026-budget-complet",
  titre: "Combien coûte un titre de séjour en 2026 ? 350 € au premier titre, 250 € au renouvellement, et ce qui s'ajoute",
  titreSeo: "Prix d'un titre de séjour en 2026 : 350 € ou 250 €",
  resume: "Premier titre 350 €, renouvellement 250 €, régularisation 650 €, naturalisation 255 € : les vrais montants de 2026 et les frais qui s'ajoutent.",
  chapo: "Depuis le 1er mai 2026, un premier titre de séjour coûte ==350 €== de taxes, et un renouvellement ==250 €== (100 € ou 150 € au tarif réduit). Une régularisation coûte 650 € en tout, une naturalisation 255 €. L'examen civique, quand il est exigé, ajoute 60 à 80 €.",
  publieLe: "2026-04-07",
  modifieLe: "2026-12-02",
  minutes: 4,
  theme: "Le coût d'un titre de séjour, d'une régularisation et d'une naturalisation en 2026 : les taxes officielles et les frais qui s'ajoutent",
  motsCles: [
    "titre de séjour prix",
    "combien coûte un titre de séjour",
    "coût régularisation France 2026",
    "timbre fiscal titre de séjour 225 euros",
    "prix carte de séjour 2026",
    "combien coûte naturalisation France",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/cout-regularisation-situation-france.webp",
    alt: "Des billets de 10 et 20 euros et des pièces de 1 et 2 euros posés sur une table",
    largeur: 960,
    hauteur: 640,
    credit: "Martin Vorel, via StockSnap",
    licence: "CC0",
    source: "https://stocksnap.io/photo/money-euros-WX191DV28C",
  },
  blocs: [
    {
      type: "encadre",
      titre: "Article corrigé le 2 décembre 2026",
      texte: "Une version précédente donnait des montants faux ou périmés. Elle écrivait un timbre de 225 € pour tous les titres, une naturalisation à 55 €, une validation de visa gratuite et un examen civique à 90 €. Tous les montants ci-dessous ont été relus sur les sources officielles le 2 décembre 2026.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Combien coûte un titre de séjour en 2026 ?",
    },
    {
      type: "p",
      texte: "Un titre de séjour, c'est la carte qui vous autorise à vivre en France. Pour la recevoir, vous payez des taxes à l'État avec un ==timbre fiscal==, un paiement que vous achetez à l'avance. Les montants ont changé le 1er mai 2026, avec la loi de finances pour 2026 ([service-public, A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881)) :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "350 €", libelle: "premier titre de séjour (225 € avant mai 2026)" },
        { valeur: "250 €", libelle: "renouvellement d'un titre" },
        { valeur: "300 €", libelle: "droit de visa de régularisation, en plus du titre" },
        { valeur: "255 €", libelle: "naturalisation (127,50 € en Guyane)" },
      ],
      source: "[service-public, actualité A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881), mise à jour le 12/05/2026, lue le 02/12/2026",
    },
    {
      type: "p",
      texte: "Le tarif réduit, dit ==tarif minoré==, vaut 150 € pour un premier titre et 100 € pour un renouvellement. Il concerne notamment les étudiants, les travailleurs saisonniers et le regroupement familial. Il vaut aussi pour les jeunes au pair et la carte « recherche d'emploi ou création d'entreprise » (A18881).",
    },
    {
      type: "h2",
      texte: "Quel budget pour chaque démarche ?",
    },
    {
      type: "p",
      texte: "Voici les taxes officielles, démarche par démarche. La carte de résident est une carte de 10 ans. La naturalisation par décret, c'est devenir français par une décision du Premier ministre, appelée décret. L'examen civique est un test de connaissances sur la France, à passer dans un centre agréé. Le ministère de l'Intérieur indique un prix de ==60 à 80 €== selon le centre ([question écrite n° 11488](https://questions.assemblee-nationale.fr/q17/17-11488QE.htm)).",
    },
    {
      type: "tableau",
      entetes: ["Démarche", "Taxes officielles", "Examen civique"],
      lignes: [
        ["Renouvellement d'un titre", "250 € (100 € au tarif minoré)", "non, sauf passage à une carte de plusieurs années"],
        ["Première carte pluriannuelle ou carte de résident", "350 € (150 € au tarif minoré)", "oui, 60 à 80 €"],
        ["Validation du visa long séjour (VLS-TS)", "300 € (100 € au tarif minoré)", "non"],
        ["Régularisation", "350 € + 300 €, soit 650 €", "selon la carte demandée"],
        ["Naturalisation par décret", "255 €", "oui, 60 à 80 €"],
      ],
      legende: "Sources : A18881 et question écrite n° 11488, lues le 02/12/2026 ; examen exigé par l'arrêté du 10 octobre 2025.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le timbre fiscal d'un titre de séjour coûte 225 €.",
          vrai: false,
          explication: "C'était l'ancien montant. Depuis le 1er mai 2026 : 350 € pour un premier titre, 250 € pour un renouvellement (A18881).",
        },
        {
          texte: "Vous payez le timbre en déposant votre dossier.",
          vrai: false,
          explication: "Vous payez quand la demande est acceptée : un SMS vous donne le montant (A18881).",
        },
        {
          texte: "Les 100 € versés au dépôt d'une demande de régularisation sont perdus en cas de refus.",
          vrai: true,
          explication: "Sur les 300 € du droit de visa de régularisation, 100 € sont dus au dépôt et ne sont pas remboursables (A18881).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Quand et comment payer ?",
    },
    {
      type: "p",
      texte: "La préfecture, le service de l'État qui gère les titres de séjour dans votre département, vous prévient quand votre carte est prête. Ne payez pas avant :",
    },
    {
      type: "etapes",
      titre: "Le paiement, dans l'ordre",
      etapes: [
        { titre: "Attendez le SMS", texte: "Il annonce que la carte est prête et donne le montant à payer.", quand: "après l'accord" },
        { titre: "Achetez le timbre", texte: "En ligne sur timbres.impots.gouv.fr, ou dans un point de vente agréé." },
        { titre: "Retirez votre carte", texte: "Apportez le timbre à la préfecture le jour du retrait.", quand: "au rendez-vous" },
      ],
    },
    {
      type: "p",
      texte: "S'ajoutent souvent des frais à prix libre : traductions de documents étrangers, photos d'identité, déplacements. Demandez plusieurs devis. Pour un recours, une association comme La Cimade peut vous orienter.",
    },
    {
      type: "appli",
      titre: "Une carte de plusieurs années ? L'examen civique fait partie du budget",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Où trouver le détail de votre cas ?",
    },
    {
      type: "p",
      texte: "Le barème complet du timbre fiscal, avec les cas de tarif minoré, est dans [notre page sur le timbre fiscal du titre de séjour](/articles/hausse-taxes-titres-sejour-mai-2026-nouveaux-tarifs-prefecture-loi-finances). Pour la nationalité, lisez [le coût de la naturalisation](/articles/cout-naturalisation-francaise-2026-budget-complet-timbre-fiscal). Le prix de l'examen est expliqué dans [notre page dédiée](/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture). Outre-mer, certains montants diffèrent : renseignez-vous auprès de votre préfecture.",
    },
  ],
  faq: [
    {
      question: "Quel est le prix d'un titre de séjour en 2026 ?",
      reponse: "Depuis le 1er mai 2026, un premier titre de séjour coûte 350 € au tarif normal et 150 € au tarif minoré. Un renouvellement coûte 250 €, ou 100 € au tarif minoré. Ces montants viennent de la loi de finances pour 2026 (service-public, A18881).",
    },
    {
      question: "Le timbre fiscal du titre de séjour est-il toujours de 225 € ?",
      reponse: "Non. 225 € était le montant d'avant le 1er mai 2026. Depuis, le timbre coûte 350 € pour un premier titre et 250 € pour un renouvellement, au tarif normal. Vérifiez toujours le montant indiqué dans le SMS de la préfecture avant d'acheter le timbre.",
    },
    {
      question: "Combien coûte une régularisation en France ?",
      reponse: "Au tarif normal, 650 € de taxes : 350 € pour le titre de séjour et 300 € de droit de visa de régularisation. Sur ces 300 €, 100 € se paient au dépôt de la demande et ne sont pas remboursés en cas de refus (service-public, A18881).",
    },
  ],
  sources: [
    {
      titre: "Service-public : titres de séjour, augmentation du montant des taxes à compter du 1er mai 2026 (A18881, mise à jour le 12/05/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/actualites/A18881",
      type: "officiel",
      luLe: "2026-12-02",
    },
    {
      titre: "Assemblée nationale : question écrite n° 11488, réponse du ministère de l'Intérieur sur l'examen civique (JO du 11/08/2026)",
      url: "https://questions.assemblee-nationale.fr/q17/17-11488QE.htm",
      type: "officiel",
      luLe: "2026-12-02",
    },
    {
      titre: "Légifrance : arrêté du 10 octobre 2025 relatif à l'examen civique",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620",
      type: "juridique",
      luLe: "2026-12-02",
    },
  ],
};

export default article;
