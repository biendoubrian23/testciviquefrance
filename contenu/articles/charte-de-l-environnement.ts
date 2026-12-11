import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 11/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0288 et 0289
 * des 10 et 11/12 : aucun texte sur nos sujets ; flux officiels : rien sur
 * 7 jours). L'actualité et les démarches du moment retombent à 2 sur dix,
 * mais aucun texte officiel ni aucune échéance n'offrait de sujet mesuré ce
 * jour (le budget 2027 est traité par la mise à jour de
 * `timbre-naturalisation-1000-euros-senat`). Requête visée : « charte de
 * l'environnement » (1 k à 10 k recherches par mois, + 900 % ; Planificateur
 * de mots clés, France, mesure du 11/11/2026, `docs/seo/VOLUMES.md`). Le
 * référentiel de l'examen la cite parmi « les principaux textes garants des
 * droits fondamentaux », avec la Constitution de 1958 et la Déclaration de
 * 1789, et la liste officielle CR demande « Que prévoit la Charte de
 * l'environnement ? ». Sources lues le 11/12/2026 : texte de la Charte et
 * Constitution (préambule, article 34) sur conseil-constitutionnel.fr ; loi
 * constitutionnelle n° 2005-205 du 1er mars 2005 sur Légifrance ; fiches
 * officielles « Présentation des principaux textes (3/3) : La Charte de
 * l'environnement » et « Adopter une attitude respectueuse vis-à-vis de
 * l'environnement » ; listes officielles CSP et CR.
 */
