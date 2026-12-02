import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 02/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0280 et
 * n° 0281 des 01 et 02/12 : aucun texte sur nos sujets). Famille Test Civique
 * pratique (0 sur les dix dernières publications), avec un pont vers la
 * famille examen.
 * Requêtes visées : « simulation examen civique », « simulateur examen
 * civique » et « examen civique en ligne » (100 à 1 k recherches par mois
 * chacune ; Planificateur de mots clés, France, mesures du 15/11 et du
 * 01/12/2026).
 * Sources lues le 02/12/2026 : arrêté du 10 octobre 2025 (art. 2, 3 et 4,
 * Légifrance) ; formation-civique.interieur.gouv.fr (informations générales
 * sur l'examen civique) ; Assemblée nationale, question écrite n° 11488 et
 * réponse du ministère de l'Intérieur (JO du 11/08/2026).
 * Le produit : relu dans le code le 02/12/2026
 * (`app/dashboard/examens/nouveau/page.tsx` : 40 questions, 45 minutes,
 * réussite à 32 sur 40, correction avec la thématique de chaque question).
 * Non écrit : le retour possible aux questions précédentes le jour de
 * l'examen (rien de sûr dans les textes lus).
 */
const article: Article = {
  slug: "simulation-examen-civique",
  titre: "Simulation de l'examen civique : 40 questions, 45 minutes, 32 bonnes réponses à viser",
  titreSeo: "Simulation examen civique : 40 questions, 45 min",
  resume: "Simuler l'examen civique chez vous : les règles officielles à reproduire (40 questions, 45 minutes, 32 sur 40) et la méthode en 4 étapes.",
  chapo: "Une simulation de l'examen civique, c'est un examen d'entraînement qui reprend les règles officielles : ==40 questions en 45 minutes==, et ==32 bonnes réponses== pour réussir. Faite dans les vraies conditions, elle vous montre votre niveau réel et les thèmes à revoir avant le jour J.",
  publieLe: "2026-12-02",
  modifieLe: "2026-12-02",
  minutes: 4,
  theme: "Simuler l'examen civique chez soi dans les conditions officielles : format, répartition des questions, méthode, lecture du score",
  motsCles: [
    "simulation examen civique",
    "simulateur examen civique",
    "examen civique en ligne",
    "examen blanc examen civique",
    "test examen civique",
    "entraînement examen civique",
  ],
  rubrique: "preparation",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/simulation-examen-civique.webp",
    alt: "Un bureau vu de dessus, avec un ordinateur portable ouvert, un réveil, un carnet et une plante verte",
    largeur: 1024,
    hauteur: 683,
    credit: "ProFlowers.com, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/127365614@N08/16182138494",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qu'une simulation de l'examen civique ?",
    },
    {
      type: "p",
      texte: "L'examen civique est un test de connaissances sur la France. Il est exigé pour une première carte de séjour pluriannuelle (une carte de 2 à 4 ans) et pour une carte de résident (une carte de 10 ans). Il l'est aussi pour la naturalisation. Une simulation reprend ses règles, fixées par l'[arrêté du 10 octobre 2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620) :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "40", libelle: "questions à choix multiples" },
        { valeur: "45 min", libelle: "au plus pour répondre" },
        { valeur: "32 / 40", libelle: "bonnes réponses pour réussir (80 %)" },
        { valeur: "1 sur 4", libelle: "une seule bonne réponse parmi 4 choix" },
      ],
      source: "[arrêté du 10 octobre 2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620), art. 2 à 4, et [site du ministère](https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/), lus le 02/12/2026",
    },
    {
      type: "p",
      texte: "Le jour J, l'épreuve se passe dans un centre agréé, sur tablette ou ordinateur. Elle coûte de 60 à 80 € selon le centre, d'après le ministère de l'Intérieur ([réponse à la question n° 11488](https://questions.assemblee-nationale.fr/q17/17-11488QE.htm)). S'entraîner avant évite de payer un second passage.",
    },
    {
      type: "h2",
      texte: "Où se trouvent les questions qui comptent ?",
    },
    {
      type: "p",
      texte: "Les 40 questions ne pèsent pas toutes pareil. Deux thématiques font ==22 questions sur 40==, dont les 12 mises en situation : des cas de la vie courante où vous choisissez la bonne attitude. Une bonne simulation respecte ce poids :",
    },
    {
      type: "tableau",
      entetes: ["Thématique officielle", "Questions", "Dont mises en situation"],
      lignes: [
        ["Principes et valeurs de la République", "11", "6"],
        ["Droits et devoirs", "11", "6"],
        ["Histoire, géographie et culture", "8", "0"],
        ["Système institutionnel et politique", "6", "0"],
        ["Vivre dans la société française", "4", "0"],
      ],
      legende: "Source : arrêté du 10 octobre 2025, art. 3, lu le 02/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "L'examen civique officiel se passe en ligne, depuis chez vous.",
          vrai: false,
          explication: "Il se passe dans un centre d'examen agréé, sur tablette ou ordinateur (site du ministère).",
        },
        {
          texte: "Une question laissée sans réponse fait perdre un point.",
          vrai: false,
          explication: "Elle vaut 0, comme une mauvaise réponse, sans pénalité en plus (arrêté, art. 3). Répondez à tout.",
        },
        {
          texte: "Après un échec, vous pouvez repasser l'examen.",
          vrai: true,
          explication: "Autant de fois que nécessaire, selon le ministère (réponse à la question n° 11488).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment faire une simulation utile, chez vous ?",
    },
    {
      type: "p",
      texte: "Le plus important est de recréer la pression du temps. 45 minutes pour 40 questions, c'est un peu plus d'une minute par question. Coupez votre téléphone, fermez vos notes et faites l'épreuve d'une traite, à l'heure où vous serez le plus en forme :",
    },
    {
      type: "etapes",
      titre: "Une simulation en 4 étapes",
      etapes: [
        { titre: "Révisez d'abord", texte: "Lisez les fiches et les listes de questions du site officiel.", quand: "la semaine avant" },
        { titre: "Lancez le chrono", texte: "40 questions, 45 minutes, sans aide ni pause.", quand: "45 min" },
        { titre: "Comptez votre score", texte: "32 bonnes réponses ou plus : le niveau est là.", quand: "à la fin" },
        { titre: "Revoyez vos erreurs", texte: "Classez-les par thématique, puis révisez les plus faibles.", quand: "le lendemain" },
      ],
    },
    {
      type: "appli",
      titre: "Faites votre simulation chez vous, avec le chrono et la correction",
      points: [
        "Faites le test de niveau gratuit : il vous donne votre score par thème.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Passez des examens blancs de 40 questions en 45 minutes, corrigés question par question.",
      ],
      bouton: "Me tester gratuitement",
      ecran: {
        thematique: "Principes et valeurs de la République",
        question: "Quelle est la devise de la République française ?",
        choix: ["Liberté, Égalité, Fraternité", "Travail, Famille, Patrie", "Unité, Paix, Justice"],
        reponse: 0,
        explication: "La devise est inscrite à l'article 2 de la Constitution.",
      },
    },
    {
      type: "h2",
      texte: "Et après la simulation ?",
    },
    {
      type: "p",
      texte: "Sous 32, révisez d'abord vos thèmes faibles avec [notre plan en 4 semaines](/articles/preparer-examen-civique). À 32 ou plus deux fois de suite, préparez le jour J avec [nos conseils pour réussir du premier coup](/articles/comment-reussir-test-civique-premier-coup). Le site du ministère est expliqué dans [notre mode d'emploi](/articles/formation-civique-site-officiel), et [notre page sur les résultats](/articles/resultat-examen-civique) dit quand arrive le vrai.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Une simulation n'est utile que dans les vraies conditions : 40 questions, 45 minutes, sans aide. Visez 32 bonnes réponses, et révisez d'abord les deux thématiques qui pèsent le plus. Vous ne savez pas si l'examen vous concerne ? [Vérifiez-le en une minute](/eligibilite-examen-civique).",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Comment se passe l'examen civique ?",
      reponse: "C'est un questionnaire de 40 questions à choix multiples, en français, à faire en 45 minutes au plus dans un centre agréé, sur tablette ou ordinateur. Il y a une seule bonne réponse parmi 4. Il faut 32 bonnes réponses sur 40 pour réussir (arrêté du 10 octobre 2025).",
    },
    {
      question: "Peut-on passer l'examen civique en ligne ?",
      reponse: "Non, pas depuis chez vous : l'examen officiel se passe dans un centre agréé, sur tablette ou ordinateur. En revanche, vous pouvez vous entraîner en ligne, avec les fiches et les listes de questions du site du ministère, ou avec des examens blancs.",
    },
    {
      question: "Combien de questions faut-il réussir à l'examen civique ?",
      reponse: "Il faut au moins 32 bonnes réponses sur 40, soit 80 %. Une mauvaise réponse et une absence de réponse valent toutes les deux 0 : il vaut donc mieux répondre à toutes les questions. Vous pouvez repasser l'examen en cas d'échec.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : arrêté du 10 octobre 2025 relatif à l'examen civique (art. 2, 3 et 4 : seuil, répartition des questions, durée)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620",
      type: "juridique",
      luLe: "2026-12-02",
    },
    {
      titre: "Ministère de l'Intérieur : informations générales sur l'examen civique (formation-civique.interieur.gouv.fr)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
      type: "officiel",
      luLe: "2026-12-02",
    },
    {
      titre: "Assemblée nationale : question écrite n° 11488, réponse du ministère de l'Intérieur (JO du 11/08/2026)",
      url: "https://questions.assemblee-nationale.fr/q17/17-11488QE.htm",
      type: "officiel",
      luLe: "2026-12-02",
    },
  ],
};

export default article;
