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
 */
const article: Article = {
  slug: "anef-code-connexion",
  titre: "ANEF : bientôt un code à chaque connexion, ce qu'il faut préparer",
  titreSeo: "Connexion ANEF : le code par e-mail ou appli",
  resume: "La connexion à l'ANEF va demander un code en plus du mot de passe : par e-mail ou par une application. Ce qui change et ce qu'il faut vérifier dès maintenant.",
  chapo: "Pour entrer dans votre compte ANEF (le site de vos démarches de séjour), il faudra bientôt ==un code en plus du mot de passe==. Vous le recevrez par e-mail ou dans une application sur votre téléphone. Le ministère de l'Intérieur l'annonce « très bientôt », sans date publiée au 14 décembre 2026.",
  publieLe: "2026-12-14",
  modifieLe: "2026-12-14",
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
      texte: "Demain, il faudra aussi un **code envoyé par un second moyen**. Le ministère appelle cela « l'authentification multifacteur » (MFA) : une deuxième preuve que c'est bien vous. Le but est de protéger votre compte contre les accès non autorisés ([page du ministère](https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef)). Voici la connexion, une fois le changement en place :",
    },
    {
      type: "etapes",
      titre: "La connexion ANEF, en trois temps",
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
      texte: "À la première connexion après le changement, l'ANEF vous demandera de **choisir votre méthode**. Vous pourrez la changer ensuite, à tout moment, dans votre profil. Voici les deux méthodes côte à côte :",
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
            "Il faut avoir votre téléphone avec vous.",
          ],
        },
      ],
      legende: "Source : ministère de l'Intérieur, « Renforcement de la sécurité des comptes ANEF », lue le 14/12/2026.",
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
          texte: "La date de mise en place est publiée.",
          vrai: false,
          explication: "Au 14/12/2026, le ministère et le portail ANEF disent « très bientôt », sans date.",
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
      texte: "Un code e-mail expire après 15 minutes : passé ce délai, reconnectez-vous pour en recevoir un nouveau. Pour les autres blocages, voyez [nos solutions aux problèmes de connexion ANEF](/articles/anef-mon-compte-connexion-probleme-solution-2026) et [comment créer votre compte pas à pas](/articles/compte-anef-creer-2026-guide-pas-a-pas). Un faux message vous demande votre code ? Lisez [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef).",
    },
  ],
  faq: [
    {
      question: "Comment recevoir le code ANEF ?",
      reponse: "À la première connexion après le changement, vous choisirez entre deux méthodes. La première : un code envoyé à l'adresse e-mail de votre compte ANEF, valable 15 minutes. La seconde : une application d'authentification sur votre téléphone, dont le code change toutes les 30 secondes.",
    },
    {
      question: "Quand le code de connexion ANEF sera-t-il obligatoire ?",
      reponse: "Le ministère de l'Intérieur ne donne pas encore de date. Au 14 décembre 2026, sa page et le portail ANEF annoncent le changement « très bientôt ». Vérifiez dès maintenant que vous pouvez ouvrir la boîte e-mail liée à votre compte.",
    },
    {
      question: "Que faire si je n'ai plus accès à l'e-mail de mon compte ANEF ?",
      reponse: "Contactez le Centre de contact citoyen avant la mise en place. C'est l'assistance gratuite du ministère : par le site de l'ANEF ou au 0 806 001 620, du lundi au vendredi, de 9 h à 17 h. Une application d'authentification est aussi possible.",
    },
  ],
  sources: [
    {
      titre: "Ministère de l'Intérieur (DGEF) : Renforcement de la sécurité des comptes ANEF (deux méthodes, code e-mail valable 15 minutes, application renouvelée toutes les 30 secondes, Centre de contact citoyen)",
      url: "https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef",
      type: "officiel",
      luLe: "2026-12-14",
    },
    {
      titre: "Portail ANEF, page d'accueil : bandeau « Information : la connexion ANEF évolue »",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/",
      type: "officiel",
      luLe: "2026-12-14",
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
