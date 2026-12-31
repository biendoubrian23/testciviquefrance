import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 29/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Règle des 24 heures : décret n° 2026-1287 du 26/12/2026
 * (SFHS2621480D), JORF n° 0303 du 29/12/2026, lu en entier dans l'archive open
 * data de la DILA (`JORF_20261229-010411.tar.gz`, JORFTEXT000055364790,
 * articles 1 à 5 et notice). Il réécrit D. 512-1 (liste des titres), modifie
 * D. 512-2 (papiers des enfants) et réécrit D. 821-8 (AAH) du code de la
 * sécurité sociale. Entrée en vigueur : le lendemain de la publication
 * (notice), soit le 30/12/2026.
 * Versions d'avant lues sur Légifrance le 29/12/2026 : D. 512-1 et D. 512-2
 * (en vigueur depuis le 01/05/2021), D. 821-8 (2008), L. 512-2, L. 821-1 ;
 * CESEDA L. 414-11 ; CCH L. 822-2. Service-public F2787 (vérifiée le
 * 16/10/2026) donne encore l'ancienne liste.
 * Prudence : le décret ne cite pas les aides au logement (L. 822-2 du CCH
 * renvoie à L. 512-2), ni le RSA, ni la prime d'activité ; l'alinéa sur le
 * changement de motif n'est pas repris pour l'AAH.
 */
