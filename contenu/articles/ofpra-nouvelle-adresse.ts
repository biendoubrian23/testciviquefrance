import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 27/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de texte au Journal officiel sur nos sujets ce jour,
 * mais une annonce officielle de l'Ofpra du 23/12/2026 (déménagement le
 * 11/01/2027) et une autre du 07/12/2026 (dépôt des documents en ligne dès le
 * 15/01/2027). Famille actualité et démarches du moment. Requête visée :
 * « ofpra adresse » (1 k à 10 k recherches par mois, Planificateur, France,
 * mesure du 27/12/2026, `docs/seo/VOLUMES.md`).
 * Sources lues le 27/12/2026 : quatre actualités et la page de contact de
 * l'Ofpra, ses FAQ « L'entretien à l'Ofpra » et « Les démarches en ligne ».
 * ⚠️ À relire après le 11/01/2027 : la page de contact donnait encore le
 * 201 rue Carnot pour le courrier le 27/12/2026.
 */
const article: Article = {
  slug: "ofpra-nouvelle-adresse",
  titre: "L'Ofpra déménage le 11 janvier 2027 : où aller pour votre entretien, et comment envoyer vos documents ?",
  titreSeo: "Ofpra : nouvelle adresse dès le 11 janvier 2027",
  resume: "Dès le 11 janvier 2027, l'Ofpra vous reçoit au 198 rue Carnot, à Fontenay-sous-Bois. Convocation, courrier, documents en ligne : ce qui change.",
  chapo: "À partir du ==11 janvier 2027==, l'Ofpra vous reçoit au ==198 rue Carnot==, à Fontenay-sous-Bois. C'est en face du bâtiment actuel, le 201. Jusqu'au 8 janvier inclus, rien ne change. Et dès le 15 janvier, les copies de vos documents s'envoient par un service en ligne.",
  publieLe: "2026-12-27",
  modifieLe: "2026-12-27",
  minutes: 5,
  theme: "Le déménagement de l'Ofpra en janvier 2027 : nouvelle adresse, convocations, courrier et dépôt des documents en ligne",
  motsCles: [
    "ofpra adresse",
    "adresse ofpra",
    "ofpra nouvelle adresse",
    "ofpra déménagement",
    "ofpra fontenay sous bois",
    "198 rue carnot fontenay sous bois",
    "201 rue carnot fontenay sous bois",
    "convocation ofpra",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/ofpra-nouvelle-adresse.webp",
    alt: "Panneau bleu d'un arrêt de bus à Fontenay-sous-Bois, avec le nom de l'arrêt : OFPRA Val de Fontenay",
    largeur: 1200,
    hauteur: 1600,
    credit: "Chabe01, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Arr%C3%AAt_Bus_OFPRA_Val_Fontenay_Rue_Carnot_-_Fontenay-sous-Bois_(FR94)_-_2025-01-30_-_2.jpg",
    position: "50% 24%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quelle est la nouvelle adresse de l'Ofpra ?",
    },
    {
      type: "p",
      texte: "L'Ofpra (Office français de protection des réfugiés et apatrides) est le service qui étudie les demandes d'asile. L'asile, c'est la protection que la France donne à une personne en danger dans son pays. L'office change de bâtiment, mais reste dans la même rue ([annonce de l'Ofpra](https://www.ofpra.gouv.fr/actualites/lofpra-demenage-ce-quil-faut-savoir), 23 décembre 2026).",
    },
    {
      type: "comparaison",
      titre: "Regardez la date de votre convocation",
      colonnes: [
        {
          titre: "Jusqu'au 8 janvier 2027",
          ton: "gris",
          items: [
            "**201 rue Carnot**",
            "94120 Fontenay-sous-Bois",
            "Le bâtiment actuel, vendredi 8 janvier inclus.",
          ],
        },
        {
          titre: "À partir du 11 janvier 2027",
          ton: "vert",
          items: [
            "**198 rue Carnot**",
            "94136 Fontenay-sous-Bois Cedex",
            "Le nouveau bâtiment, juste en face.",
          ],
        },
      ],
      legende: "Source : Ofpra, « L'Ofpra déménage : ce qu'il faut savoir », lue le 27/12/2026.",
    },
    {
      type: "p",
      texte: "Les trajets en bus, en métro ou en RER ne changent pas, précise l'office. L'entrée se fait dans les mêmes conditions. Vous vous trompez de numéro ? Il suffit de traverser la rue.",
    },
    {
      type: "h2",
      texte: "Votre entretien est en janvier : que devez-vous faire ?",
    },
    {
      type: "p",
      texte: "La convocation est la lettre qui donne le jour, l'heure et le lieu de votre entretien. Selon la [FAQ de l'Ofpra](https://www.ofpra.gouv.fr/faq/lentretien-a-lofpra), l'adresse y est toujours écrite. Préparez votre venue ainsi :",
    },
    {
      type: "etapes",
      titre: "Le jour de l'entretien",
      etapes: [
        { titre: "Relisez la convocation", texte: "Vérifiez la date, l'heure et l'adresse.", quand: "la veille" },
        { titre: "Prenez les originaux", texte: "Convocation, attestation de demande d'asile, et vos papiers d'identité si vous en avez." },
        { titre: "Arrivez à l'heure", texte: "Une demi-heure d'avance suffit." },
        { titre: "Passez au guichet", texte: "Déposez votre convocation à l'accueil avant de vous asseoir.", quand: "dès l'arrivée" },
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec le déménagement, tous les entretiens de janvier sont annulés.",
          vrai: false,
          explication: "L'Ofpra n'annonce aucune annulation : il reçoit au 201 jusqu'au 8 janvier, puis au 198 dès le 11.",
        },
        {
          texte: "Tous les entretiens ont lieu à Fontenay-sous-Bois.",
          vrai: false,
          explication: "Pour une demande déposée en Guyane, c'est à Cayenne. À Mayotte, sur place ou en visio. En région, suivez la convocation.",
        },
        {
          texte: "L'Ofpra garde vos papiers originaux après l'entretien.",
          vrai: false,
          explication: "Depuis le 1er mars 2026, ils sont vérifiés, puis rendus à la fin de l'entretien.",
        },
      ],
    },
    {
      type: "encadre",
      titre: "Vous ne pouvez pas venir ?",
      texte: "Prévenez l'Ofpra par courrier ou par e-mail, avec un justificatif. Vous avez 7 jours ouvrés en procédure normale, 4 jours en procédure accélérée. L'e-mail à utiliser est sur votre convocation. Sans raison valable, l'office peut décider sans vous entendre, ou fermer votre dossier.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Comment envoyer vos documents dès le 15 janvier ?",
    },
    {
      type: "p",
      texte: "C'est l'autre nouveauté du mois. À partir du 15 janvier 2027, les copies de vos documents passent par un service en ligne, et non plus par e-mail ([annonce du 7 décembre](https://www.ofpra.gouv.fr/actualites/deploiement-du-teleservice-de-depot-de-documents)). Il sert pour une demande d'asile ou d'apatridie (le statut d'une personne qui n'a aucune nationalité). Il n'est pas ouvert aux personnes déjà protégées.",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "15 janvier", libelle: "2027 : le dépôt en ligne remplace l'e-mail" },
        { valeur: "30 Mo", libelle: "au total, pour un ou plusieurs documents" },
        { valeur: "3 formats", libelle: "JPG, PNG ou PDF, lisibles et complets" },
      ],
      source: "[Ofpra, téléservice de dépôt de documents](https://www.ofpra.gouv.fr/actualites/deploiement-du-teleservice-de-depot-de-documents), lu le 27/12/2026",
    },
    {
      type: "p",
      texte: "Le lien est sur le site de l'Ofpra, dans « Démarches en ligne ». Un QR code figure aussi sur la convocation. À la fin, ==notez le numéro de suivi== : il prouve votre envoi et permet de savoir où il en est.",
    },
    {
      type: "appli",
      titre: "Après l'asile, l'examen civique vous concernera-t-il un jour ?",
      points: [
        "Vérifiez-le en une minute avec le simulateur, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et pour écrire à l'Ofpra ?",
    },
    {
      type: "p",
      texte: "Attention, un point reste à confirmer. Le 27 décembre 2026, la [page de contact](https://www.ofpra.gouv.fr/dossier/informations-utiles/contacter-lofpra) donne encore le 201 rue Carnot pour le courrier. Avant d'envoyer une lettre en janvier, relisez cette page. Vous pouvez aussi appeler le 01 58 68 10 10, du lundi au vendredi, de 9 h à 12 h 30.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Écrivez toujours votre numéro de dossier Ofpra ou votre numéro étranger.",
        "Vous déménagez aussi ? Signalez votre nouvelle adresse [sur le site de l'Ofpra](https://www.ofpra.gouv.fr/demarches-en-ligne-bpi/modifier-mes-coordonnees).",
        "Pour les étapes et les délais, lisez notre page sur [la demande d'asile](/articles/demande-asile-france-2026-ofpra-cnda-procedure-delais).",
        "Outre-mer, une convocation manquée peut [compter comme une décision reçue](/articles/ofpra-outre-mer-convocation-notification).",
        "Vous avez déjà une protection ? Voyez [le titre de voyage pour réfugié](/articles/titre-voyage-refugie).",
      ],
    },
    {
      type: "p",
      texte: "Pour votre situation personnelle, parlez-en à l'association qui vous suit, à un avocat ou à La Cimade.",
    },
  ],
  faq: [
    {
      question: "Quelle est l'adresse de l'Ofpra à Fontenay-sous-Bois ?",
      reponse: "Jusqu'au vendredi 8 janvier 2027 inclus, l'Ofpra reçoit le public au 201 rue Carnot, 94120 Fontenay-sous-Bois. À partir du lundi 11 janvier 2027, l'accueil se fait en face, au 198 rue Carnot, 94136 Fontenay-sous-Bois Cedex.",
    },
    {
      question: "Comment contacter l'Ofpra par téléphone ?",
      reponse: "Appelez le 01 58 68 10 10, du lundi au vendredi, de 9 h à 12 h 30. En dehors de ces heures, un serveur vocal donne des renseignements sur votre situation. Préparez votre numéro de dossier Ofpra ou votre numéro étranger avant d'appeler.",
    },
    {
      question: "Comment informer l'Ofpra de mon changement d'adresse ?",
      reponse: "Faites-le sur le site de l'Ofpra, avec votre numéro de dossier. Il est écrit sur chaque document envoyé par l'office. Si vous n'avez pas encore ce numéro, envoyez une lettre signée à l'Ofpra, avec votre numéro étranger. Il figure sur votre attestation de demande d'asile.",
    },
  ],
  sources: [
    { titre: "Ofpra : L'Ofpra déménage, ce qu'il faut savoir (23 décembre 2026)", url: "https://www.ofpra.gouv.fr/actualites/lofpra-demenage-ce-quil-faut-savoir", type: "officiel", luLe: "2026-12-27" },
    { titre: "Ofpra : Déploiement du téléservice de dépôt de documents (7 décembre 2026)", url: "https://www.ofpra.gouv.fr/actualites/deploiement-du-teleservice-de-depot-de-documents", type: "officiel", luLe: "2026-12-27" },
    { titre: "Ofpra : Au 1er mars 2026, l'Ofpra ne prend plus les documents originaux (18 février 2026)", url: "https://www.ofpra.gouv.fr/actualites/au-1er-mars-2026-lofpra-ne-prend-plus-les-documents-originaux", type: "officiel", luLe: "2026-12-27" },
    { titre: "Ofpra : foire aux questions, l'entretien à l'Ofpra", url: "https://www.ofpra.gouv.fr/faq/lentretien-a-lofpra", type: "officiel", luLe: "2026-12-27" },
    { titre: "Ofpra : foire aux questions, les démarches en ligne (changement d'adresse)", url: "https://www.ofpra.gouv.fr/faq/les-demarches-en-ligne", type: "officiel", luLe: "2026-12-27" },
    { titre: "Ofpra : contacter l'Ofpra (page mise à jour le 29 septembre 2025)", url: "https://www.ofpra.gouv.fr/dossier/informations-utiles/contacter-lofpra", type: "officiel", luLe: "2026-12-27" },
  ],
};

export default article;
