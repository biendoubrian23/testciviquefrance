import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 05/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0283 et
 * n° 0284 des 04 et 05/12 : aucun texte sur nos sujets). Famille examen
 * civique (2 sur les dix dernières publications), thématiques officielles
 * « Histoire, géographie et culture » et « Système institutionnel et
 * politique ».
 * Requête visée : « constitution 1958 » (1 k à 10 k recherches par mois),
 * avec « ve république » et « cinquième république » (1 k à 10 k) ;
 * Planificateur de mots clés, France, French, mesure du 22/11/2026 (`docs/seo/VOLUMES.md`).
 * Sources lues le 05/12/2026 : fiche officielle « La Vème République »
 * (formation-civique.interieur.gouv.fr), listes officielles des questions de
 * connaissance CSP et CR, texte intégral de la Constitution en vigueur et liste
 * des révisions constitutionnelles (conseil-constitutionnel.fr).
 */
const article: Article = {
  slug: "constitution-1958",
  titre: "Constitution de 1958 : les dates de la Ve République à retenir pour l'examen civique",
  titreSeo: "Constitution de 1958 : la Ve République expliquée",
  resume: "La Constitution du 4 octobre 1958 en mots simples : les dates de la Ve République, l'article 1er et les questions types de l'examen civique.",
  chapo: "La Constitution de 1958 est le texte qui organise la France aujourd'hui : elle date du ==4 octobre 1958== et fonde la Ve République. L'examen civique vous interroge sur elle : sa date, son fondateur, son article 1er. Voici l'essentiel, en mots simples.",
  publieLe: "2026-12-05",
  modifieLe: "2026-12-05",
  minutes: 4,
  theme: "La Constitution de 1958 et la Ve République pour l'examen civique : dates, article 1er, révision, questions types",
  motsCles: [
    "constitution 1958",
    "constitution de la ve république",
    "ve république",
    "cinquième république",
    "constitution française article 1",
    "constitution examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/constitution-1958.webp",
    alt: "Entrée du Conseil constitutionnel au Palais-Royal à Paris : une façade en pierre, l'inscription « Conseil constitutionnel » et deux drapeaux français",
    largeur: 1200,
    hauteur: 900,
    credit: "Wikimedia Commons / Mu, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Conseil_constitutionnel,_Palais_Royal,_Paris_1.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la Constitution de 1958 ?",
    },
    {
      type: "p",
      texte: "Une constitution, c'est le texte le plus important d'un pays : elle dit qui gouverne et quels droits sont protégés. Celle de la France date du 4 octobre 1958. D'après la [fiche officielle de la formation civique](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/), elle naît pendant la guerre d'Algérie, quand la IVe République est instable.",
    },
    {
      type: "p",
      texte: "Charles de Gaulle revient alors au pouvoir et propose un nouveau texte. Les Français l'adoptent par référendum, c'est-à-dire par un vote direct du peuple, en septembre 1958. Voici les dates à retenir :",
    },
    {
      type: "frise",
      titre: "La Ve République en 7 dates",
      dates: [
        { date: "Septembre 1958", texte: "Les Français adoptent la nouvelle Constitution par **référendum**." },
        { date: "4 octobre 1958", texte: "Naissance de la **Ve République**. Charles de Gaulle en est le fondateur.", fort: true },
        { date: "6 novembre 1962", texte: "Le Président sera élu **au suffrage universel direct**, par tous les électeurs." },
        { date: "1974", texte: "On peut voter dès **18 ans** (avant : 21 ans)." },
        { date: "2 octobre 2000", texte: "Le mandat du Président passe à **cinq ans** : le quinquennat." },
        { date: "23 juillet 2008", texte: "Modernisation des institutions, avec la question prioritaire de constitutionnalité (QPC)." },
        { date: "8 mars 2024", texte: "La liberté de recourir à l'IVG entre dans la Constitution." },
      ],
    },
    {
      type: "p",
      texte: "Sources : la [fiche « La Vème République »](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/) pour 1958 et 1974, la [liste des révisions du Conseil constitutionnel](https://www.conseil-constitutionnel.fr/rubrique-principale/les-revisions-constitutionnelles) pour les autres dates.",
    },
    {
      type: "appli",
      titre: "Les institutions tombent à l'examen : testez-vous avant le jour J",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les institutions.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Histoire, géographie et culture",
        question: "De quand date la Constitution de la Ve République ?",
        choix: ["1789", "1946", "1958"],
        reponse: 2,
        explication: "La Constitution de la Ve République date du 4 octobre 1958.",
      },
    },
    {
      type: "h2",
      texte: "Que dit la Constitution ?",
    },
    {
      type: "p",
      texte: "Le [texte en vigueur](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur) commence par un préambule, qui rappelle la Déclaration des droits de l'homme de 1789. Puis viennent les articles. Les trois premiers reviennent souvent dans les questions de l'examen, car ils disent qui nous sommes et comment le pouvoir s'exerce :",
    },
    {
      type: "comparaison",
      titre: "Les 3 premiers articles",
      colonnes: [
        { titre: "Article 1er", ton: "bleu", items: ["« La France est une République **indivisible, laïque, démocratique et sociale**. »"] },
        { titre: "Article 2", ton: "violet", items: ["La langue : le français.", "Le drapeau bleu, blanc, rouge.", "L'hymne : La Marseillaise.", "La devise : Liberté, Égalité, Fraternité."] },
        { titre: "Article 3", ton: "vert", items: ["Le peuple est souverain : il décide par ses élus et par le **référendum**."] },
      ],
      legende: "Source : Constitution du 4 octobre 1958, texte en vigueur, conseil-constitutionnel.fr, lu le 05/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La Constitution actuelle date de 1789.",
          vrai: false,
          explication: "En 1789, c'est la Déclaration des droits de l'homme. La Constitution actuelle date du 4 octobre 1958.",
        },
        {
          texte: "Le Président est élu par tous les électeurs depuis 1958.",
          vrai: false,
          explication: "Le suffrage universel direct date de la révision du 6 novembre 1962.",
        },
        {
          texte: "La Constitution peut être modifiée.",
          vrai: true,
          explication: "Oui, par référendum ou par le Parlement réuni en Congrès (article 89). Mais la forme républicaine ne peut pas changer.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que retenir pour l'examen civique ?",
    },
    {
      type: "p",
      texte: "Les [listes officielles de questions](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) demandent par exemple de quand date la Constitution, qui a fondé la Ve République, ou de compléter l'article 1er. Pour la carte de résident, la [liste CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) demande aussi depuis quand le Président est élu au suffrage universel direct. Testez-vous :",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Qui a fondé la Ve République ?",
      choix: ["Napoléon Bonaparte", "Charles de Gaulle", "François Mitterrand"],
      reponse: 1,
      explication: "Charles de Gaulle est le fondateur et le premier président de la Ve République (fiche officielle « La Vème République »).",
    },
    {
      type: "etapes",
      titre: "Réviser la Constitution en 3 étapes",
      etapes: [
        { titre: "Retenez 2 dates", texte: "1958 (la Constitution, avec de Gaulle) et 1962 (le Président élu par tous).", quand: "jour 1" },
        { titre: "Apprenez l'article 1er", texte: "Indivisible, laïque, démocratique et sociale : quatre mots, dans l'ordre.", quand: "jour 2" },
        { titre: "Testez-vous", texte: "Répondez aux questions des listes officielles, sans regarder vos notes.", quand: "jour 3" },
      ],
    },
    {
      type: "h2",
      texte: "Qui veille au respect de la Constitution ?",
    },
    {
      type: "p",
      texte: "C'est le Conseil constitutionnel, installé au Palais-Royal à Paris. Il vérifie qu'une loi respecte la Constitution, et il compte neuf membres nommés pour neuf ans. Pour aller plus loin, lisez nos pages sur [le président de la République](/articles/president-de-la-republique), la [séparation des pouvoirs](/articles/separation-des-pouvoirs), les [institutions françaises](/articles/institutions-francaises-president-assemblee-senat) et [la Révolution française](/articles/revolution-francaise).",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "4 octobre 1958 : la Constitution de la Ve République, fondée par Charles de Gaulle. 1962 : le Président est élu par tous les électeurs. Article 1er : une République indivisible, laïque, démocratique et sociale. Vous ne savez pas si l'examen vous concerne ? [Vérifiez-le en une minute](/eligibilite-examen-civique).",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Pourquoi l'année 1958 est-elle importante pour la France ?",
      reponse: "Parce que la Constitution actuelle est adoptée cette année-là. Approuvée par référendum en septembre, elle fonde la Ve République le 4 octobre 1958. Charles de Gaulle en est le fondateur et le premier président. Cette question figure dans la liste officielle de l'examen civique.",
    },
    {
      question: "Que dit l'article 1er de la Constitution ?",
      reponse: "Sa première phrase dit : « La France est une République indivisible, laïque, démocratique et sociale. » Indivisible veut dire une seule République sur tout le territoire. Laïque veut dire que l'État ne favorise aucune religion. Les listes officielles demandent souvent de compléter cette phrase.",
    },
    {
      question: "Depuis quand le Président est-il élu au suffrage universel direct ?",
      reponse: "Depuis la révision de la Constitution du 6 novembre 1962, adoptée par référendum. Depuis la révision du 2 octobre 2000, son mandat dure cinq ans : c'est le quinquennat.",
    },
  ],
  sources: [
    {
      titre: "Ministère de l'Intérieur, formation civique : « La Vème République »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-05",
    },
    {
      titre: "Conseil constitutionnel : les révisions constitutionnelles",
      url: "https://www.conseil-constitutionnel.fr/rubrique-principale/les-revisions-constitutionnelles",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-05",
    },
  ],
};

export default article;
