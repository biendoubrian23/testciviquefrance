import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 07/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0285 du 06/12 :
 * aucun texte sur nos sujets ; flux officiels : rien sur 7 jours). Famille
 * guides pratiques permanents (1 sur les dix dernières publications une fois
 * `carte-sejour-vie-privee-et-familiale` sortie de la fenêtre).
 * Requête visée : « retrait titre de séjour » (1 k à 10 k recherches par mois,
 * + 900 % sur trois mois ; Planificateur de mots clés, France, mesure du
 * 17/11/2026, `docs/seo/VOLUMES.md`). Distinct de `refus-titre-sejour-oqtf-…`
 * (le refus) et de `gta-6-casier-judiciaire-titre-de-sejour` (le casier).
 * Sources lues le 07/12/2026 : Légifrance, CESEDA L. 432-4, L. 432-5,
 * L. 432-5-1, L. 432-6, L. 432-7, L. 432-10, L. 432-12, L. 432-13, L. 412-9,
 * L. 412-10, L. 611-1, R. 911-1 ; CRPA L. 121-1, L. 121-2, L. 122-1 ;
 * service-public F11892 et F18362. Non écrit faute de lecture : le délai de
 * recours sans OQTF, les cas de rupture de la vie commune et d'absence.
 */
const article: Article = {
  slug: "retrait-titre-de-sejour",
  titre: "Retrait du titre de séjour : dans quels cas la préfecture peut-elle vous le reprendre ?",
  titreSeo: "Retrait du titre de séjour : les cas et vos droits",
  resume: "Retrait du titre de séjour : les cas prévus par le CESEDA, le droit de vous expliquer avant la décision, et le délai d'un mois pour contester avec une OQTF.",
  chapo: "La préfecture peut retirer un titre de séjour encore valide, mais seulement dans des cas fixés par la loi. Par exemple : menace pour l'ordre public, fraude, certaines infractions. Le retrait n'est ==jamais automatique== : en général, vous pouvez vous expliquer avant la décision, puis la contester.",
  publieLe: "2026-12-07",
  modifieLe: "2026-12-14",
  minutes: 4,
  theme: "Le retrait d'un titre de séjour en cours de validité : les cas prévus par le CESEDA, la procédure contradictoire, l'OQTF et le recours",
  motsCles: [
    "retrait titre de séjour",
    "retrait carte de séjour",
    "retrait carte de résident",
    "retrait titre de séjour ordre public",
    "retrait titre de séjour recours",
    "préfecture retire titre de séjour",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/retrait-titre-sejour-prefecture.webp",
    alt: "Façade de la préfecture de la Savoie à Chambéry, avec son perron, un drapeau français et un jardin à la française devant",
    largeur: 1200,
    hauteur: 900,
    credit: "Florian Pépellin, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_la_Savoie.JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qu'un retrait de titre de séjour ?",
    },
    {
      type: "p",
      texte: "Le titre de séjour, c'est la carte qui vous autorise à vivre en France. Le retrait, c'est la décision de la préfecture (l'État dans le département) de vous la reprendre ==avant sa date de fin==. Les cas sont écrits dans le CESEDA, le code du séjour des étrangers. La carte de résident (10 ans) est la mieux protégée.",
    },
    {
      type: "p",
      texte: "Pour l'ordre public, la loi ne demande pas la même chose selon votre carte ([CESEDA, article L. 432-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059485)) :",
    },
    {
      type: "comparaison",
      titre: "Le seuil de l'ordre public selon la carte",
      colonnes: [
        { titre: "Carte temporaire ou pluriannuelle", ton: "ambre", items: ["Retrait possible pour une **menace pour l'ordre public**.", "Par une décision motivée."] },
        { titre: "Carte de résident", ton: "bleu", items: ["Retrait possible seulement pour une **menace grave** pour l'ordre public.", "Par une décision motivée."] },
      ],
      legende: "Source : Légifrance, CESEDA L. 432-4, en vigueur depuis le 28/01/2024, lu le 07/12/2026.",
    },
    {
      type: "h2",
      texte: "Dans quels cas la préfecture peut-elle le retirer ?",
    },
    {
      type: "p",
      texte: "Voici les principaux cas prévus par le CESEDA. Dans presque tous, la loi dit que la carte « peut » être retirée : la préfecture regarde chaque situation.",
    },
    {
      type: "tableau",
      entetes: ["Situation", "Cartes visées", "Article"],
      lignes: [
        ["Vous ne remplissez plus une condition de votre carte, ou ne répondez pas aux convocations", "Toutes", "[L. 432-5](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051562081)"],
        ["Faux document ou fraude", "Temporaire, pluriannuelle", "[L. 432-5-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049043206)"],
        ["Certaines infractions (drogue, traite, proxénétisme…)", "Temporaire, pluriannuelle", "[L. 432-6](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776390)"],
        ["Travail sans autorisation, ou emploi d'un étranger sans autorisation", "Temporaire, pluriannuelle", "[L. 432-7](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776388)"],
        ["Manquement grave au contrat d'engagement à respecter les principes de la République", "Toutes", "[L. 412-9](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049055586/)"],
        ["Polygamie, ou violences ayant mutilé un enfant de moins de 15 ans", "Carte de résident (retrait obligatoire)", "[L. 432-10](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776382)"],
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Une condamnation entraîne toujours le retrait de votre carte.",
          vrai: false,
          explication: "Le CESEDA dit « peut être retirée » : la préfecture apprécie chaque cas, et doit motiver sa décision.",
        },
        {
          texte: "Au chômage sans l'avoir choisi, vous perdez votre carte de salarié.",
          vrai: false,
          explication: "L. 432-5 : la condition de travail n'est pas considérée comme perdue pour un étranger « involontairement privé d'emploi ».",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment se passe la procédure, et que faire ?",
    },
    {
      type: "p",
      texte: "Avant la décision, la préfecture doit en principe vous laisser vous expliquer. C'est la procédure contradictoire ([CRPA, articles L. 121-1 et L. 122-1](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000031366350/LEGISCTA000031367418/)). L'exception : quand cela compromettrait l'ordre public (L. 121-2). Le retrait peut ensuite être suivi d'une OQTF, l'obligation de quitter le territoire français ([L. 611-1, 3°](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578)).",
    },
    {
      type: "etapes",
      titre: "Les étapes d'un retrait",
      etapes: [
        { titre: "La lettre de la préfecture", texte: "Elle annonce qu'elle envisage de retirer votre carte, et pourquoi." },
        { titre: "Vos observations", texte: "Répondez **par écrit**, ou à l'oral si vous le demandez, avec un conseil si vous voulez.", quand: "dans le délai indiqué" },
        { titre: "La décision motivée", texte: "Elle dit les raisons du retrait, et parfois l'OQTF." },
        { titre: "Le recours au tribunal", texte: "Avec une OQTF : ==1 mois== après la notification.", quand: "R. 911-1 du CESEDA" },
      ],
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Un recours gracieux auprès du préfet ne prolonge pas le délai d'un mois pour saisir le tribunal ([R. 911-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054213317) ; [F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362)).",
        "Si vous êtes assigné à résidence ou placé en rétention, les délais sont bien plus courts : 7 jours ou 48 heures (F18362).",
      ],
    },
    {
      type: "appli",
      titre: "Votre carte de résident se gagne aussi par l'examen civique : préparez-le tôt",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les principes de la République.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Carte de résident : quelles protections ?",
    },
    {
      type: "p",
      texte: "Votre carte de résident est retirée pour menace grave à l'ordre public ? La préfecture ne peut pas vous délivrer d'OQTF sur ce fondement. Si vous êtes protégé contre l'expulsion, vous recevez de droit une [autorisation provisoire de séjour](/articles/autorisation-provisoire-de-sejour), un titre temporaire ([L. 432-12](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059481)).",
    },
    {
      type: "p",
      texte: "Chaque dossier est différent : faites-vous aider par un avocat, une association comme La Cimade, ou le [Défenseur des droits](/articles/defenseur-des-droits). Pour aller plus loin, lisez nos articles sur [la commission du titre de séjour](/articles/commission-titre-de-sejour), [le casier judiciaire et le titre de séjour](/articles/gta-6-casier-judiciaire-titre-de-sejour) et [le refus de titre et l'OQTF](/articles/refus-titre-sejour-oqtf-recours-2026-guide-etrangers-france).",
    },
  ],
  faq: [
    {
      question: "Quand la préfecture peut-elle retirer un titre de séjour ?",
      reponse: "Seulement dans les cas prévus par le CESEDA. Par exemple : menace pour l'ordre public (grave pour une carte de résident), fraude, certaines infractions, travail sans autorisation. Ou encore des conditions de la carte qui ne sont plus remplies. La décision doit être motivée.",
    },
    {
      question: "Peut-on contester un retrait de titre de séjour ?",
      reponse: "Oui, devant le tribunal administratif. Si le retrait est accompagné d'une OQTF, le délai est d'un mois après la notification (CESEDA, R. 911-1). Un recours gracieux ne prolonge pas ce délai. Faites-vous aider tôt par un avocat ou une association.",
    },
    {
      question: "La préfecture doit-elle prévenir avant de retirer une carte de séjour ?",
      reponse: "En principe oui. Le CESEDA (L. 432-5) et le code des relations avec l'administration prévoient que vous puissiez présenter vos observations, par écrit ou à l'oral, avant la décision. L'exception : quand cette procédure compromettrait l'ordre public.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : CESEDA, article L. 432-4 (retrait pour menace à l'ordre public, en vigueur depuis le 28/01/2024)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059485",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, article L. 432-5 (conditions plus remplies, observations préalables, en vigueur depuis le 03/05/2025)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051562081",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, articles L. 432-5-1, L. 432-6, L. 432-7 et L. 432-10 (fraude, infractions, travail, carte de résident)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049043206",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, article L. 432-12 (protection du titulaire d'une carte de résident, en vigueur depuis le 28/01/2024)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059481",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, articles L. 412-7 à L. 412-10 (contrat d'engagement à respecter les principes de la République)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000049055586/",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, article L. 611-1 (OQTF après retrait d'un titre, 3°)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, article L. 911-1 (recours contre les décisions d'éloignement)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049997",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : CESEDA, article R. 911-1 (recours d'un mois contre l'OQTF, en vigueur depuis le 08/06/2026, décret n° 2026-455)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054213317",
      type: "juridique",
      luLe: "2026-12-12",
    },
    {
      titre: "Légifrance : code des relations entre le public et l'administration, articles L. 121-1, L. 121-2 et L. 122-1 (procédure contradictoire)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000031366350/LEGISCTA000031367418/",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Service-public : Un étranger peut-il se faire retirer son titre de séjour en cours de validité ? (F11892, vérifiée le 16/08/2024)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11892",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Service-public : Obligation de quitter le territoire français (F18362, vérifiée le 13/11/2024)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18362",
      type: "officiel",
      luLe: "2026-12-07",
    },
  ],
};

export default article;
