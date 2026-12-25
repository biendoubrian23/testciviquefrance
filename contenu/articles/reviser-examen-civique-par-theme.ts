import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 25/12/2026, famille « Test Civique
 * pratique » (0 sur les dix derniers articles), format court et visuel.
 * Requête : « réviser examen civique » (100 à 1 k, Planificateur du
 * 20/12/2026, France, French).
 * Sources lues le 25/12/2026 : arrêté du 10 octobre 2025, article 3
 * (Légifrance, lu par Chrome) pour la répartition des 40 questions ; page
 * « Informations générales sur l'examen civique » du ministère de l'Intérieur
 * (formation-civique.interieur.gouv.fr) pour le format et la préparation
 * gratuite. Ce que fait la plateforme relu dans le code le 25/12/2026 :
 * `app/test-gratuit/TestGratuit.tsx` (10 questions, sans compte, liste
 * « À revoir » avec le nombre d'erreurs par thème) et `lib/data/categories.ts`
 * (6 thèmes d'entraînement).
 */
const article: Article = {
  slug: "reviser-examen-civique-par-theme",
  titre: "Réviser l'examen civique par thème : 2 thèmes font 22 questions sur 40, par où commencer ?",
  titreSeo: "Réviser l'examen civique : quel thème d'abord ?",
  resume: "Combien de questions par thème à l'examen civique, où sont les 12 mises en situation, et comment trouver votre point faible avant de réviser.",
  chapo: "À l'examen civique, les 40 questions ne pèsent pas pareil selon le thème. Deux thèmes, les ==principes et valeurs== et les ==droits et devoirs==, font 22 questions, dont les 12 mises en situation. Commencez par trouver votre point faible, puis révisez dans l'ordre de ce qui rapporte le plus.",
  publieLe: "2026-12-25",
  modifieLe: "2026-12-25",
  minutes: 6,
  theme: "Réviser l'examen civique par thème : la répartition officielle des 40 questions (arrêté du 10 octobre 2025, article 3), les mises en situation, et une méthode pour trouver son point faible",
  motsCles: [
    "réviser examen civique",
    "réviser examen civique par thème",
    "examen civique nombre de questions par thème",
    "examen civique mises en situation",
    "entraînement examen civique",
  ],
  rubrique: "preparation",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/reviser-examen-civique-par-theme.webp",
    alt: "Une rangée de feutres de couleur alignés côte à côte, du jaune au rose",
    largeur: 1024,
    hauteur: 683,
    credit: "Rene Mensen, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/44206268@N07/12258455276",
  },
  blocs: [
    {
      type: "h2",
      texte: "Combien de questions par thème à l'examen civique ?",
    },
    {
      type: "p",
      texte: "L'examen civique est un QCM, un questionnaire à choix multiples : 40 questions, 45 minutes, une seule bonne réponse sur 4. Le texte qui fixe le programme, l'[arrêté du 10 octobre 2025](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620), dit combien de questions vient de chaque thème (article 3). Voici la répartition, la même pour tout le monde :",
    },
    {
      type: "tableau",
      entetes: ["Thème officiel", "Questions", "Dont mises en situation", "Ce qui est demandé"],
      lignes: [
        ["Principes et valeurs de la République", "11", "6", "Devise et symboles (3), laïcité (2)"],
        ["Droits et devoirs", "11", "6", "Droits fondamentaux (2), obligations (3)"],
        ["Histoire, géographie et culture", "8", "0", "Périodes et personnages (3), territoires (3), patrimoine (2)"],
        ["Système institutionnel et politique", "6", "0", "Démocratie et vote (3), organisation de la République (2), Europe (1)"],
        ["Vivre dans la société française", "4", "0", "S'installer, se soigner, travailler, l'école (1 chacun)"],
      ],
      legende: "Source : arrêté du 10 octobre 2025, article 3 (Légifrance), lu le 25/12/2026.",
    },
    {
      type: "p",
      texte: "Une mise en situation décrit un cas de la vie courante et vous demande la bonne réaction. Les 12 mises en situation tombent toutes dans les deux premiers thèmes. Les chiffres à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "22 sur 40", libelle: "questions sur les principes et sur les droits et devoirs" },
        { valeur: "12", libelle: "mises en situation, toutes dans ces deux thèmes" },
        { valeur: "32", libelle: "bonnes réponses pour réussir, soit 80 %" },
        { valeur: "8", libelle: "erreurs au plus, sur tout l'examen" },
      ],
      source: "[Arrêté du 10 octobre 2025, article 3](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620) et [ministère de l'Intérieur](https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/), lus le 25/12/2026",
    },
    {
      type: "appli",
      titre: "Trouvez votre thème faible en 10 questions, puis entraînez-vous dessus",
      points: [
        "Faites le test gratuit : 10 questions, sans inscription, avec vos erreurs classées par thème.",
        "Entraînez-vous thème par thème : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
      ],
      bouton: "Faire le test gratuit",
      lien: "cours",
      ecran: {
        thematique: "Droits et devoirs",
        question: "Payer ses impôts, en France, c'est :",
        choix: ["Un choix personnel", "Une obligation pour tous", "Réservé aux Français"],
        reponse: 1,
        explication: "Payer l'impôt est une obligation pour toutes les personnes qui y sont soumises, françaises ou étrangères. Il finance les services publics.",
      },
    },
    {
      type: "h2",
      texte: "Comment trouver votre point faible ?",
    },
    {
      type: "p",
      texte: "Huit erreurs, c'est peu : aucun thème ne peut être laissé de côté. Mais réviser tout au même rythme fait perdre du temps. Mieux vaut d'abord savoir où vous perdez des points, puis travailler ce thème en priorité.",
    },
    {
      type: "p",
      texte: "L'examen existe pour la carte de séjour pluriannuelle, une carte de 2 à 4 ans. Il existe aussi pour la carte de résident, la carte de 10 ans. Voici une méthode simple, valable pour les deux, dans l'ordre :",
    },
    {
      type: "etapes",
      titre: "Trouver son point faible, puis le travailler",
      etapes: [
        { titre: "Faites un test court", texte: "10 questions mêlées, pour voir dans quels thèmes vous faites des erreurs.", quand: "10 minutes" },
        { titre: "Classez vos erreurs", texte: "Le thème qui compte le plus d'erreurs passe en premier.", quand: "tout de suite" },
        { titre: "Révisez ce thème", texte: "La fiche officielle du thème, puis des questions sur ce seul thème.", quand: "quelques jours" },
        { titre: "Apprenez les listes officielles", texte: "Les questions de connaissance sont publiées par le ministère, pour la carte pluriannuelle et pour la carte de résident." },
        { titre: "Refaites un test complet", texte: "40 questions en 45 minutes, pour vérifier que les erreurs ont changé de place." },
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Toutes les questions de l'examen sont publiées à l'avance.",
          vrai: false,
          explication: "Non. Seules les questions de connaissance sont rendues publiques (arrêté du 10 octobre 2025, article 3). Les mises en situation ne le sont pas.",
        },
        {
          texte: "L'histoire est le thème qui compte le plus de questions.",
          vrai: false,
          explication: "Non. Elle compte 8 questions. Les principes et valeurs, et les droits et devoirs, en comptent 11 chacun.",
        },
        {
          texte: "On peut se préparer sans rien payer.",
          vrai: true,
          explication: "Oui. Le ministère le rappelle : ses fiches et ses listes de questions sont gratuites, sur formation-civique.interieur.gouv.fr.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment réviser les deux sortes de questions ?",
    },
    {
      type: "p",
      texte: "Les 28 questions de connaissance et les 12 mises en situation ne se révisent pas de la même façon. Les premières demandent de la mémoire, les secondes demandent de comprendre une règle et de l'appliquer à un cas :",
    },
    {
      type: "comparaison",
      titre: "Deux sortes de questions, deux façons de réviser",
      colonnes: [
        {
          titre: "Questions de connaissance (28)",
          ton: "bleu",
          items: [
            "Publiées : listes officielles pour la carte pluriannuelle et pour la carte de résident.",
            "Dans les 5 thèmes.",
            "Apprenez les dates, les noms, les chiffres.",
            "Refaites les questions ratées jusqu'à les réussir.",
          ],
        },
        {
          titre: "Mises en situation (12)",
          ton: "violet",
          items: [
            "Non publiées.",
            "Seulement en principes et valeurs, et en droits et devoirs.",
            "Comprenez le principe : laïcité, égalité, liberté.",
            "Demandez-vous ce que la loi permet ou interdit.",
          ],
        },
      ],
      legende: "Source : arrêté du 10 octobre 2025, article 3, et ministère de l'Intérieur, lus le 25/12/2026.",
    },
    {
      type: "p",
      texte: "Par exemple, une mise en situation sur la laïcité ne demande pas la date d'une loi. Elle vous demande si un agent de mairie peut porter un signe religieux, ou si un usager peut le faire. Pour vous entraîner sur ce type de cas, essayez cette question :",
    },
    {
      type: "qcm",
      thematique: "Principes et valeurs de la République",
      question: "Dans une mairie, qui doit rester neutre et ne pas montrer sa religion ?",
      choix: ["Les personnes qui viennent faire une démarche", "Les agents qui travaillent à la mairie", "Tout le monde, agents et usagers"],
      reponse: 1,
      explication: "La neutralité s'impose aux agents du service public. Les usagers, eux, gardent la liberté de montrer leur religion, dans le respect de l'ordre public.",
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "Pour organiser vos semaines, suivez notre [plan de révision en 30 jours](/articles/preparer-examen-civique). Pour vous mettre en conditions réelles, lisez comment se passe une [simulation de l'examen civique](/articles/simulation-examen-civique). Les pièges les plus courants sont dans notre page sur [les erreurs fréquentes au QCM](/articles/erreurs-frequentes-test-civique-2026-pieges-qcm). Les fiches gratuites du ministère sont présentées dans [le site officiel de la formation civique](/articles/formation-civique-site-officiel).",
    },
  ],
  faq: [
    {
      question: "Combien de questions par thème à l'examen civique ?",
      reponse: "L'examen compte 40 questions, réparties par l'arrêté du 10 octobre 2025 (article 3). Il y en a 11 sur les principes et valeurs, et 11 sur les droits et devoirs. Il y en a 8 sur l'histoire, la géographie et la culture, 6 sur les institutions et 4 sur la vie en société.",
    },
    {
      question: "Combien y a-t-il de mises en situation à l'examen civique ?",
      reponse: "Il y en a 12 sur 40 : 6 dans le thème des principes et valeurs de la République, et 6 dans celui des droits et devoirs. Une mise en situation décrit un cas de la vie courante. Ces questions ne sont pas publiées à l'avance, contrairement aux 28 questions de connaissance.",
    },
    {
      question: "Comment réviser l'examen civique ?",
      reponse: "Commencez par un test court pour repérer le thème où vous faites le plus d'erreurs. Révisez-le avec la fiche officielle, apprenez les listes de questions publiées par le ministère, puis refaites un examen complet de 40 questions en 45 minutes. Il faut 32 bonnes réponses pour réussir.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : arrêté du 10 octobre 2025 relatif au programme, aux épreuves et aux modalités d'organisation de l'examen civique (article 3)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052381620",
      type: "juridique",
      luLe: "2026-12-25",
    },
    {
      titre: "Ministère de l'Intérieur : informations générales sur l'examen civique",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
      type: "officiel",
      luLe: "2026-12-25",
    },
  ],
};

export default article;
