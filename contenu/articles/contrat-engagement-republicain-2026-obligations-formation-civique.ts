import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse, puis réécrit en entier par le
 * robot éditorial le 24/12/2026 (liste « à revérifier » de
 * `docs/seo/MOTS-CLES.md`), au format court et visuel. La version migrée
 * confondait le contrat d'engagement au respect des principes de la
 * République (CESEDA, L. 412-7, loi du 26/01/2024) avec le contrat
 * d'intégration républicaine (CIR) et avec le contrat des associations (loi du
 * 24/08/2021) ; elle donnait une formation civique de « 4 jours (28 heures) »
 * (F17048 : 4 sessions, 24 heures), des dispenses du CIR pour les étudiants et
 * les « passeports talent de courte durée » qu'aucune source officielle ne
 * donne, un examen « à la fin du CIR » et un titre « renouvelé pour 1 an » en
 * cas d'échec, sans source.
 * Sources lues le 24/12/2026 : CESEDA, articles L. 412-7 à L. 412-10
 * (Légifrance) ; service-public F17048 (vérifiée le 26/06/2026).
 */
const article: Article = {
  slug: "contrat-engagement-republicain-2026-obligations-formation-civique",
  titre: "Contrat d'engagement républicain : ce que vous signez en demandant un titre de séjour, et ce que vous risquez",
  titreSeo: "Contrat d'engagement républicain : vos obligations",
  resume: "Le contrat d'engagement au respect des principes de la République : ce qu'il contient, qui le signe, ce qu'il risque, et sa différence avec le CIR.",
  chapo: "Depuis le 28 janvier 2024, tout étranger qui demande un titre de séjour s'engage à ==respecter les principes de la République== : c'est le contrat d'engagement républicain. Le refuser empêche d'obtenir un titre. Il ne faut pas le confondre avec le contrat d'intégration républicaine, qui comprend la formation civique.",
  publieLe: "2026-03-30",
  modifieLe: "2026-12-24",
  minutes: 4,
  theme: "Le contrat d'engagement au respect des principes de la République (CESEDA, L. 412-7 à L. 412-10) : contenu, personnes concernées, conséquences d'un manquement, et différence avec le contrat d'intégration républicaine",
  motsCles: [
    "contrat d'engagement républicain",
    "contrat d'engagement au respect des principes de la république",
    "contrat engagement républicain titre de séjour",
    "L. 412-7 CESEDA",
    "différence CIR contrat d'engagement",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/devise-liberte-egalite-fraternite.webp",
    alt: "La façade en pierre de l'hôtel de ville de Vernon, avec les mots Liberté, Égalité, Fraternité gravés au-dessus des fenêtres et un drapeau français au balcon",
    largeur: 1024,
    hauteur: 768,
    credit: "ell brown, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/39415781@N06/3713429996",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que le contrat d'engagement républicain ?",
    },
    {
      type: "p",
      texte: "C'est un engagement prévu par le CESEDA, le code qui regroupe les règles sur le séjour des étrangers. L'étranger qui demande un titre de séjour s'engage à respecter les grands principes de la République ([article L. 412-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049055586/)). Cette règle vient de la loi du 26 janvier 2024 et s'applique depuis le 28 janvier 2024.",
    },
    {
      type: "p",
      texte: "On le confond souvent avec le contrat d'intégration républicaine (le CIR), signé avec l'Office français de l'immigration et de l'intégration (l'OFII). Ce sont deux choses différentes :",
    },
    {
      type: "comparaison",
      titre: "Deux contrats à ne pas confondre",
      colonnes: [
        {
          titre: "Contrat d'engagement républicain",
          ton: "bleu",
          items: [
            "Pour tout étranger qui demande un titre de séjour.",
            "Un engagement à respecter des principes.",
            "Pas de formation attachée.",
            "CESEDA, L. 412-7 à L. 412-10.",
          ],
        },
        {
          titre: "Contrat d'intégration républicaine (CIR)",
          ton: "violet",
          items: [
            "Pour l'étranger admis pour la première fois à s'installer durablement.",
            "Signé à l'OFII, pour 1 an.",
            "Formation civique et, si besoin, cours de français.",
            "Service-public, fiche F17048.",
          ],
        },
      ],
      legende: "Sources : CESEDA, articles L. 412-7 à L. 412-10 (Légifrance) et service-public, F17048 (vérifiée le 26/06/2026), lus le 24/12/2026.",
    },
    {
      type: "p",
      texte: "Voici ce que vous vous engagez à respecter, mot pour mot dans la loi :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "la liberté personnelle, la liberté d'expression et de conscience ;",
        "l'égalité entre les femmes et les hommes ;",
        "la dignité de la personne humaine ;",
        "la devise et les symboles de la République ;",
        "l'intégrité du territoire, définie par les frontières nationales ;",
        "ne pas invoquer vos croyances pour échapper aux règles communes des services publics.",
      ],
    },
    {
      type: "h2",
      texte: "Que se passe-t-il en cas de manquement ?",
    },
    {
      type: "p",
      texte: "La loi ne vise pas une simple maladresse. Un manquement, ce sont des actes **délibérés**, qui portent une **atteinte grave** à ces principes et qui troublent l'ordre public ([L. 412-8](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049055586/)). Voici ce que la préfecture peut décider :",
    },
    {
      type: "etapes",
      titre: "Ce que prévoit la loi, du plus simple au plus lourd",
      etapes: [
        { titre: "Refus de délivrer", texte: "Aucun titre pour qui refuse de souscrire le contrat, ou ne le respecte manifestement pas.", quand: "L. 412-8" },
        { titre: "Refus de renouveler", texte: "La carte peut ne pas être renouvelée après un manquement.", quand: "L. 412-9" },
        { titre: "Retrait", texte: "Le titre en cours peut être retiré.", quand: "L. 412-9" },
        { titre: "Garanties pour les cartes longues", texte: "Carte pluriannuelle ou de résident : gravité, répétition et durée du séjour comptent, après avis de la commission du titre de séjour.", quand: "L. 412-10" },
      ],
    },
    {
      type: "p",
      texte: "La loi interdit aussi ce refus ou ce retrait pour certaines personnes, protégées par d'autres articles du CESEDA (L. 412-10). Pour une situation personnelle, adressez-vous à la préfecture, à un avocat ou à une association d'aide aux étrangers.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le contrat d'engagement et la formation civique, c'est la même chose.",
          vrai: false,
          explication: "Non. La formation civique fait partie du CIR, signé à l'OFII (F17048). Le contrat d'engagement est un engagement à part (L. 412-7).",
        },
        {
          texte: "Un retard ou une erreur dans un dossier suffit à être en manquement.",
          vrai: false,
          explication: "Non. La loi parle d'actes délibérés, d'atteinte grave aux principes et de trouble à l'ordre public (L. 412-8).",
        },
        {
          texte: "Refuser de souscrire le contrat empêche d'obtenir un titre de séjour.",
          vrai: true,
          explication: "Oui. Aucun document de séjour ne peut être délivré à qui refuse de le souscrire (L. 412-8).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Et le CIR, la formation civique et l'examen ?",
    },
    {
      type: "p",
      texte: "Si vous signez un CIR, vous suivez une formation civique obligatoire. Depuis le 1er janvier 2026, il faut aussi réussir l'examen civique pour obtenir une première carte de séjour pluriannuelle ou une carte de résident ([F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048)). Les chiffres à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1 an", libelle: "durée du CIR, prolongeable d'1 an au plus" },
        { valeur: "24 heures", libelle: "de formation civique, en 4 sessions (12 heures à Mayotte)" },
        { valeur: "40", libelle: "questions à l'examen civique" },
        { valeur: "80 %", libelle: "de bonnes réponses pour réussir, soit 32" },
      ],
      source: "[Service-public, F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048) (vérifiée le 26/06/2026), lue le 24/12/2026",
    },
    {
      type: "appli",
      titre: "Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les principes de la République.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "Le retrait d'une carte pour d'autres motifs est expliqué dans notre page sur le [retrait du titre de séjour](/articles/retrait-titre-de-sejour). Les principes du contrat sont détaillés dans nos pages sur [la laïcité](/articles/laicite-definition), [l'égalité entre les femmes et les hommes](/articles/egalite-femmes-hommes) et [la devise de la République](/articles/valeurs-republique-francaise-liberte-egalite-fraternite). Pour la formation, voyez [le site officiel de la formation civique](/articles/formation-civique-site-officiel).",
    },
  ],
  faq: [
    {
      question: "Qu'est-ce que le contrat d'engagement républicain ?",
      reponse: "C'est l'engagement que prend tout étranger qui demande un titre de séjour. Il promet de respecter la liberté d'expression et de conscience, l'égalité entre les femmes et les hommes, la dignité humaine, la devise et les symboles de la République. La règle est en vigueur depuis le 28 janvier 2024 (CESEDA, article L. 412-7).",
    },
    {
      question: "Le contrat d'engagement républicain est-il obligatoire ?",
      reponse: "Oui. Aucun document de séjour ne peut être délivré à un étranger qui refuse de souscrire ce contrat (CESEDA, article L. 412-8). C'est la même chose si son comportement montre qu'il n'en respecte pas les obligations. Il concerne toute demande de titre de séjour, pas seulement la première.",
    },
    {
      question: "Quelle est la différence entre le contrat d'engagement et le CIR ?",
      reponse: "Le contrat d'engagement est un engagement à respecter des principes, pour toute demande de titre. Le CIR est signé à l'OFII par l'étranger qui s'installe durablement pour la première fois. Il dure 1 an et comprend une formation civique de 24 heures et, si besoin, des cours de français (F17048).",
    },
  ],
  sources: [
    {
      titre: "Légifrance : CESEDA, articles L. 412-7 à L. 412-10 (contrat d'engagement au respect des principes de la République)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049055586/",
      type: "juridique",
      luLe: "2026-12-24",
    },
    {
      titre: "Service-public : contrat d'intégration républicaine (CIR), fiche F17048 (vérifiée le 26 juin 2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17048",
      type: "officiel",
      luLe: "2026-12-24",
    },
  ],
};

export default article;
