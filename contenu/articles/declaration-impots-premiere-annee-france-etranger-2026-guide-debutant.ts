import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 (texte d'origine du 28/04/2026), puis réécrit en entier
 * par le robot éditorial le 27/12/2026 (`docs/seo/ROBOT.md`, liste « à
 * revérifier », demande de Brian du 27/12), au format court et visuel : même
 * adresse.
 *
 * Retiré parce que faux ou sans source officielle : « la préfecture vérifie
 * systématiquement », le refus de naturalisation automatique, la majoration de
 * 40 % pour un simple oubli, les « 200 à 1 500 € » récupérés, le numéro fiscal
 * « immédiat » ou « sous 2 à 3 semaines », les numéros de cases, les dates de
 * la campagne 2026 (terminée).
 *
 * Sources lues le 27/12/2026 : economie.gouv.fr « Première déclaration de
 * revenus » (10/04/2026, par Chrome), service-public F31443 (15/04/2026),
 * F358 (20/11/2026), F34175 (05/06/2026), F34746 (01/01/2026).
 * impots.gouv.fr était en maintenance ce jour-là : rien n'en vient.
 */
const article: Article = {
  slug: "declaration-impots-premiere-annee-france-etranger-2026-guide-debutant",
  titre: "Première déclaration d'impôts en France : arrivée en 2026, que faire avant avril 2027 ?",
  titreSeo: "Première déclaration d'impôts : guide étranger",
  resume: "Arrivée en France en 2026 : votre première déclaration de revenus se fait au printemps 2027. Numéro fiscal, papier ou en ligne, revenus à déclarer.",
  chapo: "Votre arrivée en France date de 2026 ? Votre première déclaration de revenus se fait ==au printemps 2027==. Elle est due même sans revenu. Vous y mettez ce que vous avez gagné ==depuis votre arrivée==, en France et à l'étranger. Le premier pas : obtenir votre numéro fiscal.",
  publieLe: "2026-04-28",
  modifieLe: "2026-12-27",
  minutes: 5,
  theme: "La première déclaration de revenus d'une personne étrangère qui s'installe en France : date, numéro fiscal, papier ou en ligne, revenus à déclarer",
  motsCles: [
    "première déclaration impôt",
    "première déclaration d'impôts en france",
    "première déclaration impôts étranger",
    "numéro fiscal étranger",
    "déclaration impôts arrivée en france",
    "déclaration de revenus 2027",
    "déclaration impôts sans revenu",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/premiere-declaration-impots.webp",
    alt: "Une main tient un stylo au-dessus d'une feuille de comptes, à côté d'une calculatrice",
    largeur: 1024,
    hauteur: 683,
    credit: "Dave Dugdale, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/37387065@N05/5099605109",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quand faire votre première déclaration ?",
      id: "qui-doit-declarer",
    },
    {
      type: "p",
      texte: "L'année qui suit votre arrivée. La déclaration de revenus est le document où vous dites aux impôts ce que vous avez gagné. Selon le [ministère de l'Économie](https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/premiere-declaration-de-revenus-mode-demploi), vous déclarez pendant la première campagne d'impôt après votre entrée en France.",
    },
    {
      type: "frise",
      titre: "Arrivée en 2026 : le calendrier",
      dates: [
        { date: "2026", texte: "Vous vous installez en France. Gardez vos fiches de paie." },
        { date: "Janvier à mars 2027", texte: "Demandez votre numéro fiscal, si vous n'en avez pas." },
        { date: "Avril 2027", texte: "La déclaration des revenus de 2026 commence.", fort: true },
        { date: "Printemps 2027", texte: "Dates limites, pas encore publiées au 27 décembre 2026." },
      ],
    },
    {
      type: "p",
      texte: "Vous n'avez rien gagné ? Vous déclarez quand même ([service-public, F358](https://www.service-public.gouv.fr/particuliers/vosdroits/F358)). Vous recevez alors un avis de non-imposition, le papier qui dit que vous n'avez pas d'impôt à payer. Il sert pour certaines aides, comme l'aide au logement.",
    },
    {
      type: "h2",
      texte: "Comment obtenir votre numéro fiscal ?",
      id: "obtenir-numero-fiscal",
    },
    {
      type: "p",
      texte: "Le numéro fiscal est votre numéro personnel aux impôts. Il a 13 chiffres. Il sert à ouvrir votre espace en ligne sur impots.gouv.fr. Si vous n'avez reçu aucun courrier des impôts, demandez-le à votre centre des Finances publiques :",
    },
    {
      type: "etapes",
      titre: "De l'arrivée à la déclaration",
      etapes: [
        { titre: "Préparez trois choses", texte: "Votre état civil (nom, date et lieu de naissance), une adresse postale, la copie d'une pièce d'identité." },
        { titre: "Donnez-les aux impôts", texte: "Au guichet du centre des Finances publiques, ou par courrier.", quand: "avant avril" },
        { titre: "Ouvrez votre espace", texte: "Il faut le numéro fiscal, le numéro d'accès en ligne et le revenu de référence : tapez 0." },
        { titre: "Déclarez", texte: "En ligne si l'espace est ouvert, sinon sur papier.", quand: "dès avril 2027" },
      ],
    },
    {
      type: "encadre",
      titre: "Pas d'espace en ligne ? Le papier suffit",
      texte: "Sans accès à un compte en ligne, vous utilisez une déclaration papier. Vous la déposez au service des impôts des particuliers (SIP) de votre domicile, avec votre adresse et vos coordonnées bancaires ([F31443](https://www.service-public.gouv.fr/particuliers/vosdroits/F31443)).",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Quels revenus devez-vous déclarer ?",
      id: "remplir-declaration",
    },
    {
      type: "p",
      texte: "La date de votre arrivée coupe l'année en deux. La fiche F31443, écrite pour un retour en France, donne la règle quand on ne touchait rien de France avant de venir :",
    },
    {
      type: "comparaison",
      titre: "Avant ou après votre arrivée ?",
      colonnes: [
        {
          titre: "Vous déclarez",
          ton: "vert",
          items: [
            "Tout ce que vous avez gagné **depuis votre arrivée**, jusqu'au 31 décembre.",
            "Les revenus de France **et** de l'étranger.",
            "Vos comptes bancaires à l'étranger, un par un.",
          ],
        },
        {
          titre: "Vous ne déclarez pas",
          ton: "gris",
          items: [
            "Ce que vous avez gagné à l'étranger **avant** votre arrivée.",
            "Les bourses d'études sur critères sociaux.",
          ],
        },
      ],
      legende: "Sources : service-public F31443 et economie.gouv.fr, lus le 27/12/2026. Vous touchiez déjà des revenus de France avant d'arriver ? La règle est différente.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Votre employeur prélève déjà l'impôt : vous n'avez rien à déclarer.",
          vrai: false,
          explication: "Le prélèvement à la source ne remplace pas la déclaration. Elle se fait chaque année (economie.gouv.fr).",
        },
        {
          texte: "Un compte bancaire gardé dans votre pays doit être déclaré.",
          vrai: true,
          explication: "Oui, si votre domicile fiscal est en France. L'oubli peut coûter 1 500 € par compte (F31443). Il existe quelques exceptions.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Et si vous êtes en retard ?",
      id: "erreurs-couteuses",
    },
    {
      type: "p",
      texte: "Déclarez vite, sans attendre une lettre. L'impôt dû augmente de ==10 %== pour un retard simple. C'est 20 %, puis 40 %, si les impôts ont dû vous réclamer la déclaration ([F34175](https://www.service-public.gouv.fr/particuliers/vosdroits/F34175)). Une question ? Le 0809 401 401 répond du lundi au vendredi, de 8 h 30 à 19 h.",
    },
    {
      type: "appli",
      titre: "Nouveau en France ? Préparez aussi votre prochaine carte",
      points: [
        "Vérifiez en une minute si l'examen civique vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les droits et les devoirs.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Pourquoi garder votre avis d'imposition ?",
      id: "apres-declaration",
    },
    {
      type: "p",
      texte: "Après la déclaration, les impôts vous envoient un avis. Rangez-le bien : pour une naturalisation (devenir français), service-public demande ceux des 3 dernières années ([F34746](https://www.service-public.gouv.fr/particuliers/vosdroits/F34746)).",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Gardez vos justificatifs pendant 3 ans (F358).",
        "Voyez quand [l'avis d'imposition est demandé avec un titre de séjour](/articles/titre-sejour-declaration-impots-etranger-droits-obligations-2026) (la carte qui permet de vivre en France).",
        "Vérifiez si votre [domicile fiscal est en France](/articles/declaration-impots-etranger-france-2026-obligations-seuils-risques).",
        "Pour vos premières semaines, suivez [les premiers pas en France](/articles/premiers-pas-france-etranger-banque-logement-caf-ameli).",
      ],
    },
  ],
  faq: [
    {
      question: "Comment obtenir un numéro fiscal quand on est étranger ?",
      reponse: "Adressez-vous à votre centre des Finances publiques, au guichet ou par courrier. Donnez votre état civil, une adresse postale et la copie d'une pièce d'identité. Les impôts vérifient votre identité, puis vous donnent vos identifiants pour ouvrir votre espace en ligne.",
    },
    {
      question: "Dois-je déclarer si je n'ai eu aucun revenu en France ?",
      reponse: "Oui, si vous résidez en France. Service-public indique que la déclaration est due même avec de faibles ressources, ou aucune. Vous recevez ensuite un avis de non-imposition. Ce papier est nécessaire pour certaines aides, par exemple l'aide au logement.",
    },
    {
      question: "Arrivée en France en 2026 : quand faire la première déclaration ?",
      reponse: "En 2027. Vous déclarez pendant la première campagne qui suit l'année de votre arrivée. Pour une installation en 2026, la déclaration commence en avril 2027. Elle porte sur vos revenus entre votre arrivée et le 31 décembre 2026.",
    },
  ],
  sources: [
    { titre: "Ministère de l'Économie : première déclaration de revenus, mode d'emploi (10 avril 2026)", url: "https://www.economie.gouv.fr/particuliers/impots-et-fiscalite/gerer-mon-impot-sur-le-revenu/premiere-declaration-de-revenus-mode-demploi", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : impôt sur le revenu, retour d'expatriation (F31443), vérifiée le 15/04/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31443", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : impôt sur le revenu, déclaration de revenus annuelle (F358), vérifiée le 20/11/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F358", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : quelles sanctions en cas de déclaration en retard ? (F34175), vérifiée le 05/06/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34175", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : naturalisation, justificatifs de revenus et d'impôts (F34746), vérifiée le 01/01/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34746", type: "officiel", luLe: "2026-12-27" },
  ],
  aLireAussi: [
    { slug: "declaration-impots-etranger-france-2026-obligations-seuils-risques", ancre: "Déclarer ses impôts quand on est étranger" },
    { slug: "titre-sejour-declaration-impots-etranger-droits-obligations-2026", ancre: "Titre de séjour et impôts" },
    { slug: "residance-fiscale-france-etranger-imposabilite-test-2026", ancre: "La résidence fiscale" },
  ],
};

export default article;
