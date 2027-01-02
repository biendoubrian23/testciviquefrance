import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 26/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0301 du 26/12 :
 * aucun texte sur nos sujets). Famille examen civique et révision (elle
 * retombe à 2 sur les dix dernières publications avec celle-ci en moins),
 * thématique officielle « Système institutionnel et politique ». Requête
 * visée : « suffrage universel » (1 k à 10 k recherches par mois,
 * Planificateur, France, mesure du 15/12/2026, `docs/seo/VOLUMES.md`).
 * L'angle : « Que signifie « suffrage universel » ? » est une question de la
 * liste officielle CSP ; dix questions des listes CSP et CR portent sur le
 * vote, corrigées ici avec les fiches officielles.
 * Sources lues le 26/12/2026 : listes officielles CSP et CR ; fiches « Les
 * conditions pour voter en France » (1/2 et 2/2), « La IIème République »,
 * « Le Gouvernement provisoire de la République française », « La Vème
 * République » (formation-civique.interieur.gouv.fr) ; Constitution en
 * vigueur, articles 3 et 6 ; service-public F1367 (vérifiée le 03/03/2026) ;
 * Assemblée nationale, page sur le décret du 5 mars 1848 ; Élysée, page
 * « Charles de Gaulle » (référendum du 28 octobre 1962).
 */
