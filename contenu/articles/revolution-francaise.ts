import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 04/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0282 et
 * n° 0283 des 03 et 04/12 : aucun texte sur nos sujets). Famille examen
 * civique (2 sur les dix dernières publications), thématique officielle
 * « Histoire, géographie et culture ».
 * Requête visée : « révolution française » (10 k à 100 k recherches par mois ;
 * Planificateur de mots clés, France, mesures du 22/11 et du 30/11/2026).
 * Sources lues le 04/12/2026 : formation-civique.interieur.gouv.fr, fiches
 * « La fin de la monarchie absolue et le début de la Ière République
 * (1789-1792) », « La Ière République (1792-1804) », « Le Consulat
 * (1799-1804) », « La fête nationale », et les listes officielles des
 * questions de connaissance CSP et CR ; référentiel de l'examen civique
 * (`docs/RÉFÉRENTIEL DE L'EXAMEN CIVIQUE.txt`, périodes historiques).
 * Non écrit, faute de source officielle lue ce jour : les jours exacts des
 * États généraux, de la nuit du 4 août, de l'exécution de Louis XVI et du
 * coup d'État de Bonaparte.
 */
const article: Article = {
  slug: "revolution-francaise",
  titre: "Révolution française : 1789 ou 1792 ? Les dates à retenir pour l'examen civique",
  titreSeo: "Révolution française : les dates à retenir",
  resume: "La Révolution française en mots simples : les 8 dates des fiches officielles, le sens du 14 juillet et les questions types de l'examen civique.",
  chapo: "La Révolution française commence en ==1789==, quand le peuple met fin au pouvoir absolu du roi. En ==1792==, la France devient pour la première fois une République. L'examen civique vous interroge sur cette période : voici les dates des fiches officielles, en mots simples.",
  publieLe: "2026-12-04",
  modifieLe: "2026-12-04",
  minutes: 4,
  theme: "La Révolution française pour l'examen civique : dates clés de 1789 à 1804, le 14 juillet, la Première République, questions types",
  motsCles: [
    "révolution française",
    "révolution française dates",
    "révolution française résumé",
    "1789 révolution française",
    "révolution française examen civique",
    "première république 1792",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/revolution-francaise.webp",
    alt: "Gravure ancienne de la prise de la Bastille : une foule armée devant les tours de la forteresse, dans la fumée",
    largeur: 1200,
    hauteur: 867,
    credit: "Charles Thévenin, via Wikimedia Commons",
    licence: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Charles_Th%C3%A9venin_-_The_Storming_of_the_Bastille,_July_14,_1789_-_2015.21_-_Cleveland_Museum_of_Art.tif",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la Révolution française ?",
    },
    {
      type: "p",
      texte: "Avant 1789, la France est une monarchie absolue : un roi a tous les pouvoirs. La Révolution française, c'est la période où ce système tombe. Le peuple prend le pouvoir, la monarchie disparaît, et la Première République naît. Voici les dates données par les [fiches officielles de la formation civique](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/) :",
    },
    {
      type: "frise",
      titre: "La Révolution en 8 dates",
      dates: [
        { date: "17 juin 1789", texte: "Le tiers état (le peuple, ni noble ni prêtre) proclame l'**Assemblée nationale**." },
        { date: "14 juillet 1789", texte: "**Prise de la Bastille** : le début de la Révolution.", fort: true },
        { date: "1789", texte: "Adoption de la **Déclaration des droits de l'homme et du citoyen**." },
        { date: "1791", texte: "Une monarchie constitutionnelle : le roi reste, mais sous une Constitution." },
        { date: "10 août 1792", texte: "Le roi Louis XVI est renversé." },
        { date: "22 septembre 1792", texte: "Proclamation de la **Première République**.", fort: true },
        { date: "1793", texte: "Exécution de Louis XVI ; c'est la période de la Terreur." },
        { date: "1799", texte: "Napoléon Bonaparte prend le pouvoir : début du Consulat." },
      ],
    },
    {
      type: "p",
      texte: "La Terreur est une période de répression violente : ceux que le pouvoir juge traîtres sont guillotinés. La Première République dure jusqu'au 18 mai 1804, quand Napoléon se proclame empereur ([fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-premiere-republique-1792-1804/)).",
    },
    {
      type: "h2",
      texte: "Pourquoi la fête nationale est-elle le 14 juillet ?",
    },
    {
      type: "p",
      texte: "Le 14 juillet est la fête nationale depuis 1880. D'après la [fiche officielle sur la fête nationale](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/principes-et-valeurs-de-la-republique/les-symboles-de-la-republique/la-fete-nationale/), il rappelle deux événements, à un an d'écart :",
    },
    {
      type: "comparaison",
      titre: "Deux 14 juillet",
      colonnes: [
        { titre: "14 juillet 1789", ton: "rouge", items: ["Des Parisiens entrent dans la prison de la Bastille.", "C'est la **prise de la Bastille**.", "Elle marque le début de la Révolution."] },
        { titre: "14 juillet 1790", ton: "bleu", items: ["Première **Fête de la Fédération**.", "Elle fête l'anniversaire de la prise de la Bastille.", "Le roi Louis XVI y assiste, à Paris."] },
      ],
      legende: "Source : formation-civique.interieur.gouv.fr, « La fête nationale », lue le 04/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La République est proclamée dès 1789.",
          vrai: false,
          explication: "En 1789, le roi garde sa place. La Première République est proclamée le 22 septembre 1792 (fiche officielle).",
        },
        {
          texte: "La Déclaration des droits de l'homme et du citoyen date de la Révolution.",
          vrai: true,
          explication: "Elle est adoptée en 1789, quelques semaines après la naissance de l'Assemblée nationale.",
        },
        {
          texte: "Le 14 juillet ne rappelle que la prise de la Bastille.",
          vrai: false,
          explication: "Il rappelle aussi la Fête de la Fédération du 14 juillet 1790.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que retenir pour l'examen civique ?",
    },
    {
      type: "p",
      texte: "La Révolution est au programme de la thématique « Histoire, géographie et culture ». Les [listes officielles de questions](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) demandent par exemple l'année du début de la Révolution, le nom du roi de l'époque ou ce que l'on célèbre le 14 juillet. Pour la carte de résident, la [liste CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) ajoute le régime mis en place en 1792. Testez-vous :",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Quel régime politique est proclamé en France le 22 septembre 1792 ?",
      choix: ["La monarchie constitutionnelle", "La Première République", "Le Premier Empire"],
      reponse: 1,
      explication: "La Première République est proclamée le 22 septembre 1792, après la chute du roi le 10 août. L'Empire ne commence qu'en 1804.",
    },
    {
      type: "p",
      texte: "Le piège le plus courant est de confondre 1789 et 1792. En 1789, la Révolution commence, mais le roi garde sa place. En 1792, il est renversé et la République est proclamée. Retenez l'ordre : d'abord la Bastille, puis la République, enfin Bonaparte.",
    },
    {
      type: "etapes",
      titre: "Réviser la Révolution en 3 étapes",
      etapes: [
        { titre: "Apprenez 3 dates", texte: "1789 (la Bastille), 1792 (la République), 1799 (Bonaparte).", quand: "jour 1" },
        { titre: "Reliez les symboles", texte: "Le 14 juillet, la Déclaration de 1789 et la Marseillaise viennent de cette période.", quand: "jour 2" },
        { titre: "Testez-vous", texte: "Répondez aux questions de la liste officielle, sans regarder vos notes.", quand: "jour 3" },
      ],
    },
    {
      type: "appli",
      titre: "L'histoire tombe à l'examen : testez-vous sur les dates avant le jour J",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont l'histoire.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Histoire, géographie et culture",
        question: "Quel événement marque le début de la Révolution française ?",
        choix: ["La prise de la Bastille", "Le sacre de Napoléon", "La Fête de la Fédération"],
        reponse: 0,
        explication: "La prise de la Bastille, le 14 juillet 1789, marque le début de la Révolution.",
      },
    },
    {
      type: "h2",
      texte: "Que reste-t-il de la Révolution aujourd'hui ?",
    },
    {
      type: "p",
      texte: "Beaucoup de choses que l'examen vous demande. La [Déclaration des droits de l'homme et du citoyen](/articles/ddhc-declaration-droits-homme-citoyen) protège encore vos libertés. [La Marseillaise](/articles/la-marseillaise) est née en 1792. La [séparation des pouvoirs](/articles/separation-des-pouvoirs) vient de la Déclaration de 1789. La devise est expliquée dans [notre page sur les valeurs de la République](/articles/valeurs-republique-francaise-liberte-egalite-fraternite).",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "1789 : la prise de la Bastille et la Déclaration des droits de l'homme. 1792 : la Première République. 1799 : Bonaparte prend le pouvoir. Vous ne savez pas si l'examen vous concerne ? [Vérifiez-le en une minute](/eligibilite-examen-civique).",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Quand a eu lieu la Révolution française ?",
      reponse: "Elle commence en 1789, avec la naissance de l'Assemblée nationale le 17 juin et la prise de la Bastille le 14 juillet. La Première République est proclamée le 22 septembre 1792. En 1799, Napoléon Bonaparte prend le pouvoir : c'est le début du Consulat.",
    },
    {
      question: "Pourquoi la Révolution française a-t-elle eu lieu ?",
      reponse: "Avant 1789, le roi avait tous les pouvoirs : c'était la monarchie absolue. Le tiers état, c'est-à-dire le peuple, ni noble ni prêtre, a voulu des droits et une part du pouvoir. Il s'est proclamé Assemblée nationale le 17 juin 1789.",
    },
    {
      question: "Qui était le roi au moment de la Révolution française ?",
      reponse: "C'était Louis XVI. Il garde sa place sous la monarchie constitutionnelle de 1791. Il est renversé le 10 août 1792, puis exécuté en 1793, pendant la Terreur. Ces deux questions figurent dans les listes officielles de l'examen civique.",
    },
  ],
  sources: [
    {
      titre: "Ministère de l'Intérieur, formation civique : « La fin de la monarchie absolue et le début de la Ière République (1789-1792) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-fin-de-la-monarchie-absolue-et-le-debut-de-la-iere-republique-1789-1792/",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : « La Ière République (1792-1804) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-premiere-republique-1792-1804/",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : « Le Consulat (1799-1804) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/le-consulat-1799-1804/",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : « La fête nationale »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/principes-et-valeurs-de-la-republique/les-symboles-de-la-republique/la-fete-nationale/",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-04",
    },
  ],
};

export default article;
