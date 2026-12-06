import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 06/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0284 et
 * n° 0285 des 05 et 06/12 : aucun texte sur nos sujets). Famille actualité et
 * démarches du moment (2 sur les dix dernières publications) : une échéance
 * qui approche, la campagne de recensement de janvier 2027.
 * Requête visée : « recensement en ligne » (10 k à 100 k recherches par mois,
 * + 900 % sur trois mois, intention mêlée) et « recensement citoyen »
 * (1 k à 10 k) ; Planificateur de mots clés, France, mesure du 22/11/2026
 * (`docs/seo/VOLUMES.md`). Angle : la personne étrangère qui hésite à répondre.
 * Sources lues le 06/12/2026 : recensement.gouv.fr (site de l'Insee : pages
 * « Répondre au recensement », « À quoi sert le recensement ? »,
 * « Confidentialité des données ») et la loi n° 51-711 du 7 juin 1951,
 * article 6 (Légifrance).
 */
const article: Article = {
  slug: "recensement-etranger",
  titre: "Recensement 2027 : êtes-vous concerné si vous êtes étranger ?",
  titreSeo: "Recensement 2027 : étranger, êtes-vous concerné ?",
  resume: "Recensement de janvier 2027 : qui doit répondre quelle que soit sa nationalité, comment répondre en ligne, et ce que deviennent vos réponses.",
  chapo: "Oui : si vous vivez en France depuis au moins un an, ou pour au moins un an, vous êtes concerné par le recensement, ==quelle que soit votre nationalité==. La prochaine campagne commence le 21 janvier 2027. Vos réponses servent aux statistiques et ne donnent lieu à aucun contrôle administratif.",
  publieLe: "2026-12-06",
  modifieLe: "2026-12-06",
  minutes: 4,
  theme: "Le recensement de la population de 2027 pour les personnes étrangères : qui est concerné, dates, comment répondre, confidentialité",
  motsCles: [
    "recensement en ligne",
    "recensement 2027",
    "recensement étranger",
    "recensement de la population",
    "agent recenseur",
    "recensement obligatoire",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/recensement-mairie.webp",
    alt: "Mairie en briques rouges d'un village, avec une horloge, des drapeaux français et européen au balcon et un escalier devant l'entrée",
    largeur: 1200,
    hauteur: 724,
    credit: "Didier Descouens, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Montrab%C3%A9_-_La_mairie.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que le recensement ?",
    },
    {
      type: "p",
      texte: "Le recensement, c'est le comptage des personnes qui vivent en France. Il est organisé par l'Insee, l'institut public des statistiques, avec les mairies. Il sert à savoir combien d'habitants vivent dans chaque commune, pour décider des écoles, des transports ou des crèches. Selon le [site officiel du recensement](https://recensement.gouv.fr/a-quoi-sert-le-recensement), c'est « un acte civique, obligatoire ».",
    },
    {
      type: "p",
      texte: "Toutes les communes ne sont pas recensées chaque année. Les communes de moins de 10 000 habitants le sont tous les cinq ans. Dans les plus grandes, une partie des logements est tirée au sort chaque année. Voici les dates de la prochaine campagne :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "21 janvier 2027", libelle: "début de la collecte en métropole, aux Antilles, en Guyane et à Mayotte" },
        { valeur: "20 ou 27 février", libelle: "fin de la collecte, selon la taille de la commune" },
        { valeur: "4 février 2027", libelle: "début de la collecte à La Réunion" },
        { valeur: "1 an", libelle: "de résidence en France, passée ou prévue : vous êtes concerné" },
      ],
      source: "[recensement.gouv.fr, « Répondre au recensement »](https://recensement.gouv.fr/repondre-au-recensement), lu le 06/12/2026",
    },
    {
      type: "h2",
      texte: "Êtes-vous concerné si vous êtes étranger ?",
    },
    {
      type: "p",
      texte: "Oui. Le site officiel le dit clairement : « Quelle que soit votre nationalité, si vous résidez en France depuis ou pour au moins 1 an, vous êtes concerné ». La seule condition est donc la durée de vie en France. Le site ne parle pas de titre de séjour, le document qui vous autorise à vivre en France.",
    },
    {
      type: "comparaison",
      titre: "Ce que le recensement fait, et ce qu'il ne fait pas",
      colonnes: [
        { titre: "Il fait", ton: "vert", items: ["Compter les habitants de chaque logement.", "Produire des statistiques **anonymes**.", "Vous laisser répondre en ligne ou sur papier."] },
        { titre: "Il ne fait pas", ton: "rouge", items: ["Un **contrôle administratif ou fiscal**.", "Une demande d'argent : il est gratuit.", "Un échange de vos réponses avec un autre service."] },
      ],
      legende: "Source : recensement.gouv.fr, « Confidentialité des données » et « Répondre au recensement », lus le 06/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Vos réponses au recensement peuvent servir à un contrôle des impôts.",
          vrai: false,
          explication: "La loi du 7 juin 1951 (article 6) l'interdit : elles ne peuvent servir « à des fins de contrôle fiscal ».",
        },
        {
          texte: "Seuls les Français doivent répondre.",
          vrai: false,
          explication: "Toute personne qui réside en France depuis ou pour au moins un an est concernée, quelle que soit sa nationalité.",
        },
        {
          texte: "L'agent recenseur a une carte officielle.",
          vrai: true,
          explication: "Il est nommé par la mairie et porte une carte tricolore avec sa photo.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment répondre ?",
    },
    {
      type: "p",
      texte: "Si votre logement est recensé, un agent recenseur passe chez vous. C'est une personne recrutée par votre mairie. Il vous remet une notice avec vos codes personnels. Vous pouvez répondre en ligne, ou demander des questionnaires papier.",
    },
    {
      type: "etapes",
      titre: "Répondre en 3 étapes",
      etapes: [
        { titre: "Vérifiez la carte", texte: "L'agent montre sa carte tricolore, avec photo, tampon et signature.", quand: "à partir du 21 janvier" },
        { titre: "Gardez la notice", texte: "Elle porte vos codes de connexion au questionnaire en ligne." },
        { titre: "Répondez", texte: "Sur questionnaire-recensement.insee.fr, ou sur papier rendu à l'agent ou à la mairie.", quand: "avant la fin de la collecte" },
      ],
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Le recensement est gratuit. Un site qui vous demande de l'argent pour « vous recenser » est une arnaque.",
        "Ne confondez pas avec le recensement citoyen des jeunes Français de 16 ans, qui prépare la journée défense et citoyenneté.",
      ],
    },
    {
      type: "appli",
      titre: "Vous vivez en France depuis plus d'un an : votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Que deviennent vos réponses ?",
    },
    {
      type: "p",
      texte: "Selon la page [Confidentialité des données](https://recensement.gouv.fr/confidentialite-des-donnees), « l'Insee est le seul organisme habilité à exploiter les questionnaires », de façon anonyme. Vos réponses ne peuvent donner lieu à aucun contrôle administratif ou fiscal. La [loi du 7 juin 1951](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000888573) protège aussi ce secret statistique.",
    },
    {
      type: "p",
      texte: "Un doute sur un site ou un appel ? Lisez notre article sur [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef). Pour remplir le questionnaire en ligne, un conseiller [France Services](/articles/france-services) peut vous aider. Et si vous venez d'arriver, voici [vos premiers pas en France](/articles/premiers-pas-france-etranger-banque-logement-caf-ameli).",
    },
  ],
  faq: [
    {
      question: "Le recensement est-il obligatoire ?",
      reponse: "Oui. Le site officiel du recensement le présente comme « un acte civique, obligatoire, qui concerne tout le monde ». Si votre logement fait partie de la collecte, répondez avant la fin de la campagne, en ligne ou sur papier. Le recensement est gratuit : personne ne doit vous demander d'argent.",
    },
    {
      question: "Qui est concerné par le recensement ?",
      reponse: "Toute personne qui réside en France depuis au moins un an, ou qui compte y rester au moins un an, quelle que soit sa nationalité. Les communes de moins de 10 000 habitants sont recensées tous les cinq ans ; dans les plus grandes, une partie des logements l'est chaque année.",
    },
    {
      question: "Comment reconnaître un agent recenseur ?",
      reponse: "L'agent recenseur est recruté par votre mairie et nommé par le maire. Il porte une carte tricolore avec sa photo, un tampon et une signature. En cas de doute, appelez votre mairie avant de répondre. Il vous remet une notice avec vos codes pour répondre en ligne.",
    },
  ],
  sources: [
    {
      titre: "Recensement.gouv.fr (Insee) : Répondre au recensement (dates de la collecte 2027, qui est concerné, agent recenseur)",
      url: "https://recensement.gouv.fr/repondre-au-recensement",
      type: "officiel",
      luLe: "2026-12-06",
    },
    {
      titre: "Recensement.gouv.fr (Insee) : Confidentialité des données",
      url: "https://recensement.gouv.fr/confidentialite-des-donnees",
      type: "officiel",
      luLe: "2026-12-06",
    },
    {
      titre: "Recensement.gouv.fr (Insee) : À quoi sert le recensement ?",
      url: "https://recensement.gouv.fr/a-quoi-sert-le-recensement",
      type: "officiel",
      luLe: "2026-12-06",
    },
    {
      titre: "Légifrance : loi n° 51-711 du 7 juin 1951 sur l'obligation, la coordination et le secret en matière de statistiques (article 6)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000888573",
      type: "juridique",
      luLe: "2026-12-06",
    },
  ],
};

export default article;
