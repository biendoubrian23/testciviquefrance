import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 (texte d'origine du 27/08/2026), puis réécrit en entier
 * par le robot éditorial le 26/12/2026 (`docs/seo/ROBOT.md`), au format court
 * et visuel, parce qu'il figurait sur la liste « à revérifier »
 * (`docs/seo/MOTS-CLES.md`) : la version migrée disait que les titres
 * « dispensés de CIR (passeport talent, étudiant, visiteur…) » n'avaient pas à
 * passer l'examen civique. Service-public dit le contraire (F39530 et F2231,
 * vérifiées le 18/12/2026) : seules trois cartes pluriannuelles en sont
 * exclues. La page donnait aussi une « pénalité de 180 € » sans source, des
 * délais d'examen et de rendez-vous non sourcés, et une rentrée de septembre
 * 2026 aujourd'hui passée : elle garde son adresse et donne désormais les
 * délais qui valent à chaque rentrée.
 * Sources lues le 26/12/2026 : service-public F2231 (vérifiée le 18/12/2026),
 * F39530 (vérifiée le 18/12/2026), F39 (vérifiée le 08/07/2026), F1865
 * (vérifiée le 19/11/2026).
 */
const article: Article = {
  slug: "rentree-septembre-2026-etrangers-france-calendrier-demarches-delais",
  titre: "Rentrée et titre de séjour : les 3 délais à ne pas rater (VLS-TS, renouvellement, examen civique)",
  titreSeo: "Rentrée étranger : 3 délais du titre de séjour",
  resume: "Valider son VLS-TS sous 3 mois, renouveler sa carte entre 4 et 2 mois avant la fin, l'examen civique : les délais de la rentrée, sourcés.",
  chapo: "À la rentrée, trois délais comptent pour votre séjour. Vous validez votre visa ==dans les 3 mois== après votre arrivée. Vous demandez le renouvellement de votre carte ==entre 4 et 2 mois== avant sa fin, sinon 180 € de plus. Et une première carte pluriannuelle demande l'examen civique.",
  publieLe: "2026-08-27",
  modifieLe: "2026-12-26",
  minutes: 5,
  theme: "Les délais de la rentrée pour les étrangers en France : validation du VLS-TS sous 3 mois, renouvellement du titre de séjour entre 4 et 2 mois avant sa fin, visa de régularisation de 180 €, examen civique pour une première carte pluriannuelle",
  motsCles: [
    "rentrée étranger titre de séjour",
    "valider vls-ts 3 mois",
    "renouvellement titre de séjour 4 mois 2 mois",
    "titre de séjour étudiant renouvellement délai",
    "visa de régularisation 180 euros",
    "examen civique carte pluriannuelle étudiant",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/rentree-bibliotheque-sorbonne.webp",
    alt: "La salle Saint-Jacques de la bibliothèque de la Sorbonne, avec ses longues tables de lecture, ses lampes vertes et son plafond peint",
    largeur: 1200,
    hauteur: 852,
    credit: "Zantastik, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Salle_Saint-Jacques_(Biblioth%C3%A8que_de_la_Sorbonne).jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quels délais surveiller à la rentrée ?",
    },
    {
      type: "p",
      texte: "Un titre de séjour est le document qui vous autorise à vivre en France. À la rentrée, beaucoup d'étudiants arrivent, et beaucoup de cartes arrivent à leur fin. Service-public ([F2231](https://www.service-public.gouv.fr/particuliers/vosdroits/F2231), vérifiée le 18/12/2026) fixe les délais à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "3 mois", libelle: "pour valider votre visa long séjour (VLS-TS) après l'arrivée" },
        { valeur: "4 à 2 mois", libelle: "avant la fin de votre carte : la fenêtre pour la renouveler" },
        { valeur: "180 €", libelle: "de plus si vous demandez le renouvellement en retard" },
      ],
      source: "[Service-public F2231](https://www.service-public.gouv.fr/particuliers/vosdroits/F2231), vérifiée le 18/12/2026, lue le 26/12/2026",
    },
    {
      type: "h2",
      texte: "Vous venez d'arriver : validez votre VLS-TS sous 3 mois",
    },
    {
      type: "p",
      texte: "Le VLS-TS (visa long séjour valant titre de séjour) sert de carte pendant la première année. Il faut le valider en ligne sur l'ANEF (le site du ministère pour les démarches des étrangers), dans les 3 mois suivant votre arrivée, et payer une taxe. Pour un étudiant, elle est de 100 € (F2231).",
    },
    {
      type: "etapes",
      titre: "Valider son VLS-TS, dans l'ordre",
      etapes: [
        { titre: "Notez la date d'arrivée", texte: "Le délai de 3 mois part de ce jour-là : gardez une preuve.", quand: "le jour de l'arrivée" },
        { titre: "Validez en ligne", texte: "Sur l'[ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/), avec votre visa et votre adresse en France.", quand: "sous 3 mois" },
        { titre: "Payez la taxe", texte: "100 € pour un VLS-TS étudiant, en timbre électronique.", quand: "pendant la validation" },
        { titre: "Gardez la confirmation", texte: "Elle prouve votre séjour régulier et vous laisse ressortir de l'espace Schengen." },
      ],
    },
    {
      type: "p",
      texte: "Le détail des taxes selon votre visa est dans notre guide [valider son VLS-TS](/articles/visa-long-sejour-vls-ts-validation-ofii-2026).",
    },
    {
      type: "h2",
      texte: "Votre carte arrive à sa fin : la fenêtre de 4 à 2 mois",
    },
    {
      type: "p",
      texte: "Vous demandez votre titre « au plus tôt 4 mois et au plus tard 2 mois avant la fin de validité » de votre visa ou de votre carte (F2231). Hors délai, vous payez en plus un visa de régularisation de 180 €, sauf force majeure ou visa encore valide. Voici la fenêtre pour une carte qui finit le 30 septembre :",
    },
    {
      type: "frise",
      titre: "Exemple : une carte valable jusqu'au 30 septembre",
      dates: [
        { date: "30 mai", texte: "Début de la fenêtre : vous pouvez déposer sur l'ANEF." },
        { date: "30 juillet", texte: "Fin de la fenêtre : déposez au plus tard ce jour-là.", fort: true },
        { date: "Après le 30 juillet", texte: "Demande hors délai : **180 €** de plus." },
        { date: "30 septembre", texte: "Fin de validité de la carte." },
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec une carte étudiant ou talent, vous n'aurez jamais l'examen civique à passer.",
          vrai: false,
          explication: "Faux. Une 1re carte pluriannuelle étudiant demande l'attestation de réussite (F2231). Seules 3 cartes pluriannuelles en sont exclues (F39530).",
        },
        {
          texte: "Vous pouvez demander le renouvellement 6 mois avant la fin de votre carte.",
          vrai: false,
          explication: "Non. La fenêtre s'ouvre 4 mois avant la fin, et se ferme 2 mois avant (F2231).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Première carte pluriannuelle : pensez à l'examen civique",
    },
    {
      type: "p",
      texte: "La carte de séjour pluriannuelle est une carte valable plusieurs années. Depuis le 1er janvier 2026, la première demande de cette carte ou d'une carte de résident (10 ans) exige la réussite à un examen civique ([F39530](https://www.service-public.gouv.fr/particuliers/vosdroits/F39530)). C'est un test de 40 questions sur la France et ses valeurs. Voici qui est concerné :",
    },
    {
      type: "comparaison",
      titre: "L'examen civique pour une carte pluriannuelle",
      colonnes: [
        {
          titre: "Concerné",
          ton: "vert",
          items: [
            "La 1re carte pluriannuelle, dont la carte étudiant et la carte talent.",
            "La 1re carte de résident, sauf exceptions.",
          ],
        },
        {
          titre: "Pas concerné",
          ton: "gris",
          items: [
            "Protection subsidiaire, apatride, et leur famille.",
            "Travailleur saisonnier.",
            "Le renouvellement d'une carte pluriannuelle.",
          ],
        },
      ],
      legende: "Source : service-public F39530, vérifiée le 18/12/2026, lue le 26/12/2026. Une dispense ou un aménagement existe pour raison de santé, sur certificat médical.",
    },
    {
      type: "appli",
      titre: "Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et pour les enfants, et la suite ?",
    },
    {
      type: "p",
      texte: "Pour l'école primaire, l'inscription se fait d'abord à la mairie, puis à l'école, avec le certificat de la mairie et un document qui prouve les vaccinations obligatoires ([F1865](https://www.service-public.gouv.fr/particuliers/vosdroits/F1865)). Si vous déménagez à la rentrée, déclarez votre [changement d'adresse](/articles/changement-adresse-titre-de-sejour) sur l'ANEF.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Notez dans votre agenda la date de fin de votre carte, avec un rappel 4 mois avant.",
        "Gardez la confirmation de validation de votre VLS-TS.",
        "Lisez notre guide du [renouvellement du titre de séjour](/articles/renouvellement-titre-sejour-2026-anef-prefecture-documents-delais) avant de déposer.",
        "Pour la carte talent ou étudiant, voyez ce que dit service-public de [l'examen civique](/articles/passeport-talent-etudiant-visiteur-non-soumis-examen-civique-2026-cir).",
      ],
    },
  ],
  faq: [
    {
      question: "Que se passe-t-il si je ne valide pas mon VLS-TS dans les 3 mois ?",
      reponse: "Selon service-public (F2231), c'est la validation qui vous met en séjour régulier et vous permet de franchir à nouveau la frontière de l'espace Schengen. Si le délai est passé, ne restez pas sans rien faire : contactez vite la préfecture (le service de l'État dans le département) ou une association d'aide aux étrangers.",
    },
    {
      question: "Quand demander le renouvellement d'un titre de séjour étudiant ?",
      reponse: "Au plus tôt 4 mois et au plus tard 2 mois avant la fin de validité de votre visa ou de votre carte, uniquement en ligne sur l'ANEF. Vous recevez aussitôt une attestation de dépôt, qui ne prouve pas à elle seule votre séjour régulier. Hors délai, il faut payer en plus un visa de régularisation de 180 € (F2231, vérifiée le 18/12/2026).",
    },
    {
      question: "Un étudiant étranger doit-il passer l'examen civique ?",
      reponse: "Oui pour une première carte de séjour pluriannuelle étudiant : service-public demande l'attestation de réussite à l'examen civique mention « carte de séjour pluriannuelle ». Non pour la carte d'un an, ni pour le renouvellement d'une carte pluriannuelle (F2231 et F39530, vérifiées le 18/12/2026).",
    },
  ],
  sources: [
    {
      titre: "Service-public : étudiant étranger en France, visa de long séjour ou titre de séjour (F2231, vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Service-public : carte de séjour pluriannuelle et carte de résident, comment passer l'examen civique ? (F39530, vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Service-public : quels titres de séjour pour rester en France plus de 3 mois ? (F39, vérifiée le 08/07/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Service-public : inscrire son enfant à l'école primaire (F1865, vérifiée le 19/11/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1865",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "ANEF : Administration numérique des étrangers en France",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/",
      type: "officiel",
      luLe: "2026-12-26",
    },
  ],
};

export default article;
