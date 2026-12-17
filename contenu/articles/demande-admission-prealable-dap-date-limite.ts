import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 17/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Règle des 24 heures : arrêté du 10 décembre 2026
 * (ESRS2630651A), JORF n° 0293 du 16/12/2026, texte 39, lu en entier dans
 * l'archive open data de la DILA. Il déplace, pour 2027 seulement, les dates de
 * la demande d'admission préalable (DAP) : retrait et dépôt au 15/01/2027,
 * transmission par les ambassades avant le 05/04/2027, réponse des universités
 * au 14/05/2027, choix du candidat au 07/06/2027.
 * Au 17/12/2026, les pages du ministère, la notice du dossier vert et la page
 * nationale de Campus France affichent encore les anciennes dates ; Campus
 * France Algérie a déjà les nouvelles. L'inscription au TCF dans les
 * universités est annoncée close au 15/12/2026 (France Éducation
 * international) : aucun report trouvé.
 */
const article: Article = {
  slug: "demande-admission-prealable-dap-date-limite",
  titre: "DAP 2027 : la date limite passe au 15 janvier, mais attention au test de français",
  titreSeo: "DAP 2027 : date limite repoussée au 15 janvier",
  resume: "La demande d'admission préalable (DAP) se dépose jusqu'au 15 janvier 2027, dit un arrêté du 10 décembre. Le nouveau calendrier, le bon dossier, le test.",
  chapo: "Vous avez jusqu'au ==15 janvier 2027== pour déposer votre demande d'admission préalable (DAP), au lieu du 15 décembre 2026. Un arrêté publié au Journal officiel le 16 décembre le décide, pour cette année seulement. Mais pour le test de français, une autre date compte : le 12 février 2027 en France.",
  publieLe: "2026-12-17",
  modifieLe: "2026-12-17",
  minutes: 4,
  theme: "Le report de la date limite de la demande d'admission préalable (DAP) en première année de licence pour la rentrée 2027",
  motsCles: [
    "dap 2027",
    "demande d'admission préalable",
    "dap campus france",
    "date limite campus france",
    "dossier vert",
    "dossier blanc campus france",
    "campus france 2027",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/dap-universite-paris.webp",
    alt: "La façade du bâtiment universitaire Olympe-de-Gouges à Paris, vue d'en bas, avec ses fenêtres encadrées de rouge",
    largeur: 1024,
    hauteur: 683,
    credit: "corno.fulgur75, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/129231073@N06/22591384614",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quelles sont les nouvelles dates de la DAP ?",
    },
    {
      type: "p",
      texte: "La DAP, c'est la demande que vous faites ==avant== de vous inscrire en première année de licence dans une université française. L'[arrêté du 10 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055260766) déplace toutes ses étapes, pour la rentrée 2027 :",
    },
    {
      type: "frise",
      titre: "Le calendrier 2027, après l'arrêté",
      dates: [
        { date: "15 janvier 2027", texte: "Dernier jour pour retirer et déposer votre dossier (avant : 15 décembre 2026).", fort: true },
        { date: "Avant le 5 avril 2027", texte: "Les ambassades envoient aux universités les dossiers déposés chez elles." },
        { date: "14 mai 2027", texte: "Dernier jour pour la réponse des universités (avant : 30 avril)." },
        { date: "7 juin 2027", texte: "Dernier jour pour donner votre choix (avant : 31 mai).", fort: true },
      ],
    },
    {
      type: "encadre",
      titre: "Vous lisez encore « 15 décembre » ?",
      texte: "C'est normal. Le 17 décembre, la page du ministère et celle de Campus France n'étaient pas encore à jour. [Campus France Algérie](https://www.algerie.campusfrance.org/le-calendrier-de-la-procedure) affiche déjà le 15 janvier.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Êtes-vous concerné, et par quel dossier ?",
    },
    {
      type: "p",
      texte: "La DAP vise les personnes ==sans nationalité européenne ou suisse== et sans baccalauréat français ou européen. Le dossier dépend de l'endroit où vous vivez :",
    },
    {
      type: "comparaison",
      titre: "Trois situations, trois dossiers",
      colonnes: [
        {
          titre: "Vous vivez en France",
          ton: "vert",
          items: ["Le [dossier vert](https://www.enseignementsup-recherche.gouv.fr/fr/dossier-vert-demande-d-admission-prealable-dap-pour-une-premiere-inscription-en-premiere-annee-de-46347).", "À remettre ou à envoyer à l'université."],
        },
        {
          titre: "Un des 75 pays « Études en France »",
          ton: "bleu",
          items: ["Tout se fait en ligne, sur la plateforme Études en France.", "Algérie, Maroc, Tunisie, Sénégal, Côte d'Ivoire…"],
        },
        {
          titre: "Un autre pays",
          ton: "violet",
          items: ["Le [dossier blanc](https://www.enseignementsup-recherche.gouv.fr/fr/dossier-blanc-demande-d-admission-prealable-dap-pour-une-premiere-inscription-dans-une-universite-46452).", "À remettre aux services culturels de l'ambassade de France."],
        },
      ],
      legende: "Source : ministère de l'Enseignement supérieur, pages lues le 17/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Une personne réfugiée doit aussi faire une DAP.",
          vrai: false,
          explication: "Réfugié, apatride ou sous protection subsidiaire : la candidature va directement à l'université, sans DAP ([F2863](https://www.service-public.gouv.fr/particuliers/vosdroits/F2863)).",
        },
        {
          texte: "La DAP sert aussi pour entrer en master.",
          vrai: false,
          explication: "Elle concerne la première année de licence. Le master passe par Mon Master ou par Études en France (F2863).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Et le test de français, est-il repoussé aussi ?",
    },
    {
      type: "p",
      texte: "L'arrêté n'en parle pas. Le test demandé est le **TCF tout public avec l'épreuve d'expression écrite**. En France, l'inscription en ligne pour le passer dans une université devait fermer le 15 décembre ([France Éducation international](https://www.france-education-international.fr/article/tcf-dap)). Nous n'avons trouvé aucun report.",
    },
    {
      type: "p",
      texte: "Il reste une solution : un centre agréé, qui peut organiser le test toute l'année. Voici les dates à ne pas dépasser, telles qu'affichées le 17 décembre :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "12 février", libelle: "2027 : dernier jour pour passer le TCF en France" },
        { valeur: "17 février", libelle: "2027 : dernier jour pour le passer à l'étranger" },
        { valeur: "30 jours", libelle: "au moins entre deux passages du test" },
      ],
      source: "[France Éducation international](https://www.france-education-international.fr/article/tcf-dap) et [notice du dossier vert](https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-10/Notice%20dossier%20vert%20DAP%202027-2028.pdf), lues le 17/12/2026",
    },
    {
      type: "p",
      texte: "Certaines personnes n'ont pas à passer ce test. C'est le cas avec un diplôme de français de niveau B2 ou plus, ou si vos études secondaires se sont faites surtout en français. La preuve se joint au dossier.",
    },
    {
      type: "h2",
      texte: "Que faire avant le 15 janvier ?",
    },
    {
      type: "p",
      texte: "La notice du ministère est claire : un dossier en retard ou incomplet ==n'est pas étudié==. Avancez dans cet ordre :",
    },
    {
      type: "etapes",
      titre: "Votre DAP, étape par étape",
      etapes: [
        { titre: "Réservez le test de français", texte: "Dans un centre agréé, si vous n'avez pas de dispense.", quand: "dès maintenant" },
        { titre: "Choisissez trois universités", texte: "Vérifiez que la formation existe dans chacune." },
        { titre: "Réunissez les pièces", texte: "Identité, relevés de notes, diplôme, avec leur traduction officielle." },
        { titre: "Déposez le dossier", texte: "Par la poste, c'est le cachet qui compte. Gardez le reçu tamponné.", quand: "15 janvier 2027 au plus tard" },
        { titre: "Répondez à l'université", texte: "Une seule proposition à choisir. Sans réponse, c'est un refus.", quand: "7 juin 2027 au plus tard" },
      ],
    },
    {
      type: "appli",
      titre: "Après vos études, l'examen civique vous attendra peut-être",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et après la réponse de l'université ?",
    },
    {
      type: "p",
      texte: "Préparez la suite dès cet hiver : [la procédure Campus France et le visa](/articles/campus-france-etude-france-2026-visa-inscription-procedure), [les frais d'inscription hors Union européenne](/articles/frais-inscription-universites-france-etudiants-hors-ue-2026), puis [le titre de séjour étudiant](/articles/titre-sejour-etudiant-france-guide-2025). En cas de doute sur votre situation, écrivez à l'université ou à l'espace Campus France de votre pays.",
    },
  ],
  faq: [
    {
      question: "Quelle est la date limite pour la DAP 2027 ?",
      reponse: "Le 15 janvier 2027. L'arrêté du 10 décembre 2026, publié au Journal officiel le 16 décembre, remplace la date du 15 décembre 2026. Ce report vaut pour l'année 2027 seulement. Les universités répondent au plus tard le 14 mai, et vous au plus tard le 7 juin.",
    },
    {
      question: "Quelle est la différence entre le dossier vert et le dossier blanc ?",
      reponse: "Le dossier vert est pour les personnes qui vivent en France : il va à l'université. Le dossier blanc est pour celles qui vivent à l'étranger : il va aux services culturels de l'ambassade. Dans 75 pays, la demande se fait en ligne sur Études en France.",
    },
    {
      question: "La date limite change-t-elle aussi pour un master ou une licence 2 ?",
      reponse: "L'arrêté ne parle que de la première année de licence. Pour les autres niveaux, la date dépend de votre pays ou de l'établissement. Exemple : Campus France Algérie affiche aussi le 15 janvier 2027 pour les demandes hors DAP. Vérifiez sur le site de votre espace Campus France.",
    },
  ],
  sources: [
    {
      titre: "Journal officiel du 16/12/2026 : arrêté du 10 décembre 2026 modifiant, pour l'année 2027, le calendrier des demandes d'admission en première année de licence (ESRS2630651A)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055260766",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Ministère de l'Enseignement supérieur : dossier vert, demande d'admission préalable 2027-2028 (page du 09/10/2026, anciennes dates)",
      url: "https://www.enseignementsup-recherche.gouv.fr/fr/dossier-vert-demande-d-admission-prealable-dap-pour-une-premiere-inscription-en-premiere-annee-de-46347",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Ministère de l'Enseignement supérieur : notice du dossier vert 2027-2028 (pièces, test de français, dispenses)",
      url: "https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-10/Notice%20dossier%20vert%20DAP%202027-2028.pdf",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Ministère de l'Enseignement supérieur : dossier blanc, demande d'admission préalable 2027-2028 (page du 02/10/2026, anciennes dates)",
      url: "https://www.enseignementsup-recherche.gouv.fr/fr/dossier-blanc-demande-d-admission-prealable-dap-pour-une-premiere-inscription-dans-une-universite-46452",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "France Éducation international : le TCF dans le cadre de la demande d'admission préalable",
      url: "https://www.france-education-international.fr/article/tcf-dap",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Campus France Algérie : le calendrier de la procédure (nouvelles dates limites)",
      url: "https://www.algerie.campusfrance.org/le-calendrier-de-la-procedure",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Service-public : inscription d'un étranger dans l'enseignement supérieur, fiche F2863 (vérifiée le 05/12/2025)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2863",
      type: "officiel",
      luLe: "2026-12-17",
    },
  ],
};

export default article;