const article: Article = {
  slug: "suffrage-universel",
  titre: "Que signifie « suffrage universel » ? La réponse simple, 4 dates, et les 10 questions de l'examen civique sur le vote",
  titreSeo: "Suffrage universel : définition et dates clés",
  resume: "Le suffrage universel en mots simples : qui peut voter, les dates de 1848, 1944, 1962 et 1974, et les 10 questions des listes du ministère sur le vote.",
  chapo: "Le suffrage universel veut dire que ==tous les citoyens majeurs peuvent voter==, sans distinction de sexe, d'origine ou de religion. En France, il naît en 1848 pour les hommes et s'ouvre aux femmes en 1944. La question « Que signifie suffrage universel ? » figure dans la liste officielle de l'examen civique.",
  publieLe: "2026-12-26",
  modifieLe: "2026-12-26",
  minutes: 6,
  theme: "Le suffrage universel : sa définition, les conditions pour voter, son histoire en France (1848, 1944, 1962, 1974), le suffrage direct et indirect, et les questions des listes officielles de l'examen civique sur le vote",
  motsCles: [
    "suffrage universel",
    "suffrage universel définition",
    "que signifie suffrage universel",
    "suffrage universel direct",
    "suffrage universel 1848",
    "droit de vote des femmes 1944",
    "suffrage universel examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/suffrage-universel-urne.webp",
    alt: "Une urne transparente posée sur une table pliante, remplie d'enveloppes de vote bleues, avec l'inscription « Bureau de vote n° 108 »",
    largeur: 1200,
    hauteur: 1751,
    credit: "Jamain, via Wikimedia Commons",
    licence: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Urne_%C3%A9lectorale_J3.jpg",
    position: "50% 45%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que veut dire « suffrage universel » ?",
    },
    {
      type: "p",
      texte: "Le suffrage, c'est le vote. Universel veut dire « pour tous ». Selon la [fiche officielle de la formation civique](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/democratie-et-droit-de-vote/democratie-et-droit-de-vote-les-conditions-pour-voter-en-france-1/), tous les citoyens peuvent voter, sans distinction de sexe, d'origine, de religion ou d'idées politiques. Il faut seulement remplir quatre conditions :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "18 ans", libelle: "au moins, la veille du vote" },
        { valeur: "Français", libelle: "avoir la nationalité française" },
        { valeur: "Droits civiques", libelle: "ne pas en avoir été privé par un juge" },
        { valeur: "Inscrit", libelle: "sur la liste électorale d'une commune" },
      ],
      source: "[Constitution, article 3](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur) et [service-public F1367](https://www.service-public.gouv.fr/particuliers/vosdroits/F1367), lus le 26/12/2026",
    },
    {
      type: "p",
      texte: "La Constitution le dit dans son article 3 : le suffrage « est toujours universel, égal et secret ». Égal veut dire qu'une voix compte autant qu'une autre. Secret veut dire que personne ne doit savoir pour qui vous votez.",
    },
    {
      type: "appli",
      titre: "Le vote tombe souvent à l'examen : testez-vous sur les institutions",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont le système institutionnel et politique.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test gratuit : 10 questions, sans inscription, avec votre score par thème.",
      ],
      bouton: "Me tester gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Système institutionnel et politique",
        question: "Que signifie « suffrage universel » ?",
        choix: ["Seuls les propriétaires votent", "Tous les citoyens majeurs peuvent voter", "Le vote est obligatoire"],
        reponse: 1,
        explication: "Le suffrage universel veut dire que tous les citoyens majeurs peuvent voter, sans distinction de sexe, d'origine ou de religion.",
      },
    },
    {
      type: "h2",
      texte: "Depuis quand vote-t-on au suffrage universel en France ?",
    },
    {
      type: "p",
      texte: "Avant 1848, seuls les hommes assez riches pouvaient voter : c'est le suffrage censitaire, lié à l'impôt payé. Le droit de vote s'est ensuite ouvert en quatre grandes étapes, que les fiches officielles d'histoire retiennent :",
    },
    {
      type: "frise",
      titre: "Le suffrage universel en 4 dates",
      dates: [
        { date: "5 mars 1848", texte: "La IIe République donne le vote à **tous les hommes** de 21 ans et plus.", fort: true },
        { date: "Avril 1944", texte: "Les **femmes** obtiennent le droit de vote.", fort: true },
        { date: "28 octobre 1962", texte: "Par référendum, le président sera élu par **tous les électeurs**." },
        { date: "1974", texte: "On peut voter dès **18 ans**, contre 21 ans avant." },
      ],
    },
    {
      type: "p",
      texte: "Ces dates viennent des fiches sur [la IIe République](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-deuxieme-republique-1848-1851/), [le Gouvernement provisoire de 1944](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/le-gouvernement-provisoire-de-la-republique-francaise-1944-1946/) et [la Ve République](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/), et de la page de l'[Élysée](https://www.elysee.fr/charles-de-gaulle) pour 1962. Un référendum est un vote où les électeurs répondent par oui ou par non.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "En 1848, tous les Français adultes ont pu voter.",
          vrai: false,
          explication: "Non. En 1848, le suffrage universel est seulement **masculin** : les femmes attendent 1944 (fiches officielles).",
        },
        {
          texte: "En France, le vote est obligatoire.",
          vrai: false,
          explication: "Non. Selon la fiche officielle, « c'est un droit et non un devoir ».",
        },
        {
          texte: "Une autre personne peut voter à votre place si vous lui donnez une procuration.",
          vrai: true,
          explication: "Oui. La procuration est le papier qui autorise un autre électeur à voter pour vous. Sans elle, c'est interdit.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Direct ou indirect : qui vote pour qui ?",
    },
    {
      type: "p",
      texte: "Le suffrage est direct quand vous choisissez vous-même votre élu. Il est indirect quand vous élisez des personnes qui, ensuite, élisent à leur tour. C'est le cas d'une seule élection nationale, selon la [fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/democratie-et-droit-de-vote/democratie-et-droit-de-vote-les-conditions-pour-voter-en-france-2/) :",
    },
    {
      type: "comparaison",
      titre: "Les élections en France",
      colonnes: [
        {
          titre: "Suffrage direct",
          ton: "bleu",
          items: [
            "Présidentielle : le président, tous les 5 ans.",
            "Législatives : les 577 députés, tous les 5 ans.",
            "Municipales, départementales, régionales : tous les 6 ans.",
            "Européennes : les députés européens, tous les 5 ans.",
          ],
        },
        {
          titre: "Suffrage indirect",
          ton: "ambre",
          items: [
            "Sénatoriales : les sénateurs.",
            "Votent seulement les **grands électeurs** : surtout des élus locaux et des députés.",
            "Le Sénat est renouvelé par moitié tous les 3 ans.",
          ],
        },
      ],
      legende: "Source : fiche « Les conditions pour voter en France (2/2) », formation-civique.interieur.gouv.fr, lue le 26/12/2026.",
    },
    {
      type: "encadre",
      titre: "Et les étrangers ?",
      texte: "Un titre de séjour (la carte qui autorise un étranger à vivre en France) ne donne pas le droit de vote. Seuls les citoyens de l'Union européenne qui vivent en France peuvent voter aux municipales et aux européennes ([F1367](https://www.service-public.gouv.fr/particuliers/vosdroits/F1367)). Après une naturalisation, pensez à [vous inscrire sur les listes électorales](/articles/inscription-listes-electorales-naturalise).",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Les 10 questions de l'examen civique sur le vote",
    },
    {
      type: "p",
      texte: "Le ministère publie deux listes de questions. La première sert pour la carte de séjour pluriannuelle (CSP, une carte valable plusieurs années). La seconde sert pour la carte de résident (CR, une carte de 10 ans). Dix questions de [la liste CSP](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) et de [la liste CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) portent sur le vote. Voici des réponses courtes :",
    },
    {
      type: "tableau",
      entetes: ["Question de la liste", "Réponse", "Liste"],
      lignes: [
        ["Que signifie « suffrage universel » ?", "Tous les citoyens majeurs peuvent voter, sans distinction de sexe, d'origine ou de religion", "CSP"],
        ["À partir de quel âge a-t-on le droit de voter ?", "18 ans", "CSP"],
        ["Quelle condition est nécessaire pour voter aux élections ?", "Avoir la nationalité française (et 18 ans, ses droits civiques, l'inscription)", "CSP, CR"],
        ["Qui peut voter aux élections en France ?", "Les citoyens français majeurs ; les Européens aux municipales et européennes", "CSP, CR"],
        ["Qui est élu lors des élections présidentielles ?", "Le président de la République, pour 5 ans", "CSP"],
        ["Est-ce que le vote est obligatoire ?", "Non, c'est un droit", "CR"],
        ["Une personne peut-elle voter à la place d'une autre ?", "Seulement avec une procuration", "CR"],
        ["Une femme majeure de nationalité française a-t-elle le droit de voter ?", "Oui, depuis 1944", "CR"],
        ["En 1944, qu'est-ce qui a changé pour les femmes ?", "Elles ont obtenu le droit de vote", "CR"],
        ["Depuis quand les Français élisent-ils le président au suffrage universel direct ?", "Depuis la réforme de 1962 (référendum du 28 octobre)", "CR"],
      ],
    },
    {
      type: "qcm",
      thematique: "Système institutionnel et politique",
      question: "Comment sont élus les sénateurs ?",
      choix: ["Par tous les électeurs", "Par les grands électeurs", "Par le président de la République"],
      reponse: 1,
      explication: "Les sénateurs sont élus au suffrage indirect, par les grands électeurs (surtout des élus locaux). Toutes les autres élections nationales sont au suffrage direct.",
    },
    {
      type: "p",
      texte: "Pour aller plus loin, lisez nos pages sur [le président de la République](/articles/president-de-la-republique) et [le Parlement](/articles/parlement). Celle sur [Charles de Gaulle](/articles/charles-de-gaulle) raconte la réforme de 1962. Et celle sur [l'égalité entre les femmes et les hommes](/articles/egalite-femmes-hommes) prolonge l'histoire du vote des femmes.",
    },
  ],
  faq: [
    {
      question: "Quelle est la différence entre suffrage universel direct et indirect ?",
      reponse: "Au suffrage direct, les électeurs choisissent eux-mêmes leur élu : c'est le cas pour le président, les députés et les élus locaux. Au suffrage indirect, ils élisent des représentants qui votent ensuite. En France, c'est le cas des sénateurs, élus par les grands électeurs.",
    },
    {
      question: "Un étranger peut-il voter en France ?",
      reponse: "Non, sauf exception. Il faut être français pour voter (Constitution, article 3). Les citoyens d'un pays de l'Union européenne qui vivent en France peuvent voter aux élections municipales et européennes, après une inscription sur une liste complémentaire de leur mairie (service-public F1367).",
    },
    {
      question: "Quand les femmes ont-elles obtenu le droit de vote en France ?",
      reponse: "En avril 1944, sous le Gouvernement provisoire de la République française dirigé par Charles de Gaulle, selon la fiche officielle de la formation civique. Avant, le suffrage était dit universel mais réservé aux hommes, depuis 1848. Cette date de 1944 est une question de la liste officielle de la carte de résident.",
    },
  ],
  sources: [
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « Les conditions pour voter en France (1/2) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/democratie-et-droit-de-vote/democratie-et-droit-de-vote-les-conditions-pour-voter-en-france-1/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « Les conditions pour voter en France (2/2) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/democratie-et-droit-de-vote/democratie-et-droit-de-vote-les-conditions-pour-voter-en-france-2/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « La IIème République (1848-1851) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-deuxieme-republique-1848-1851/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « Le Gouvernement provisoire de la République française (1944-1946) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/le-gouvernement-provisoire-de-la-republique-francaise-1944-1946/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « La Vème République » (le vote à 18 ans en 1974)",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur (articles 3 et 6)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-26",
    },
    {
      titre: "Service-public : qui peut voter et où s'inscrire sur la liste électorale (F1367, vérifiée le 03/03/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1367",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Assemblée nationale : 1848, la deuxième République met en place le suffrage universel masculin",
      url: "https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/le-suffrage-universel/la-republique-et-le-suffrage-universel/1848-la-deuxieme-republique-met-en-place-le-suffrage-universel-masculin",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Élysée : Charles de Gaulle (1959-1969), biographie et dates (référendum du 28 octobre 1962)",
      url: "https://www.elysee.fr/charles-de-gaulle",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-26",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-26",
    },
  ],
};

export default article;
