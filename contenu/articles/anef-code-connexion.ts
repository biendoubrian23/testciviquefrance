import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 14/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0291 du 13/12 :
 * un seul texte filtré, hors sujet). Famille actualité et démarches du moment
 * (2 sur les dix dernières). Annonce officielle lue le 14/12/2026 : la page
 * « Renforcement de la sécurité des comptes ANEF » du ministère de
 * l'Intérieur (DGEF) et le bandeau du portail ANEF (« Très bientôt, après
 * votre mot de passe, vous devrez saisir un code reçu par e-mail ou dans une
 * application sur téléphone »). Aucune date de mise en place publiée.
 * Requête visée : « anef connexion » (10 k à 100 k recherches par mois),
 * « code anef » et « anef authentification » (10 à 100) ; Planificateur de
 * mots clés, France, le 14/12/2026 (`docs/seo/VOLUMES.md`). Les requêtes sur
 * le code lui-même n'ont pas encore de donnée : la demande naîtra à la mise en
 * place.
 * Mis à jour le 15/12/2026 : la date est publiée. Fiche outil et guide de la
 * DGEF (« À partir du 4 janvier 2027 ») et page de la préfecture de
 * Saône-et-Loire du 14/12 (« facultative jusqu'à début février »), lus le 15/12.
 */
const article: Article = {
  slug: "anef-code-connexion",
  titre: "ANEF : un code à la connexion dès le 4 janvier 2027, ce qu'il faut préparer",
  titreSeo: "Connexion ANEF : le code dès le 4 janvier 2027",
  resume: "Dès le 4 janvier 2027, l'ANEF propose un code à la connexion, par e-mail ou application. Il reste d'abord facultatif : ce qui change, ce qu'il faut préparer.",
  chapo: "Pour entrer dans votre compte ANEF (le site de vos démarches de séjour), un code s'ajoute au mot de passe ==à partir du 4 janvier 2027==. Vous le recevrez par e-mail ou dans une application sur votre téléphone. Il sera d'abord facultatif, jusqu'à début février selon la préfecture de Saône-et-Loire.",
  publieLe: "2026-12-14",
  modifieLe: "2026-12-15",
  minutes: 4,
  theme: "La double authentification du portail ANEF : le code par e-mail ou par application, la première connexion, ce qu'il faut vérifier et à qui demander de l'aide",
  motsCles: [
    "anef connexion",
    "code anef",
    "anef authentification",
    "anef code de sécurité",
    "anef double authentification",
    "anef code email",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/anef-code-connexion.webp",
    alt: "Un smartphone posé à plat, dont l'écran bleu affiche un cadenas fermé",
    largeur: 1024,
    hauteur: 574,
    credit: "ninjaonelive, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/201415780@N07/53990780222",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qui change à la connexion ANEF ?",
    },
    {
      type: "p",
      texte: "L'ANEF (Administration numérique pour les étrangers en France) est le site du ministère de l'Intérieur pour vos demandes. Vous y demandez un titre de séjour, la nationalité ou un changement de situation. Aujourd'hui, vous entrez avec un identifiant et un mot de passe.",
    },
    {
      type: "p",
      texte: "Dès le 4 janvier 2027, l'ANEF proposera en plus un **code à 6 chiffres**. Le ministère appelle cela « l'authentification multifacteur » (MFA) : une deuxième preuve que c'est bien vous. Le but est de protéger votre compte contre les accès non autorisés ([page du ministère](https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef)). Voici le calendrier :",
    },
    {
      type: "frise",
      titre: "Le code ANEF, en trois temps",
      dates: [
        { date: "Jusqu'au 3 janvier 2027", texte: "Rien ne change : identifiant et mot de passe." },
        { date: "4 janvier 2027", texte: "L'ANEF propose le code. Vous pouvez choisir « Ne pas activer la double authentification ».", fort: true },
        { date: "Début février 2027", texte: "Fin de la période facultative, selon la préfecture de Saône-et-Loire. Le jour exact n'est pas publié." },
      ],
    },
    {
      type: "p",
      texte: "Ces dates viennent de la [fiche du ministère](https://www.saone-et-loire.gouv.fr/contenu/telechargement/39531/330041/file/MFA%20Usagers%20-%20Fiche%20outil%20aidants-1.pdf) et de la [préfecture de Saône-et-Loire](https://www.saone-et-loire.gouv.fr/Demarches/Accueil-des-etrangers-en-Saone-et-Loire/Nouvelles-modalites-de-connexion-a-l-ANEF). Cette préfecture annonce aussi un e-mail d'explication aux personnes qui ont déjà un compte. Avec le code, la connexion se passera ainsi :",
    },
    {
      type: "etapes",
      titre: "La connexion avec le code",
      etapes: [
        { titre: "Identifiant et mot de passe", texte: "Comme aujourd'hui." },
        { titre: "Le code", texte: "Reçu par e-mail ou lu dans une application de votre téléphone.", quand: "à chaque connexion" },
        { titre: "Votre compte", texte: "Vous suivez vos démarches comme avant." },
      ],
    },
    {
      type: "h2",
      texte: "Code par e-mail ou application : lequel choisir ?",
    },
    {
      type: "p",
      texte: "À la première connexion à partir du 4 janvier, l'ANEF vous demandera de **choisir votre méthode**. Vous pourrez la changer ensuite, à tout moment, dans votre profil. Voici les deux méthodes côte à côte :",
    },
    {
      type: "comparaison",
      titre: "Les deux façons de recevoir le code",
      colonnes: [
        {
          titre: "Le code par e-mail",
          ton: "bleu",
          items: [
            "Envoyé à l'adresse e-mail de votre compte ANEF.",
            "Un nouveau code à chaque connexion.",
            "Valable **15 minutes**.",
            "Il faut pouvoir ouvrir votre boîte e-mail.",
          ],
        },
        {
          titre: "L'application sur téléphone",
          ton: "violet",
          items: [
            "Une application d'authentification, par exemple Google Authenticator, Microsoft Authenticator ou FreeOTP.",
            "Le code change toutes les **30 secondes**.",
            "La première fois, vous scannez un QR code affiché par l'ANEF.",
            "**Gardez le code de récupération** : il sert si vous perdez l'application.",
          ],
        },
      ],
      legende: "Sources : page et guide du ministère de l'Intérieur, lus le 15/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le code arrivera par SMS.",
          vrai: false,
          explication: "Le ministère cite deux méthodes : le code par e-mail et l'application d'authentification.",
        },
        {
          texte: "Votre premier choix de méthode est définitif.",
          vrai: false,
          explication: "Vous pourrez la modifier à tout moment depuis votre profil, dit le ministère.",
        },
        {
          texte: "Le code sera obligatoire dès le 4 janvier 2027.",
          vrai: false,
          explication: "Il arrive ce jour-là, mais reste d'abord facultatif : l'écran de l'ANEF permettra de ne pas l'activer.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire dès maintenant ?",
    },
    {
      type: "p",
      texte: "Le portail ANEF donne lui-même le premier conseil : « Vérifiez que vous pouvez ouvrir votre boîte e-mail. » Si vous attendez une réponse de la préfecture (le bureau de l'État dans votre département), préparez-vous avant le changement :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Ouvrez la boîte e-mail liée à votre compte ANEF, et notez son mot de passe en lieu sûr.",
        "Si vous n'y avez plus accès, contactez l'assistance de l'ANEF **avant** le changement.",
        "Si vous préférez l'application, installez-la sur un téléphone que vous gardez.",
        "Ne donnez jamais ce code à quelqu'un : il sert seulement à vous connecter.",
      ],
    },
    {
      type: "encadre",
      titre: "Besoin d'aide ?",
      texte: "Le Centre de contact citoyen (CCC) est l'assistance gratuite du ministère. Contactez-le sur le [site de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/) ou au **0 806 001 620**, du lundi au vendredi, de 9 h à 17 h. Sans ordinateur, allez dans un [point d'accueil numérique](https://lannuaire.service-public.gouv.fr/navigation/point_accueil_numerique) près de chez vous.",
      ton: "bleu",
    },
    {
      type: "appli",
      titre: "Votre prochaine démarche sur l'ANEF demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et si la connexion bloque ?",
    },
    {
      type: "p",
      texte: "Un code e-mail expire après 15 minutes : passé ce délai, reconnectez-vous. Application perdue ? Utilisez le code de récupération, ou appelez le CCC ([fiche du ministère](https://www.saone-et-loire.gouv.fr/contenu/telechargement/39531/330041/file/MFA%20Usagers%20-%20Fiche%20outil%20aidants-1.pdf)). Pour le reste, voyez [nos solutions aux problèmes de connexion](/articles/anef-mon-compte-connexion-probleme-solution-2026) et [comment créer votre compte](/articles/compte-anef-creer-2026-guide-pas-a-pas). Un faux message vous demande votre code ? Lisez [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef).",
    },
  ],
  faq: [
    {
      question: "Comment recevoir le code ANEF ?",
      reponse: "À partir du 4 janvier 2027, vous choisirez entre deux méthodes à la connexion. La première : un code envoyé à l'adresse e-mail de votre compte ANEF, valable 15 minutes. La seconde : une application d'authentification sur votre téléphone, dont le code change toutes les 30 secondes.",
    },
    {
      question: "Quand le code de connexion ANEF sera-t-il obligatoire ?",
      reponse: "Le code arrive le 4 janvier 2027, mais il reste d'abord facultatif. La préfecture de Saône-et-Loire indique « jusqu'à début février ». Le jour exact de l'obligation n'est pas publié au 15 décembre 2026. Vérifiez dès maintenant que votre boîte e-mail s'ouvre.",
    },
    {
      question: "Que faire si je n'ai plus accès à l'e-mail de mon compte ANEF ?",
      reponse: "Contactez le Centre de contact citoyen avant la mise en place. C'est l'assistance gratuite du ministère : par le site de l'ANEF ou au 0 806 001 620, du lundi au vendredi, de 9 h à 17 h. Une application d'authentification est aussi possible.",
    },
  ],
  sources: [
    {
      titre: "Préfecture de Saône-et-Loire : Nouvelles modalités de connexion à l'ANEF, mise à jour le 14/12/2026 (4 janvier 2027, facultative jusqu'à début février)",
      url: "https://www.saone-et-loire.gouv.fr/Demarches/Accueil-des-etrangers-en-Saone-et-Loire/Nouvelles-modalites-de-connexion-a-l-ANEF",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : fiche outil sur le code de connexion ANEF (à partir du 4 janvier 2027, perte d'accès)",
      url: "https://www.saone-et-loire.gouv.fr/contenu/telechargement/39531/330041/file/MFA%20Usagers%20-%20Fiche%20outil%20aidants-1.pdf",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : guide détaillé du code de connexion ANEF, version 1, décembre 2026",
      url: "https://www.saone-et-loire.gouv.fr/contenu/telechargement/39532/330046/file/MFA%20Usagers%20-%20Guide%20d%C3%A9taill%C3%A9-1.pdf",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : Renforcement de la sécurité des comptes ANEF (deux méthodes, code e-mail valable 15 minutes, application renouvelée toutes les 30 secondes, Centre de contact citoyen)",
      url: "https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Portail ANEF, page d'accueil : bandeau « Information : la connexion ANEF évolue »",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Service-public, annuaire : trouver un point d'accueil numérique",
      url: "https://lannuaire.service-public.gouv.fr/navigation/point_accueil_numerique",
      type: "officiel",
      luLe: "2026-12-14",
    },
  ],
};

export default article;