const article: Article = {
  slug: "caf-titre-de-sejour-documents-acceptes",
  titre: "Titre de séjour en renouvellement : la CAF doit accepter l'attestation de l'ANEF à partir du 30 décembre",
  titreSeo: "CAF et titre de séjour : les papiers acceptés",
  resume: "Un décret du 26 décembre 2026 change la liste des titres de séjour acceptés par la CAF. L'attestation de l'ANEF y entre. Les papiers valables, cas par cas.",
  chapo: "Votre titre de séjour est en renouvellement sur l'ANEF, le site officiel des demandes ? À partir du ==30 décembre 2026==, l'attestation de prolongation d'instruction prouve votre séjour régulier auprès de la CAF. Un décret (un texte du gouvernement) l'ajoute à la liste, pour les prestations familiales et l'allocation aux adultes handicapés (AAH). Une première demande, elle, ne suffit toujours pas, sauf exceptions.",
  publieLe: "2026-12-29",
  modifieLe: "2026-12-29",
  minutes: 5,
  theme: "Les titres de séjour et documents acceptés pour les prestations familiales et l'AAH, après le décret n° 2026-1287 du 26 décembre 2026",
  motsCles: [
    "caf titre de séjour",
    "attestation de prolongation d'instruction caf",
    "caf renouvellement titre de séjour",
    "prestations familiales étrangers titre de séjour",
    "décret 2026-1287",
    "article d512-1 code de la sécurité sociale",
    "aah étranger titre de séjour",
    "récépissé titre de séjour caf",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/aides-sociales-etrangers-caf.webp",
    alt: "La façade vitrée d'un bâtiment de la Caisse d'allocations familiales à Paris, avec le sigle CAF en lettres bleues",
    largeur: 1200,
    hauteur: 900,
    credit: "Fabio Gargano, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:CAF_(Caisse_d%27Allocations_Familiales),_Paris_15.JPG",
    position: "50% 30%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qui change le 30 décembre ?",
    },
    {
      type: "p",
      texte: "Les prestations familiales sont les aides versées pour les enfants, souvent par la CAF (la caisse d'allocations familiales). Un parent étranger non européen doit prouver son séjour régulier avec un papier d'une liste officielle. Le [décret du 26 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055364790) réécrit cette liste.",
    },
    {
      type: "comparaison",
      titre: "La liste de la CAF, avant et après",
      colonnes: [
        {
          titre: "Jusqu'au 29 décembre",
          ton: "gris",
          items: [
            "Récépissé de renouvellement (le papier provisoire de la préfecture).",
            "Aucune attestation de l'ANEF.",
            "Carte pluriannuelle : pas citée.",
          ],
        },
        {
          titre: "Ajouté le 30 décembre",
          ton: "vert",
          items: [
            "Attestation de prolongation d'instruction d'un renouvellement.",
            "Attestation de décision favorable.",
            "Carte pluriannuelle, sauf « travailleur saisonnier ».",
            "Titres « accord de retrait » des Britanniques.",
          ],
        },
        {
          titre: "Retiré",
          ton: "rouge",
          items: [
            "Carte « compétences et talents » (ancien nom).",
            "Livret spécial, livret ou carnet de circulation.",
          ],
        },
      ],
      legende: "Source : code de la sécurité sociale, article D. 512-1, version de 2021 et version du décret n° 2026-1287, lues le 29/12/2026.",
    },
    {
      type: "p",
      texte: "L'attestation de l'ANEF remplace souvent le récépissé. Le 5 mai 2026, le Conseil d'État (le juge le plus élevé pour l'administration) avait jugé son absence de la liste illégale ([décision n° 502860](https://www.conseil-etat.fr/site/Media/actualites/documents/2026/mai-2026/502860.pdf), point 38).",
    },
    {
      type: "h2",
      texte: "Votre papier est-il accepté ?",
    },
    {
      type: "p",
      texte: "Tout dépend de votre demande : un renouvellement ou une première carte. Le papier doit être ==en cours de validité==.",
    },
    {
      type: "tableau",
      entetes: ["Votre papier", "Prestations familiales", "AAH"],
      lignes: [
        ["Carte de séjour temporaire, pluriannuelle ou de résident", "Oui, sauf « travailleur saisonnier »", "Oui, sauf « travailleur saisonnier »"],
        ["Visa long séjour valant titre de séjour (VLS-TS), validé en ligne", "Oui", "Oui"],
        ["Récépissé ou attestation de prolongation d'un **renouvellement**", "Oui", "Oui"],
        ["Attestation de décision favorable", "Oui", "Oui"],
        ["Autorisation provisoire de séjour de plus de 3 mois", "Oui", "Non"],
        ["Première demande d'un réfugié, d'un protégé subsidiaire ou d'un apatride", "Oui", "Oui"],
        ["Première demande, autres cas", "Non, sauf changement de motif", "Pas dans la liste"],
      ],
      legende: "Source : décret n° 2026-1287, articles 1er et 3. Les autres titres (Algériens, Andorrans, Monégasques, famille d'Européens) sont dans le texte.",
    },
    {
      type: "encadre",
      titre: "Vous changez de motif ? Vos droits continuent",
      texte: "Exemple : vous passez d'une carte « étudiant » à une carte « salarié » au moment du renouvellement. L'administration parle alors de première demande. Le décret le prévoit : ce récépissé ou cette attestation ==continue d'ouvrir droit== aux prestations familiales, si la carte demandée est sur la liste.",
      ton: "vert",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La confirmation de dépôt de l'ANEF suffit à la CAF.",
          vrai: false,
          explication: "Elle ne prouve pas un séjour régulier (F36206). Il faut l'attestation de prolongation d'instruction.",
        },
        {
          texte: "Un papier retiré de la liste fait perdre les prestations familiales dès le 30 décembre.",
          vrai: false,
          explication: "S'il vous ouvrait des droits, ils peuvent continuer jusqu'à la date de fin du papier (article 4 du décret).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Et pour les papiers des enfants ?",
    },
    {
      type: "p",
      texte: "Il faut parfois prouver la situation des enfants, par exemple leur naissance en France. Le décret ne le demande plus qu'aux parents dont la carte ne permet pas de travailler. Ce sont surtout les cartes « visiteur », « stagiaire » et « retraité » ([article L. 414-11 du CESEDA](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776817), le code des étrangers).",
    },
    {
      type: "h2",
      texte: "Que faire si la CAF refuse votre attestation ?",
    },
    {
      type: "p",
      texte: "La fiche officielle [F2787](https://www.service-public.gouv.fr/particuliers/vosdroits/F2787) donne encore l'ancienne liste. Votre caisse aussi, peut-être. Gardez la référence du texte.",
    },
    {
      type: "etapes",
      titre: "Si vos droits sont bloqués",
      etapes: [
        { titre: "Téléchargez l'attestation", texte: "Dans votre espace ANEF, avec sa date de fin." },
        { titre: "Envoyez-la à la CAF", texte: "Joignez votre ancien titre." },
        { titre: "Citez le texte", texte: "Décret n° 2026-1287, article D. 512-1, point 12." },
        { titre: "Demandez une réponse écrite", texte: "Elle sert si vous contestez.", quand: "en cas de refus" },
      ],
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
      texte: "Quelles aides ne sont pas dans ce décret ?",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "**RSA et prime d'activité** : [d'autres conditions](/articles/aides-sociales-etrangers-france-2026-caf-rsa-apl-prime-activite), souvent 5 ans de titre.",
        "**Aides au logement** : le décret ne les cite pas. Interrogez votre CAF.",
        "**Soins** : la Sécurité sociale a [sa propre liste](/articles/attestation-prolongation-instruction-securite-sociale).",
        "**Enfant né à l'étranger** : [quand une preuve est demandée](/articles/caf-enfant-ne-a-l-etranger).",
        "**Un an de résidence** : [cette autre règle](/articles/allocations-familiales-etrangers-delai-un-an) est dans la loi, mais elle attend un décret.",
      ],
    },
    {
      type: "p",
      texte: "À Mayotte, les règles peuvent différer : demandez à votre caisse. Pour un cas précis, une association comme La Cimade peut vous aider.",
    },
  ],
  faq: [
    {
      question: "La CAF accepte-t-elle l'attestation de prolongation d'instruction ?",
      reponse: "Oui, à partir du 30 décembre 2026, pour le renouvellement d'un titre de la liste. Le décret n° 2026-1287 l'ajoute pour les prestations familiales et l'AAH. Pour une première demande, elle ne compte que pour les réfugiés, les protégés subsidiaires et les apatrides, ou en cas de changement de motif.",
    },
    {
      question: "Peut-on toucher la CAF avec un récépissé de première demande ?",
      reponse: "En général non, pour les prestations familiales. Le décret prévoit deux exceptions. La première : la demande d'une personne réfugiée, protégée subsidiaire ou apatride. La seconde : une demande pour un autre motif au moment du renouvellement, quand vos droits étaient déjà ouverts.",
    },
    {
      question: "La CAF peut-elle arrêter les aides si le titre de séjour expire ?",
      reponse: "Oui, si vous n'avez aucun papier valable de la liste. Un titre expiré ne suffit pas seul. Pendant un renouvellement, envoyez vite à la CAF votre récépissé ou votre attestation de prolongation d'instruction, puis chaque nouvelle attestation, car elle dure 3 mois au plus.",
    },
  ],
  sources: [
    { titre: "Journal officiel du 29/12/2026 : décret n° 2026-1287 du 26 décembre 2026 relatif aux titres de séjour requis pour le bénéfice des prestations familiales et de l'allocation aux adultes handicapés", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055364790", type: "officiel", luLe: "2026-12-29" },
    { titre: "Légifrance : code de la sécurité sociale, articles D. 512-1 et D. 512-2 (version en vigueur jusqu'au 29/12/2026)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006073189/LEGISCTA000006126858/", type: "officiel", luLe: "2026-12-29" },
    { titre: "Légifrance : code de la sécurité sociale, article L. 512-2 (étrangers et prestations familiales)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042920150", type: "officiel", luLe: "2026-12-29" },
    { titre: "Légifrance : CESEDA, article L. 414-11 (cartes qui ne permettent pas de travailler)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776817", type: "officiel", luLe: "2026-12-29" },
    { titre: "Conseil d'État, décision n° 502860 du 5 mai 2026 (points 37 et 38)", url: "https://www.conseil-etat.fr/site/Media/actualites/documents/2026/mai-2026/502860.pdf", type: "juridique", luLe: "2026-12-29" },
    { titre: "Service-public : prestations familiales d'un étranger en France (F2787, vérifiée le 16/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2787", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : attestations de demande de titre de séjour (F36206, vérifiée le 16/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36206", type: "officiel", luLe: "2026-12-29" },
  ],
};

export default article;
