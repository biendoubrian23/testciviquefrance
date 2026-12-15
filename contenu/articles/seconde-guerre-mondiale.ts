import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 15/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0292 du 15/12 :
 * aucun texte sur nos sujets ; flux officiels : rien sur 7 jours). Famille
 * examen civique (2 sur les neuf dernières publications). Requête visée :
 * « seconde guerre mondiale » (10 k à 100 k recherches par mois ; Planificateur
 * de mots clés, France, le 15/12/2026, `docs/seo/VOLUMES.md`). Le référentiel
 * cite la Seconde Guerre mondiale, la Shoah, la Résistance, l'appel du
 * 18 juin, le droit de vote des femmes (1944) et l'ONU (1945), et les listes
 * officielles CSP et CR posent des questions dessus. Sources lues le
 * 15/12/2026 : les fiches officielles sur la guerre, les deux listes, la page
 * de l'Assemblée nationale sur le vote des femmes. Deux points des fiches n'ont
 * pas été repris, parce qu'elles se contredisent : « armistice le 20 juin »
 * (22 juin ailleurs) et « Vichy jusqu'au 8 mai 1945 » (Pétain chef de l'État
 * « entre 1940 et 1944 »).
 */
const article: Article = {
  slug: "seconde-guerre-mondiale",
  titre: "Seconde Guerre mondiale : les 7 dates à connaître avant l'examen civique",
  titreSeo: "Seconde Guerre mondiale : les 7 dates à retenir",
  resume: "La Seconde Guerre mondiale expliquée simplement : 7 dates, la France occupée, la Résistance, la Shoah, et deux questions types pour l'examen civique.",
  chapo: "La Seconde Guerre mondiale a duré ==de 1939 à 1945==. La France est battue en 1940, occupée par l'Allemagne nazie, puis libérée après le débarquement du 6 juin 1944. Cette période est au programme officiel de l'examen civique : voici l'essentiel, en 7 dates et en mots simples.",
  publieLe: "2026-12-15",
  modifieLe: "2026-12-15",
  minutes: 5,
  theme: "La Seconde Guerre mondiale (1939-1945) pour l'examen civique : les dates, la France occupée, le régime de Vichy, la Résistance, la Shoah, le droit de vote des femmes, la création de l'ONU et le 8 mai",
  motsCles: [
    "seconde guerre mondiale",
    "seconde guerre mondiale dates",
    "seconde guerre mondiale résumé",
    "8 mai 1945",
    "appel du 18 juin 1940",
    "débarquement 6 juin 1944",
    "histoire examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/seconde-guerre-mondiale.webp",
    alt: "Vestiges en béton du port artificiel du débarquement, dans la mer devant Arromanches, en Normandie",
    largeur: 1200,
    hauteur: 800,
    credit: "Хрюша, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Arromanches_Mulberry-Harbour_Phoenix-Elements_1_90.jpg",
  },
  blocs: [
    { type: "h2", texte: "Quand a eu lieu la Seconde Guerre mondiale ?" },
    {
      type: "p",
      texte: "Elle commence le 1er septembre 1939, quand l'armée allemande d'Adolf Hitler envahit la Pologne. Elle finit le 2 septembre 1945, quand le Japon capitule, c'est-à-dire se rend. Deux camps s'affrontent : l'**Axe** (Allemagne, Italie, Japon) et les **Alliés** (Royaume-Uni, États-Unis, URSS) ([fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-1/)).",
    },
    {
      type: "frise",
      titre: "La guerre et la France, en 7 dates",
      dates: [
        { date: "1er septembre 1939", texte: "L'Allemagne envahit la Pologne : la guerre commence." },
        { date: "18 juin 1940", texte: "Depuis Londres, le général de Gaulle appelle à continuer le combat." },
        { date: "22 juin 1940", texte: "La France, battue, signe l'armistice : l'arrêt des combats avec l'Allemagne." },
        { date: "21 avril 1944", texte: "Les femmes obtiennent le droit de vote en France." },
        { date: "6 juin 1944", texte: "Les Alliés débarquent en **Normandie**.", fort: true },
        { date: "8 mai 1945", texte: "L'Allemagne nazie capitule : la guerre est finie en Europe.", fort: true },
        { date: "2 septembre 1945", texte: "Le Japon capitule : la guerre est finie partout." },
      ],
    },
    { type: "h2", texte: "Que se passe-t-il en France pendant la guerre ?" },
    {
      type: "p",
      texte: "Après l'armistice, le pays est coupé en deux. L'Allemagne occupe le nord et la côte atlantique. Au sud, le maréchal Pétain dirige un régime autoritaire et antisémite (hostile aux Juifs), installé à Vichy. Des femmes et des hommes refusent la défaite : c'est la Résistance ([fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-3/)).",
    },
    {
      type: "comparaison",
      titre: "Vichy et la Résistance",
      colonnes: [
        {
          titre: "Le régime de Vichy",
          ton: "gris",
          items: [
            "Dirigé par Philippe Pétain, de 1940 à 1944.",
            "Il collabore avec l'Allemagne nazie.",
            "Il participe à l'arrestation et à la déportation des Juifs.",
          ],
        },
        {
          titre: "La Résistance",
          ton: "bleu",
          items: [
            "Le général de Gaulle l'appelle depuis Londres.",
            "Elle agit en secret : tracts, sabotages, renseignements.",
            "Jean Moulin unit ses mouvements en 1943.",
          ],
        },
      ],
      legende: "Source : fiche officielle « La Seconde Guerre mondiale (3/3) », lue le 15/12/2026.",
    },
    { type: "h2", texte: "Qu'est-ce que la Shoah ?" },
    {
      type: "p",
      texte: "La Shoah est le génocide des Juifs par l'Allemagne nazie. Un génocide, c'est la volonté de détruire tout un peuple. ==Six millions de Juifs== ont été tués, dont beaucoup dans des camps comme Auschwitz-Birkenau. Le régime nazi a aussi tué des Tziganes et des opposants politiques.",
    },
    {
      type: "chiffres",
      titre: "Le bilan humain",
      chiffres: [
        { valeur: "60 millions", libelle: "de morts au moins, soldats et civils" },
        { valeur: "6 millions", libelle: "de Juifs tués pendant la Shoah" },
      ],
      source: "[fiche officielle « La Seconde Guerre mondiale (2/3) »](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-2/), lue le 15/12/2026",
    },
    { type: "h2", texte: "Qu'est-ce qui change après la guerre ?" },
    {
      type: "p",
      texte: "Trois changements sont à retenir pour l'examen :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**Les femmes votent.** L'ordonnance du 21 avril 1944 leur donne les mêmes droits électoraux qu'aux hommes. Elles votent pour la première fois le 29 avril 1945 ([Assemblée nationale](https://www2.assemblee-nationale.fr/14/evenements/2015/33-premieres-deputees/vers-la-reconnaissance-de-la-citoyennete-des-femmes)).",
        "**L'ONU est créée en 1945.** L'Organisation des Nations unies doit maintenir la paix dans le monde.",
        "**Le 8 mai rappelle la victoire.** C'est aujourd'hui un jour férié ([code du travail, article L. 3133-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020901)).",
      ],
    },
    {
      type: "appli",
      titre: "Ces dates peuvent tomber à l'examen civique : entraînez-vous dessus",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont l'histoire.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Histoire, géographie et culture",
        question: "Quelle organisation internationale est créée en 1945 ?",
        choix: ["L'Union européenne", "L'ONU", "La Croix-Rouge"],
        reponse: 1,
        explication: "L'ONU est créée en 1945 pour maintenir la paix dans le monde.",
      },
    },
    { type: "h2", texte: "Que demande l'examen civique sur cette période ?" },
    {
      type: "p",
      texte: "La [liste officielle CSP](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/), pour la carte de séjour pluriannuelle, demande les dates de la guerre et le sens du mot Shoah. La [liste officielle CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/), pour la carte de résident, ajoute l'appel du général de Gaulle, le débarquement et le 8 mai. Voici deux questions types :",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Que commémore-t-on en France le 8 mai ?",
      choix: ["La prise de la Bastille", "La victoire sur l'Allemagne nazie en 1945", "L'armistice de 1918", "La création de l'ONU"],
      reponse: 1,
      explication: "Le 8 mai 1945, l'Allemagne nazie capitule. L'armistice de 1918, lui, se commémore le 11 novembre.",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Qui a uni les mouvements de la Résistance en 1943 ?",
      choix: ["Philippe Pétain", "Winston Churchill", "Jean Moulin", "Napoléon Ier"],
      reponse: 2,
      explication: "Jean Moulin crée le Conseil national de la Résistance en 1943.",
    },
    {
      type: "p",
      texte: "Pour la suite du programme, lisez [le 11 novembre et la Première Guerre mondiale](/articles/11-novembre-examen-civique), [la Révolution française](/articles/revolution-francaise) et [la Constitution de 1958](/articles/constitution-1958), qui fonde la Ve République.",
    },
  ],
  faq: [
    {
      question: "Quelles sont les dates de la Seconde Guerre mondiale ?",
      reponse: "La Seconde Guerre mondiale commence le 1er septembre 1939 avec l'invasion de la Pologne par l'Allemagne. En Europe, elle finit le 8 mai 1945 avec la capitulation allemande. Dans le monde, elle finit le 2 septembre 1945 avec la capitulation du Japon.",
    },
    {
      question: "Qu'est-ce que l'appel du 18 juin 1940 ?",
      reponse: "C'est le message lancé depuis Londres par le général de Gaulle. La France est en train de perdre face à l'Allemagne. Il demande de continuer le combat. Cet appel à la Résistance est cité dans le programme officiel de l'examen civique.",
    },
    {
      question: "Pourquoi le 8 mai est-il férié ?",
      reponse: "Le 8 mai rappelle la capitulation de l'Allemagne nazie, le 8 mai 1945, qui met fin à la guerre en Europe. Le code du travail le range parmi les jours fériés. À ne pas confondre avec le 11 novembre, qui rappelle l'armistice de 1918.",
    },
  ],
  sources: [
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « La Seconde Guerre mondiale (1939-1945) (1/3) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-1/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « La Seconde Guerre mondiale (1939-1945) (2/3) », bilan et conséquences",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-2/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « La Seconde Guerre mondiale (1939-1945) (3/3) », la France occupée, Vichy, la Résistance",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-conflits-mondiaux-et-le-nouvel-ordre-mondial/la-seconde-guerre-mondiale-3/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Assemblée nationale : Vers la reconnaissance de la citoyenneté des femmes (ordonnance du 21 avril 1944, article 17)",
      url: "https://www2.assemblee-nationale.fr/14/evenements/2015/33-premieres-deputees/vers-la-reconnaissance-de-la-citoyennete-des-femmes",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de séjour pluriannuelle (CSP)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de résident (CR)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Légifrance : code du travail, article L. 3133-1 (liste des fêtes légales)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000033020901",
      type: "juridique",
      luLe: "2026-11-11",
    },
  ],
};

export default article;
