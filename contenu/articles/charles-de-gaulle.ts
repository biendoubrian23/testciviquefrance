import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 24/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0299 et 0300 des
 * 23 et 24/12 : un seul texte filtré, sur la rémunération des formateurs du
 * ministère, sans effet pour les étrangers). Famille vie en France et culture
 * civique (0 sur les dix dernières publications), thématique officielle
 * « Histoire, géographie et culture » (référentiel : « l'appel du 18 juin 1940
 * du Général de Gaulle devenu président de la République en 1958 »,
 * « instauration du suffrage universel direct pour les élections
 * présidentielles »). Requête visée : « charles de gaulle » (100 k à 1 M
 * recherches par mois, Planificateur, France, mesure du 15/12/2026,
 * `docs/seo/VOLUMES.md`). L'angle : les 6 questions des listes officielles
 * (CSP et CR) qui portent sur lui, corrigées.
 * Sources lues le 24/12/2026 : page « Charles de Gaulle » de l'Élysée ; fiche
 * « Les présidents de la Vème République » (formation-civique.interieur.gouv.fr) ;
 * Constitution en vigueur, article 6 ; listes officielles CSP et CR.
 */
const article: Article = {
  slug: "charles-de-gaulle",
  titre: "Charles de Gaulle : l'appel du 18 juin, la Ve République, et les 6 questions de l'examen civique sur lui, corrigées",
  titreSeo: "Charles de Gaulle : dates clés et examen civique",
  resume: "Charles de Gaulle en mots simples : l'appel du 18 juin 1940, la Ve République, l'élection du président, et les 6 questions des listes officielles de l'examen.",
  chapo: "Charles de Gaulle (1890-1970) est le général qui a appelé les Français à continuer le combat ==le 18 juin 1940==. En 1958, il fonde la Ve République et en devient le premier président. Six questions des listes officielles de l'examen civique parlent de lui : voici les réponses.",
  publieLe: "2026-12-24",
  modifieLe: "2026-12-24",
  minutes: 4,
  theme: "Charles de Gaulle : l'appel du 18 juin 1940, la fondation de la Ve République, l'élection du président au suffrage universel, et les questions des listes officielles de l'examen civique",
  motsCles: [
    "charles de gaulle",
    "général de gaulle",
    "appel du 18 juin 1940",
    "qui a fondé la ve république",
    "premier président de la ve république",
    "de gaulle examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/charles-de-gaulle-croix-de-lorraine.webp",
    alt: "Une route de campagne qui mène vers une grande croix de Lorraine en granit, dressée au-dessus d'une forêt sous un ciel bleu",
    largeur: 1200,
    hauteur: 900,
    credit: "Maarek, via Wikimedia Commons",
    licence: "domaine public",
    source: "https://commons.wikimedia.org/wiki/File:Memorial_%C3%A0_colombey.JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qui était Charles de Gaulle ?",
    },
    {
      type: "p",
      texte: "Charles de Gaulle naît à Lille le 22 novembre 1890. C'est un militaire de carrière. En juin 1940, l'armée française est battue par l'Allemagne et le gouvernement demande l'armistice, c'est-à-dire l'arrêt des combats. De Gaulle refuse la défaite et part à Londres ([Élysée](https://www.elysee.fr/charles-de-gaulle)). Voici sa vie en dates :",
    },
    {
      type: "frise",
      titre: "Charles de Gaulle en 8 dates",
      dates: [
        { date: "22 novembre 1890", texte: "Naissance à Lille." },
        { date: "18 juin 1940", texte: "À la radio de Londres (la BBC), il appelle à **continuer le combat**.", fort: true },
        { date: "25 août 1944", texte: "Discours à l'hôtel de ville de Paris, libéré." },
        { date: "1er juin 1958", texte: "Il revient au pouvoir comme chef du gouvernement." },
        { date: "28 septembre 1958", texte: "La Constitution de la **Ve République** est adoptée par référendum.", fort: true },
        { date: "21 décembre 1958", texte: "Il est élu président de la République." },
        { date: "28 avril 1969", texte: "Il démissionne, après un référendum perdu la veille." },
        { date: "9 novembre 1970", texte: "Mort à Colombey-les-Deux-Églises." },
      ],
    },
    {
      type: "p",
      texte: "Un référendum est un vote où les électeurs répondent par oui ou par non à une question. En 1958, la nouvelle Constitution obtient 79,2 % de « oui ». Elle est encore celle de la France aujourd'hui.",
    },
    {
      type: "appli",
      titre: "L'histoire de France tombe à l'examen : testez-vous sur les dates",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont l'histoire.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "Me tester gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Histoire, géographie et culture",
        question: "Qui a fondé la Ve République ?",
        choix: ["Napoléon Bonaparte", "Charles de Gaulle", "Jules Ferry"],
        reponse: 1,
        explication: "Charles de Gaulle a fondé la Ve République en 1958, et il en a été le premier président.",
      },
    },
    {
      type: "h2",
      texte: "Qu'a-t-il changé en France ?",
    },
    {
      type: "p",
      texte: "La [fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/la-cinquieme-republique/les-presidents-de-la-cinquieme-republique/) de la formation civique retient trois faits de ses deux mandats. Ce sont ceux à connaître pour l'examen :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1940", libelle: "l'appel du 18 juin, depuis Londres" },
        { valeur: "1958", libelle: "la fondation de la Ve République" },
        { valeur: "1962", libelle: "l'élection du président par tous les électeurs" },
        { valeur: "1962", libelle: "la fin de la guerre d'Algérie" },
      ],
      source: "[Élysée](https://www.elysee.fr/charles-de-gaulle) et [fiche « Les présidents de la Vème République »](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/la-cinquieme-republique/les-presidents-de-la-cinquieme-republique/), lues le 24/12/2026",
    },
    {
      type: "p",
      texte: "La guerre d'Algérie oppose la France aux indépendantistes algériens depuis 1954. Le 22 mars 1962, les accords d'Évian sont signés. Ils sont approuvés par référendum en France et en Algérie, et l'Algérie devient indépendante ([Élysée](https://www.elysee.fr/charles-de-gaulle)).",
    },
    {
      type: "encadre",
      titre: "Ce qu'il faut retenir",
      texte: "De Gaulle est lié à **deux moments** du programme d'histoire de l'examen : la Résistance pendant la Seconde Guerre mondiale (1940), et la naissance de la Ve République (1958). Retenez ces deux dates : elles répondent à la plupart des questions sur lui.",
      ton: "bleu",
    },
    {
      type: "p",
      texte: "Le **suffrage universel direct** veut dire que tous les électeurs votent eux-mêmes pour choisir. Avant 1962, le président était choisi par un groupe d'élus. Voici la différence :",
    },
    {
      type: "comparaison",
      titre: "Comment le président est-il élu ?",
      colonnes: [
        {
          titre: "En 1958",
          ton: "gris",
          items: [
            "Élu par un collège électoral : des élus, pas tous les citoyens.",
            "De Gaulle est élu ainsi le 21 décembre 1958.",
          ],
        },
        {
          titre: "Depuis 1962",
          ton: "bleu",
          items: [
            "Élu par tous les électeurs, au suffrage universel direct.",
            "Réforme adoptée par référendum le 28 octobre 1962.",
            "Première élection ainsi en 1965 : de Gaulle est réélu.",
          ],
        },
      ],
      legende: "Sources : [Élysée](https://www.elysee.fr/charles-de-gaulle) ; [Constitution, article 6](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur) (« élu pour cinq ans au suffrage universel direct »), lus le 24/12/2026.",
    },
    {
      type: "image",
      src: "/images/articles/charles-de-gaulle-croix-de-lorraine.webp",
      alt: "La grande croix de Lorraine du mémorial Charles de Gaulle, au-dessus des arbres, vue depuis une route de campagne",
      legende: "La croix de Lorraine du mémorial de Colombey-les-Deux-Églises, le village où de Gaulle s'est retiré et où il est enterré.",
      credit: "Maarek, via Wikimedia Commons",
      licence: "domaine public",
      source: "https://commons.wikimedia.org/wiki/File:Memorial_%C3%A0_colombey.JPG",
      largeur: 1200,
      hauteur: 900,
    },
    {
      type: "h2",
      texte: "Quelles questions sur de Gaulle à l'examen civique ?",
    },
    {
      type: "p",
      texte: "Quatre questions de la [liste officielle de la carte de séjour pluriannuelle](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) et deux de la [liste de la carte de résident](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) parlent de lui. Voici des réponses courtes :",
    },
    {
      type: "tableau",
      entetes: ["Question de la liste", "Réponse", "Liste"],
      lignes: [
        ["Qui a fondé la Ve République ?", "Charles de Gaulle", "CSP"],
        ["Qui a été le premier Président élu sous la Ve République ?", "Charles de Gaulle, élu le 21 décembre 1958", "CSP"],
        ["De quand date la Constitution de la Ve République ?", "1958 (le 4 octobre 1958)", "CSP"],
        ["Pourquoi l'année 1958 est importante pour la France ?", "C'est la naissance de la Ve République et de sa Constitution", "CSP"],
        ["De quand date l'appel à la résistance du général de Gaulle ?", "Du 18 juin 1940", "CR"],
        ["Depuis quand les Français élisent-ils le président de la République au suffrage universel direct ?", "Depuis la réforme de 1962 (première élection en 1965)", "CR"],
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Charles de Gaulle a été le premier président de la République française.",
          vrai: false,
          explication: "Non. Il est le premier président de la **Ve** République. La France a connu des présidents depuis 1848.",
        },
        {
          texte: "L'appel du 18 juin 1940 a été lancé depuis Paris.",
          vrai: false,
          explication: "Non. Il a été lancé depuis Londres, à la radio de la BBC (Élysée).",
        },
        {
          texte: "Le président est élu par tous les électeurs depuis 1958.",
          vrai: false,
          explication: "Non. Depuis la réforme de 1962. En 1958, un collège d'élus l'a choisi (Élysée).",
        },
      ],
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Que s'est-il passé le 18 juin 1940 ?",
      choix: ["La fin de la Seconde Guerre mondiale", "L'appel du général de Gaulle à continuer le combat", "La création de la Ve République"],
      reponse: 1,
      explication: "Le 18 juin 1940, depuis Londres, le général de Gaulle appelle les Français à continuer le combat. La guerre finit en 1945, la Ve République naît en 1958.",
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "L'appel du 18 juin se comprend mieux avec notre page sur la [Seconde Guerre mondiale](/articles/seconde-guerre-mondiale). Les dates de 1958 sont détaillées dans [la Constitution de 1958](/articles/constitution-1958). Pour [le rôle du président aujourd'hui](/articles/president-de-la-republique), lisez notre page dédiée, notre guide des [institutions françaises](/articles/institutions-francaises-president-assemblee-senat) et notre page sur [le Parlement](/articles/parlement).",
    },
  ],
  faq: [
    {
      question: "Pourquoi l'appel du 18 juin est-il important ?",
      reponse: "Le 18 juin 1940, la France vient d'être battue et son gouvernement demande l'armistice. Depuis Londres, à la BBC, le général de Gaulle appelle les soldats à le rejoindre et à continuer le combat. Selon l'Élysée, cet appel est l'acte fondateur des Forces françaises libres.",
    },
    {
      question: "Quand Charles de Gaulle a-t-il été président de la République ?",
      reponse: "Il est élu le 21 décembre 1958 par un collège d'élus, puis réélu en décembre 1965, cette fois par tous les électeurs. Il démissionne le 28 avril 1969, le lendemain d'un référendum perdu sur la régionalisation et le Sénat. Georges Pompidou lui succède en 1969.",
    },
    {
      question: "Où est enterré Charles de Gaulle ?",
      reponse: "Il est enterré au cimetière de Colombey-les-Deux-Églises, en Haute-Marne, le village où il s'était retiré. Il y meurt le 9 novembre 1970. Le même jour que l'enterrement, une cérémonie officielle a lieu à Notre-Dame de Paris, avec les autorités de l'État (Élysée).",
    },
  ],
  sources: [
    {
      titre: "Élysée : Charles de Gaulle (1959-1969), biographie et dates",
      url: "https://www.elysee.fr/charles-de-gaulle",
      type: "officiel",
      luLe: "2026-12-24",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « Les présidents de la Vème République »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/la-cinquieme-republique/les-presidents-de-la-cinquieme-republique/",
      type: "officiel",
      luLe: "2026-12-24",
    },
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur (article 6)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-24",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-24",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-24",
    },
  ],
};

export default article;