const article: Article = {
  slug: "charte-de-l-environnement",
  titre: "Que prévoit la Charte de l'environnement ? La réponse simple, pour l'examen civique",
  titreSeo: "Charte de l'environnement : ce qu'elle prévoit",
  resume: "La Charte de l'environnement de 2004 donne à chacun le droit à un environnement sain et le devoir de le protéger. Ses 10 articles, expliqués simplement.",
  chapo: "La Charte de l'environnement de 2004 dit deux choses : ==chacun a le droit de vivre dans un environnement sain, et chacun a le devoir de le protéger==. Elle fait partie de la Constitution depuis 2005. L'examen civique la cite parmi les grands textes qui protègent vos droits.",
  publieLe: "2026-12-11",
  modifieLe: "2026-12-11",
  minutes: 4,
  theme: "La Charte de l'environnement de 2004 : son histoire, son entrée dans la Constitution en 2005, ses 10 articles (droit à un environnement sain, devoir de le protéger, principe de précaution, développement durable), les gestes du quotidien et les questions des listes officielles de l'examen civique",
  motsCles: [
    "charte de l'environnement",
    "charte de l'environnement 2004",
    "que prévoit la charte de l'environnement",
    "charte de l'environnement résumé",
    "principe de précaution",
    "charte de l'environnement examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/charte-environnement-paysage.webp",
    alt: "Vallée boisée du sud de la France entre deux falaises calcaires, sous un ciel clair",
    largeur: 1023,
    hauteur: 699,
    credit: "crabchick, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/62327186@N00/2704095196",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la Charte de l'environnement ?",
    },
    {
      type: "p",
      texte: "C'est un texte court : une introduction et 10 articles. Il dit que la protection de la nature est vitale, pour la France et pour les générations futures ([fiche officielle de la formation civique](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/droits-et-devoirs/droits-fondamentaux/les-principaux-textes-la-charte-de-lenvironnement/)).",
    },
    {
      type: "p",
      texte: "Sa force vient de sa place. La Constitution est le texte le plus haut du droit français. Depuis 2005, son préambule, c'est-à-dire son introduction, cite la Charte à côté de la Déclaration de 1789. Une loi ne peut donc pas la contredire.",
    },
    {
      type: "frise",
      titre: "La Charte, en trois dates",
      dates: [
        { date: "2002", texte: "Au Sommet mondial sur le développement durable, Jacques Chirac dit : « Notre maison brûle et nous regardons ailleurs. »" },
        { date: "2004", texte: "Après deux ans de discussion, la Charte est validée." },
        { date: "1er mars 2005", texte: "Une loi constitutionnelle l'ajoute à la **Constitution**.", fort: true },
      ],
    },
    {
      type: "h2",
      texte: "Que disent ses 10 articles ?",
    },
    {
      type: "p",
      texte: "Le cœur tient en deux phrases. Article 1 : « Chacun a le droit de vivre dans un environnement équilibré et respectueux de la santé. » Article 2 : « Toute personne a le devoir de prendre part à la préservation et à l'amélioration de l'environnement » ([texte de la Charte](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/charte-de-l-environnement-de-2004)). Les autres articles se rangent ainsi :",
    },
    {
      type: "comparaison",
      titre: "Ce que la Charte donne, ce qu'elle demande",
      colonnes: [
        { titre: "Vos droits", ton: "vert", items: ["Vivre dans un environnement sain (art. 1).", "Accéder aux informations sur l'environnement (art. 7).", "Participer aux décisions publiques qui le touchent (art. 7)."] },
        { titre: "Vos devoirs", ton: "ambre", items: ["Protéger et améliorer l'environnement (art. 2).", "Éviter les dégâts que vous pourriez causer (art. 3).", "Réparer les dommages que vous causez (art. 4)."] },
        { titre: "Pour l'État", ton: "bleu", items: ["Le principe de précaution (art. 5).", "Le développement durable (art. 6).", "L'éducation, la recherche, l'action internationale (art. 8 à 10)."] },
      ],
      legende: "Source : Charte de l'environnement de 2004, articles 1 à 10 (conseil-constitutionnel.fr), lue le 11/12/2026.",
    },
    {
      type: "p",
      texte: "Deux mots à connaître. Le **principe de précaution** : si un danger grave pour la nature est possible, même sans certitude scientifique, l'État doit évaluer le risque et agir. Le **développement durable** : répondre aux besoins d'aujourd'hui sans priver les générations futures de répondre aux leurs.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La Charte de l'environnement ne concerne que l'État et les entreprises.",
          vrai: false,
          explication: "Article 2 : « toute personne » a le devoir de protéger l'environnement, vous compris.",
        },
        {
          texte: "La Charte de l'environnement a la même valeur que la Constitution.",
          vrai: true,
          explication: "Le préambule de la Constitution la cite depuis la loi constitutionnelle du 1er mars 2005.",
        },
        {
          texte: "Une personne qui abîme l'environnement doit contribuer à réparer les dégâts.",
          vrai: true,
          explication: "Article 4 : chacun contribue à réparer les dommages qu'il cause, dans les conditions fixées par la loi.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire au quotidien ?",
    },
    {
      type: "p",
      texte: "La fiche officielle sur l'environnement relie ce devoir aux valeurs de la République. Elle donne des gestes simples, à la portée de tous ([fiche « Adopter une attitude respectueuse vis-à-vis de l'environnement »](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/droits-et-devoirs/obligations-et-devoirs-des-personnes-residant-en-france/obligations-et-devoirs-des-personnes-residants-en-france-adopter-une-attitude-respectueuse-vis-a-vis-de-environnement/)) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Trier ses déchets et réduire le plastique.",
        "Éviter le gaspillage de nourriture et d'énergie.",
        "Prendre les transports en commun ou le vélo.",
        "Ne rien jeter dans les rues, les parcs et les espaces communs.",
      ],
    },
    {
      type: "appli",
      titre: "La Charte de l'environnement tombe à l'examen : entraînez-vous dessus",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les droits et devoirs.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Droits et devoirs",
        question: "Selon la Charte de l'environnement, qui doit protéger l'environnement ?",
        choix: ["Seulement l'État", "Toute personne", "Seulement les entreprises"],
        reponse: 1,
        explication: "Article 2 : toute personne a le devoir de prendre part à la préservation de l'environnement.",
      },
    },
    {
      type: "h2",
      texte: "Que demande l'examen civique sur la Charte ?",
    },
    {
      type: "p",
      texte: "La [liste officielle CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/), pour la carte de résident, demande « Que prévoit la Charte de l'environnement ? ». La [liste officielle CSP](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/), pour la carte pluriannuelle, parle des déchets. Voici une question type :",
    },
    {
      type: "qcm",
      thematique: "Droits et devoirs",
      question: "Que prévoit la Charte de l'environnement de 2004 ?",
      choix: ["Le droit de vivre dans un environnement sain, et le devoir de le protéger", "L'interdiction de toutes les voitures", "Une amende pour chaque déchet mal trié"],
      reponse: 0,
      explication: "Articles 1 et 2 de la Charte : un droit pour chacun, et un devoir pour toute personne.",
    },
    {
      type: "p",
      texte: "Pour réviser les autres grands textes, lisez aussi [la Constitution de 1958](/articles/constitution-1958), [la Déclaration des droits de l'homme et du citoyen](/articles/ddhc-declaration-droits-homme-citoyen) et [l'État de droit](/articles/etat-de-droit).",
    },
  ],
  faq: [
    {
      question: "Que prévoit la Charte de l'environnement ?",
      reponse: "Elle prévoit que chacun a le droit de vivre dans un environnement équilibré et respectueux de la santé, et que toute personne a le devoir de le protéger. Elle pose aussi le principe de précaution et demande aux politiques publiques de promouvoir un développement durable.",
    },
    {
      question: "Quand la Charte de l'environnement a-t-elle été intégrée à la Constitution ?",
      reponse: "Par la loi constitutionnelle n° 2005-205 du 1er mars 2005. Depuis, le préambule de la Constitution de 1958 cite la Charte de l'environnement de 2004. Il la place à côté de la Déclaration de 1789 et du Préambule de 1946.",
    },
    {
      question: "Combien d'articles compte la Charte de l'environnement ?",
      reponse: "Elle compte 10 articles, précédés d'une introduction. Les articles 1 et 2 sont les plus connus : le droit à un environnement sain et le devoir de le protéger. L'article 5 pose le principe de précaution, l'article 6 le développement durable.",
    },
  ],
  sources: [
    {
      titre: "Conseil constitutionnel : Charte de l'environnement de 2004 (texte intégral, articles 1 à 10)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/charte-de-l-environnement-de-2004",
      type: "juridique",
      luLe: "2026-12-11",
    },
    {
      titre: "Conseil constitutionnel : Constitution du 4 octobre 1958 en vigueur (préambule et article 34)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-11",
    },
    {
      titre: "Légifrance : loi constitutionnelle n° 2005-205 du 1er mars 2005 relative à la Charte de l'environnement",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000000790249",
      type: "officiel",
      luLe: "2026-12-11",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « Présentation des principaux textes (3/3) : La Charte de l'environnement »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/droits-et-devoirs/droits-fondamentaux/les-principaux-textes-la-charte-de-lenvironnement/",
      type: "officiel",
      luLe: "2026-12-11",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « Adopter une attitude respectueuse vis-à-vis de l'environnement »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/droits-et-devoirs/obligations-et-devoirs-des-personnes-residant-en-france/obligations-et-devoirs-des-personnes-residants-en-france-adopter-une-attitude-respectueuse-vis-a-vis-de-environnement/",
      type: "officiel",
      luLe: "2026-12-11",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de résident (CR)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-11",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de séjour pluriannuelle (CSP)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-11",
    },
  ],
};

export default article;
