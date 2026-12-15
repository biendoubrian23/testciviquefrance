import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse. Réécrit par le robot éditorial
 * le 15/12/2026 (liste « à revérifier »), au format court et visuel, sur la
 * page de connexion et la FAQ de l'ANEF, la page du ministère « Renforcement
 * de la sécurité des comptes ANEF », la fiche outil de la DGEF et la page de la
 * préfecture de Saône-et-Loire du 14/12/2026 (lues le 15/12/2026). Retirés
 * faute de source officielle, ou faux : le « code SMS » (deux méthodes
 * seulement, e-mail ou application, à partir du 04/01/2027), la double
 * authentification déjà active, « 4 millions de connexions par mois »,
 * « 80 % » et « 90 % des cas », les heures creuses, les durées de blocage et de
 * suspension, les formats de fichiers et de photo, l'adresse
 * contact-usagers.anef.interieur.gouv.fr, les délais de réponse, le
 * « Médiateur de la République ». Les quatre ancres historiques sont gardées.
 */
const article: Article = {
  slug: "anef-mon-compte-connexion-probleme-solution-2026",
  titre: "Connexion ANEF impossible : d'où vient le blocage, et que faire dans l'ordre",
  titreSeo: "Connexion ANEF impossible : que faire ?",
  resume: "Mot de passe oublié, identifiant refusé, message d'erreur : les solutions officielles pour retrouver votre compte ANEF, et le code proposé dès janvier 2027.",
  chapo: "Connexion ANEF impossible ? Vérifiez d'abord votre identifiant : c'est ==votre numéro étranger==, ou votre e-mail si vous n'en avez pas. Mot de passe perdu ? Cliquez sur « Mot de passe oublié ». L'ANEF est le site du ministère de l'Intérieur pour les démarches des étrangers, et son assistance répond au 0 806 001 620.",
  publieLe: "2026-04-28",
  modifieLe: "2026-12-15",
  minutes: 4,
  theme: "Problèmes de connexion au compte ANEF : identifiant, mot de passe oublié, FranceConnect, assistance, et code de connexion à partir du 4 janvier 2027",
  motsCles: [
    "anef connexion",
    "anef mon compte",
    "mon compte anef",
    "anef connexion impossible",
    "anef mot de passe oublié",
    "anef ne fonctionne pas",
    "anef contact",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/anef-connexion-ordinateur.webp",
    alt: "Deux mains posées sur le clavier d'un ordinateur portable, sur un bureau",
    largeur: 1024,
    hauteur: 683,
    credit: "Image Catalog, via Flickr",
    licence: "CC0",
    source: "https://www.flickr.com/photos/132795455@N08/21713977623",
  },
  blocs: [
    { type: "h2", texte: "Pourquoi l'ANEF refuse votre connexion ?", id: "panne-anef-comment-savoir" },
    {
      type: "p",
      texte: "La [page de connexion](https://administration-etrangers-en-france.interieur.gouv.fr/) demande un identifiant et un mot de passe. Elle propose aussi FranceConnect, la solution de l'État pour se connecter aux services en ligne. Cherchez votre cas :",
    },
    {
      type: "tableau",
      entetes: ["Ce que vous voyez", "Ce qu'il faut faire"],
      lignes: [
        ["Identifiant refusé", "Tapez votre numéro étranger. Si vous n'en avez pas, votre adresse e-mail."],
        ["Mot de passe refusé", "Cliquez sur « Mot de passe oublié ? », sous la case du mot de passe."],
        ["Aucun e-mail reçu", "Le lien part à l'adresse donnée à la création du compte. Regardez aussi les courriers indésirables."],
        ["Pas encore de compte", "Cliquez sur « Créer un compte », en bas de la page de connexion."],
        ["Message d'erreur", "Faites une capture d'écran pour l'assistance."],
      ],
      legende: "Sources : page de connexion et FAQ de l'ANEF, lues le 15/12/2026.",
    },
    {
      type: "p",
      texte: "Le numéro étranger est écrit sur votre titre de séjour, la carte qui vous autorise à vivre en France. Notre guide montre [où le trouver et comment créer votre compte](/articles/compte-anef-creer-2026-guide-pas-a-pas).",
    },
    { type: "h2", texte: "Que faire, dans l'ordre ?", id: "15-problemes-frequents" },
    {
      type: "p",
      texte: "La [FAQ de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq) prévoit plusieurs recours. Le dernier est la préfecture, le bureau de l'État dans votre département. Suivez-les un par un :",
    },
    {
      type: "etapes",
      titre: "Retrouver l'accès à votre compte",
      etapes: [
        { titre: "Vérifiez l'adresse du site", texte: "Elle finit par **interieur.gouv.fr**. Sinon, quittez la page." },
        { titre: "Changez le mot de passe", texte: "« Mot de passe oublié ? », puis le lien reçu par e-mail." },
        { titre: "Contactez l'assistance", texte: "Par téléphone, ou avec « Nous contacter », en haut du site.", quand: "si ça bloque encore" },
        { titre: "Contactez votre préfecture", texte: "Demandez l'accès à son point d'accueil numérique pour les étrangers (e-MERAUDE).", quand: "sans solution de l'assistance" },
      ],
    },
    { type: "h2", texte: "Comment contacter l'assistance de l'ANEF ?", id: "support-anef" },
    {
      type: "p",
      texte: "L'assistance s'appelle le Centre de contact citoyen (CCC). Son numéro est le **0 806 001 620**, du lundi au vendredi, de 9 h à 17 h. Préparez ces éléments avant de l'appeler ou de lui écrire :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Votre numéro étranger.",
        "L'adresse e-mail de votre compte.",
        "Une capture d'écran du message d'erreur, avec l'adresse de la page, la date et l'heure.",
      ],
    },
    {
      type: "encadre",
      titre: "Vous n'avez plus accès à votre e-mail ?",
      texte: "Contactez aussi le CCC. Il vérifie votre identité, puis peut vous aider à retrouver votre compte ([fiche du ministère](https://www.saone-et-loire.gouv.fr/contenu/telechargement/39531/330041/file/MFA%20Usagers%20-%20Fiche%20outil%20aidants-1.pdf)). Ne donnez jamais votre mot de passe à une personne qui promet de débloquer le compte : lisez [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef).",
      ton: "bleu",
    },
    {
      type: "appli",
      titre: "Compte retrouvé ? Votre démarche demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    { type: "h2", texte: "Qu'est-ce qui change à la connexion en janvier 2027 ?", id: "astuce-pas-bloque" },
    {
      type: "p",
      texte: "À partir du 4 janvier 2027, l'ANEF proposera un code de sécurité après le mot de passe. Vous le recevrez par e-mail ou dans une application. Au début, vous pourrez refuser. Vérifiez dès maintenant que votre boîte e-mail s'ouvre. Tout est expliqué dans [notre article sur le code de connexion ANEF](/articles/anef-code-connexion).",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le code de connexion ANEF arrivera par SMS.",
          vrai: false,
          explication: "Le ministère prévoit deux méthodes, dès le 4 janvier 2027 : l'e-mail ou une application.",
        },
        {
          texte: "Sans mot de passe, il faut créer un nouveau compte.",
          vrai: false,
          explication: "Le lien « Mot de passe oublié ? » sert à en choisir un nouveau, sur le même compte.",
        },
      ],
    },
    {
      type: "p",
      texte: "Vous entrez dans votre compte, mais votre demande n'avance pas ? C'est un autre problème : voyez [que faire si un dossier ANEF est bloqué](/articles/anef-dossier-bloque-en-attente-2026-debloquer-relancer).",
    },
  ],
  faq: [
    {
      question: "Quel est l'identifiant pour se connecter à l'ANEF ?",
      reponse: "C'est votre numéro étranger. Il est écrit sur votre titre de séjour. Si vous n'avez pas de numéro étranger, la page de connexion demande votre adresse e-mail. Vous pouvez aussi choisir FranceConnect, proposé plus bas sur la même page.",
    },
    {
      question: "Comment récupérer son mot de passe ANEF ?",
      reponse: "Sur la page de connexion, cliquez sur « Mot de passe oublié ? » et suivez les indications. Vous recevez un lien à l'adresse e-mail donnée à la création du compte. Si vous n'avez plus accès à cette adresse, contactez l'assistance au 0 806 001 620.",
    },
    {
      question: "Comment contacter l'ANEF par téléphone ?",
      reponse: "Appelez le Centre de contact citoyen au 0 806 001 620, du lundi au vendredi, de 9 h à 17 h. L'appel est gratuit depuis un poste fixe, ou si votre forfait mobile comprend les appels vers les fixes. Le site propose aussi un formulaire, « Nous contacter ».",
    },
  ],
  sources: [
    {
      titre: "ANEF : page de connexion (identifiant, mot de passe oublié, FranceConnect, création de compte)",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "ANEF : FAQ officielle, rubrique « Votre demande de titre de séjour » (mot de passe oublié, problème technique, e-MERAUDE)",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : Renforcement de la sécurité des comptes ANEF (deux méthodes, horaires du Centre de contact citoyen)",
      url: "https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : fiche outil sur le code de connexion ANEF, diffusée par la préfecture de Saône-et-Loire",
      url: "https://www.saone-et-loire.gouv.fr/contenu/telechargement/39531/330041/file/MFA%20Usagers%20-%20Fiche%20outil%20aidants-1.pdf",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Préfecture de Saône-et-Loire : Nouvelles modalités de connexion à l'ANEF, mise à jour le 14/12/2026",
      url: "https://www.saone-et-loire.gouv.fr/Demarches/Accueil-des-etrangers-en-Saone-et-Loire/Nouvelles-modalites-de-connexion-a-l-ANEF",
      type: "officiel",
      luLe: "2026-12-15",
    },
  ],
};

export default article;
