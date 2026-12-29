import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 28/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de texte au Journal officiel sur nos sujets ce jour.
 * Famille guides pratiques permanents. Requête visée : « autorisation
 * provisoire de séjour » (1 k à 10 k recherches par mois, Planificateur,
 * France, mesure du 27/12/2026, `docs/seo/VOLUMES.md`).
 * Sources lues le 28/12/2026 : CESEDA (L. 411-1, L. 411-2, L. 425-4,
 * L. 425-10, L. 426-21, L. 432-12, L. 436-1, L. 581-3, R. 426-9 à R. 426-11,
 * R. 432-2, R. 581-4), décision (UE) 2026/1912, F17336, F17335, F17319,
 * F15763, F39530, F11166, A18881.
 * ⚠️ F17336 et F17335 (vérifiées le 01/05/2026) écrivent encore « 4 mois »
 * pour le refus par silence ; R. 432-2 dit 90 jours depuis le 30/10/2026.
 */
const article: Article = {
  slug: "autorisation-provisoire-de-sejour",
  titre: "Autorisation provisoire de séjour (APS) : pouvez-vous travailler, et combien de temps dure-t-elle ?",
  titreSeo: "Autorisation provisoire de séjour (APS) : droits",
  resume: "APS : qui peut l'obtenir, combien de temps elle dure, si elle permet de travailler et combien elle coûte. Les cas prévus par la loi, un par un.",
  chapo: "L'autorisation provisoire de séjour (APS) est un document court, souvent de ==6 mois==, réservé à quelques situations prévues par la loi. Elle permet de travailler dans la plupart des cas, mais pas dans tous. Et ce n'est pas un récépissé, le papier qui prouve qu'une demande est en cours.",
  publieLe: "2026-12-28",
  modifieLe: "2026-12-28",
  minutes: 5,
  theme: "L'autorisation provisoire de séjour (APS) : cas prévus par la loi, durée, droit au travail, prix et renouvellement",
  motsCles: [
    "autorisation provisoire de séjour",
    "aps titre de séjour",
    "autorisation provisoire de séjour durée",
    "autorisation provisoire de séjour travail",
    "autorisation provisoire de séjour renouvellement",
    "aps protection temporaire",
    "aps parent enfant malade",
    "différence aps récépissé",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/autorisation-provisoire-de-sejour.webp",
    alt: "La préfecture de Haute-Savoie, à Annecy, sous la neige, avec un drapeau français sur le toit",
    largeur: 1200,
    hauteur: 811,
    credit: "Florian Pépellin, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_Haute-Savoie_(Annecy)_(cropped).JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qu'une autorisation provisoire de séjour ?",
    },
    {
      type: "p",
      texte: "L'APS, c'est un document que la préfecture (le service de l'État qui gère les titres de séjour) remet pour une durée limitée. Il vous autorise à rester en France pendant cette durée. La loi le classe parmi les documents de séjour ([article L. 411-1 du CESEDA](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771448), le code des étrangers).",
    },
    {
      type: "comparaison",
      titre: "APS ou récépissé : ne les confondez pas",
      colonnes: [
        {
          titre: "L'APS",
          ton: "vert",
          items: [
            "Un document de séjour à part entière",
            "Pour une situation précise, prévue par la loi",
            "100 €, sauf exceptions",
          ],
        },
        {
          titre: "Le récépissé",
          ton: "bleu",
          items: [
            "La preuve qu'une demande de carte est en cours",
            "Pour attendre la réponse de la préfecture",
            "Le droit au travail dépend de la carte demandée",
          ],
        },
      ],
      legende: "Sources : CESEDA, L. 411-1 et L. 436-1 ; service-public F15763, lus le 28/12/2026.",
    },
    {
      type: "p",
      texte: "Vous avez reçu un document en ligne, sur l'ANEF (le site des démarches des étrangers) ? C'est peut-être une [attestation de prolongation d'instruction](/articles/attestation-prolongation-instruction). Ses règles sont différentes.",
    },
    {
      type: "h2",
      texte: "Qui peut l'obtenir, et peut-on travailler avec ?",
    },
    {
      type: "p",
      texte: "Le droit au travail dépend du motif écrit sur votre APS. Voici les principaux cas :",
    },
    {
      type: "tableau",
      entetes: ["Votre situation", "Durée", "Travail"],
      lignes: [
        ["Parent d'un enfant mineur gravement malade, soigné en France ([L. 425-10](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771828))", "6 mois au plus, renouvelable pendant les soins", "Oui"],
        ["Protection temporaire, par exemple pour l'Ukraine ([R. 581-4](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042802254))", "6 mois, renouvelable pendant la protection", "Oui"],
        ["Victime de traite ou de proxénétisme, dans un parcours de sortie de la prostitution ([L. 425-4](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771808))", "6 mois au moins, renouvelable pendant le parcours", "Oui"],
        ["Volontaire dans une association ou une fondation ([L. 426-21](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771902/))", "Celle du contrat de volontariat", "Seule la mission est prévue par le texte"],
      ],
    },
    {
      type: "p",
      texte: "Il existe un autre cas. Une carte de résident (la carte de 10 ans) est retirée ou non renouvelée pour un motif grave. Si la personne ne peut pas être expulsée, l'APS lui est donnée de droit. Notre page sur le [retrait du titre de séjour](/articles/retrait-titre-de-sejour) l'explique.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Après un master, vous demandez toujours une APS pour chercher un emploi.",
          vrai: false,
          explication: "C'est en général une carte « recherche d'emploi ou création d'entreprise », d'un an. L'APS reste possible pour certains pays liés par un accord (F17319).",
        },
        {
          texte: "Le parent d'un enfant malade peut demander l'APS même sans papiers.",
          vrai: true,
          explication: "Service-public le précise (F17336). Les deux parents peuvent l'obtenir. Le préfet garde le choix d'accepter ou de refuser.",
        },
        {
          texte: "La protection temporaire pour l'Ukraine s'arrête en mars 2027.",
          vrai: false,
          explication: "Elle est prolongée jusqu'au 4 mars 2028 par la décision européenne 2026/1912 du 30 juillet 2026.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment la demander, et combien ça coûte ?",
    },
    {
      type: "p",
      texte: "La demande se fait à la préfecture de votre domicile. Chaque préfecture a sa méthode : rendez-vous, courrier ou site internet. Vérifiez sur son site avant de vous déplacer.",
    },
    {
      type: "etapes",
      titre: "De la demande à l'APS",
      etapes: [
        { titre: "Déposez un dossier complet", texte: "Gardez une preuve de la date de dépôt.", quand: "volontaires : 1 mois après l'arrivée" },
        { titre: "Attendez la réponse", texte: "Sans réponse, la demande est refusée.", quand: "90 jours" },
        { titre: "Payez la taxe", texte: "Un timbre fiscal (la preuve du paiement) de 100 €, demandé à la remise de l'APS." },
        { titre: "Préparez la suite", texte: "Parent d'enfant malade : demandez le renouvellement tôt.", quand: "2 mois avant la fin" },
      ],
    },
    {
      type: "encadre",
      titre: "90 jours, et non plus 4 mois",
      texte: "Les fiches officielles sur l'APS parlent encore d'un refus après 4 mois de silence. Or, depuis le 30 octobre 2026, l'[article R. 432-2](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042801364/) fixe ce délai à ==90 jours== après un dossier complet. Par prudence, comptez 90 jours. Notre page sur [le délai de la préfecture](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours) détaille la règle.",
      ton: "ambre",
    },
    {
      type: "p",
      texte: "La taxe de 100 € existe depuis le 1er mai 2026, pour la première APS et pour chaque renouvellement ([A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881)). Deux exceptions : rien à payer dans un parcours de sortie de la prostitution. Et avec la protection temporaire, la première APS et le premier renouvellement sont gratuits.",
    },
    {
      type: "appli",
      titre: "Après l'APS, une carte de séjour demandera-t-elle l'examen civique ?",
      points: [
        "Vérifiez-le en une minute avec le simulateur, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Que se passe-t-il à la fin de l'APS ?",
    },
    {
      type: "p",
      texte: "Quand l'APS expire, il faut l'avoir renouvelée ou avoir obtenu un autre titre. Sinon, la loi demande de quitter la France ([L. 411-2](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771448)). N'attendez donc pas la dernière semaine.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Notez la date de fin et le motif écrits sur le document.",
        "Le temps passé avec une APS compte dans les 18 mois exigés pour le [regroupement familial](/articles/regroupement-familial-france-2026-guide-complet-conditions-documents-delais).",
        "Une APS de plus de 3 mois compte pour [les prestations familiales](/articles/caf-titre-de-sejour-documents-acceptes), les aides versées pour les enfants, mais pas pour l'allocation aux adultes handicapés.",
        "Votre enfant est soigné en France ? Lisez aussi [le titre de séjour pour raisons de santé](/articles/titre-sejour-etranger-malade-raisons-sante-2026).",
        "En cas de refus, ne laissez pas passer le délai de [recours](/articles/refus-titre-sejour-oqtf-recours-2026-guide-etrangers-france).",
      ],
    },
    {
      type: "p",
      texte: "Pour votre situation personnelle, parlez-en à la préfecture, à un avocat ou à une association comme La Cimade.",
    },
  ],
  faq: [
    {
      question: "Peut-on travailler avec une autorisation provisoire de séjour ?",
      reponse: "Oui dans trois cas prévus par le CESEDA : parent d'un enfant gravement malade, protection temporaire, parcours de sortie de la prostitution. Pour un volontaire, le texte ne prévoit que la mission. Lisez toujours la mention écrite sur votre document avant de signer un contrat.",
    },
    {
      question: "Quelle est la durée d'une autorisation provisoire de séjour ?",
      reponse: "Le plus souvent 6 mois. Elle dure 6 mois au plus pour le parent d'un enfant malade, et 6 mois pour la protection temporaire. Pour un volontaire, elle suit la durée du contrat. Elle peut être renouvelée tant que les conditions sont remplies.",
    },
    {
      question: "Quelle différence entre un récépissé et une autorisation provisoire de séjour ?",
      reponse: "Le récépissé prouve que vous avez demandé une carte de séjour et que la préfecture étudie votre dossier. L'autorisation provisoire de séjour est un document de séjour accordé pour une situation précise, comme les soins d'un enfant ou la protection temporaire.",
    },
  ],
  sources: [
    { titre: "Légifrance : CESEDA, documents de séjour (articles L. 411-1 et L. 411-2)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771448", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article L. 425-10 (parent d'enfant malade)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771828", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article L. 425-4 (parcours de sortie de la prostitution)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771808", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article L. 426-21 (mission de volontariat)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771902/", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article R. 581-4 (protection temporaire)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042802254", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article R. 432-2 (90 jours, en vigueur depuis le 30 octobre 2026)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042801364/", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article L. 432-12 (carte de résident retirée)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059481", type: "officiel", luLe: "2026-12-28" },
    { titre: "Légifrance : CESEDA, article L. 436-1 (taxe de 100 euros)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772036/", type: "officiel", luLe: "2026-12-28" },
    { titre: "EUR-Lex : décision d'exécution (UE) 2026/1912 du 30 juillet 2026", url: "https://eur-lex.europa.eu/eli/dec_impl/2026/1912/oj", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : APS d'un étranger parent d'enfant malade (F17336)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17336", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : APS pour volontaire en France (F17335)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17335", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : carte de séjour recherche d'emploi ou création d'entreprise (F17319)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17319", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : récépissé de demande de titre de séjour (F15763)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15763", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : hausse des taxes sur les titres de séjour au 1er mai 2026 (A18881)", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18881", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : regroupement familial (F11166)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11166", type: "officiel", luLe: "2026-12-28" },
  ],
};

export default article;
