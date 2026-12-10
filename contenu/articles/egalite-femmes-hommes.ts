import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 10/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0287 et 0288
 * des 09 et 10/12 : aucun texte sur nos sujets ; flux officiels : rien sur
 * 7 jours). Famille examen civique (retombe à 2 sur les dix dernières quand
 * `abolition-de-l-esclavage` sort de la fenêtre). Requête visée : « égalité
 * femmes hommes » (1 k à 10 k recherches par mois ; Planificateur de mots
 * clés, France, toutes les langues, mesure du 10/12/2026,
 * `docs/seo/VOLUMES.md`). Le référentiel de l'examen cite « l'égalité entre
 * les femmes et les hommes » (sens de l'égalité). Angle : ce que dit la loi,
 * au travail et dans la Constitution, et les questions des listes
 * officielles CSP et CR. Sources lues le 10/12/2026 : fiches officielles
 * « L'égalité (2/3) » et « La IVe République » (formation civique), listes
 * officielles CSP et CR ; Constitution (art. 1 et 34) et Préambule de 1946
 * (conseil-constitutionnel.fr) ; code du travail, L. 1142-1 et L. 1142-2
 * (Légifrance).
 */
const article: Article = {
  slug: "egalite-femmes-hommes",
  titre: "Égalité femmes-hommes en France : ce que dit la loi, et ce que demande l'examen civique",
  titreSeo: "Égalité femmes-hommes : la loi et l'examen civique",
  resume: "En France, la loi garantit aux femmes les mêmes droits qu'aux hommes, dans tous les domaines. Les textes, le travail et les questions de l'examen civique.",
  chapo: "En France, ==les femmes et les hommes ont les mêmes droits et les mêmes devoirs, dans tous les domaines==. La Constitution le garantit, et la loi interdit de choisir un salarié selon son sexe. C'est une valeur que l'examen civique vérifie, dans la thématique des principes de la République.",
  publieLe: "2026-12-10",
  modifieLe: "2026-12-10",
  minutes: 4,
  theme: "L'égalité entre les femmes et les hommes en France : le Préambule de 1946, la Constitution (articles 1 et 34), le droit de vote des femmes depuis 1944, la parité, l'interdiction des discriminations au travail, et les questions des listes officielles de l'examen civique",
  motsCles: [
    "égalité femmes hommes",
    "égalité entre les femmes et les hommes",
    "égalité femmes hommes loi",
    "égalité femmes hommes examen civique",
    "droit de vote des femmes 1944",
    "parité femmes hommes",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/egalite-femmes-hommes-marianne.webp",
    alt: "Buste en bronze de Marianne, figure de la République française, coiffée du bonnet phrygien, dans une salle aux boiseries",
    largeur: 1023,
    hauteur: 680,
    credit: "zigazou76, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/38712296@N07/8186809986",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que dit la loi sur l'égalité entre les femmes et les hommes ?",
    },
    {
      type: "p",
      texte: "La Constitution est le texte le plus haut du droit français. Son préambule, c'est-à-dire son introduction, reprend celui de 1946. Il dit : « la loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme » ([Préambule de 1946, alinéa 3](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946)).",
    },
    {
      type: "p",
      texte: "Cela veut dire les mêmes droits à l'école, au travail, pour la santé et en politique ([fiche officielle « L'égalité (2/3) »](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/principes-et-valeurs-de-la-republique/devise-et-symboles-de-la-republique/egalite-2/)). Ces droits sont arrivés par étapes :",
    },
    {
      type: "frise",
      titre: "L'égalité, étape par étape",
      dates: [
        { date: "21 avril 1944", texte: "Les femmes obtiennent le **droit de vote**." },
        { date: "1946", texte: "Le Préambule garantit des droits égaux **dans tous les domaines**.", fort: true },
        { date: "2000", texte: "Une loi impose la **parité** : autant de femmes que d'hommes sur les listes de candidats." },
        { date: "Aujourd'hui", texte: "La Constitution garantit la liberté de recourir à l'IVG (article 34)." },
      ],
    },
    {
      type: "h2",
      texte: "Au travail, un employeur peut-il choisir selon le sexe ?",
    },
    {
      type: "p",
      texte: "Non. Le code du travail interdit de refuser d'embaucher une personne à cause de son sexe, de sa situation de famille ou d'une grossesse. Il interdit aussi d'en tenir compte pour le salaire, la formation ou la promotion ([code du travail, L. 1142-1](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006177840)).",
    },
    {
      type: "comparaison",
      titre: "Ce que la loi interdit, ce qu'elle permet",
      colonnes: [
        { titre: "Interdit", ton: "rouge", items: ["Une offre d'emploi « réservée aux hommes ».", "Refuser une candidate parce qu'elle est enceinte.", "Payer moins une femme pour le même poste."] },
        { titre: "Permis", ton: "vert", items: ["Choisir la personne la plus compétente.", "De rares métiers fixés par décret, quand le sexe est une exigence essentielle (L. 1142-2)."] },
      ],
      legende: "Source : code du travail, articles L. 1142-1 et L. 1142-2 (Légifrance), lus le 10/12/2026.",
    },
    {
      type: "p",
      texte: "Trois idées reçues à corriger :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Certains métiers peuvent être réservés aux hommes.",
          vrai: false,
          explication: "L. 1142-1 : refuser d'embaucher en raison du sexe est interdit, sauf rares exceptions fixées par décret.",
        },
        {
          texte: "Une femme mariée a besoin de l'accord de son mari pour créer son entreprise.",
          vrai: false,
          explication: "Préambule de 1946 : la femme a des droits égaux à ceux de l'homme, dans tous les domaines.",
        },
        {
          texte: "En France, la liberté de recourir à l'IVG est inscrite dans la Constitution.",
          vrai: true,
          explication: "Constitution, article 34 : la loi fixe les conditions de cette liberté garantie à la femme.",
        },
      ],
    },
    {
      type: "h2",
      texte: "L'égalité est-elle déjà atteinte ?",
    },
    {
      type: "p",
      texte: "Pas encore, dit la fiche officielle. En moyenne, les femmes gagnent moins que les hommes pour le même métier et le même temps de travail. Elles sont moins nombreuses aux postes de direction. La parité, c'est l'égalité du nombre de femmes et d'hommes : elle progresse en politique, mais il n'y a encore jamais eu de Présidente de la République.",
    },
    {
      type: "p",
      texte: "La Constitution demande donc à la loi d'agir : elle « favorise l'égal accès des femmes et des hommes » aux mandats électoraux et aux responsabilités professionnelles ([Constitution, article 1](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)).",
    },
    {
      type: "appli",
      titre: "L'égalité femmes-hommes tombe souvent à l'examen : entraînez-vous dessus",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les principes et valeurs de la République.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Principes et valeurs de la République",
        question: "En France, les femmes et les hommes ont :",
        choix: ["Des droits différents", "Les mêmes droits et les mêmes devoirs", "Des droits égaux seulement au travail"],
        reponse: 1,
        explication: "Le Préambule de 1946 garantit à la femme des droits égaux à ceux de l'homme, dans tous les domaines.",
      },
    },
    {
      type: "h2",
      texte: "Que demande l'examen civique sur ce thème ?",
    },
    {
      type: "p",
      texte: "Le thème relève des principes et valeurs de la République. La [liste officielle CSP](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/), pour la carte pluriannuelle, demande par exemple « Une femme peut-elle créer son entreprise ? ». La [liste officielle CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/), pour la carte de résident, pose cette question :",
    },
    {
      type: "qcm",
      thematique: "Principes et valeurs de la République",
      question: "Un employeur refuse d'embaucher des femmes dans son entreprise. Que dit la loi ?",
      choix: ["C'est son droit, il choisit librement", "C'est interdit : c'est une discrimination liée au sexe", "C'est permis dans les petites entreprises"],
      reponse: 1,
      explication: "Le code du travail (L. 1142-1) interdit de refuser d'embaucher une personne en raison de son sexe.",
    },
    {
      type: "p",
      texte: "Pour réviser autour de ce thème, lisez aussi [la devise Liberté, Égalité, Fraternité](/articles/valeurs-republique-francaise-liberte-egalite-fraternite), [la laïcité expliquée simplement](/articles/laicite-definition) et [l'État de droit](/articles/etat-de-droit).",
    },
  ],
  faq: [
    {
      question: "Que dit la loi sur l'égalité entre les femmes et les hommes ?",
      reponse: "Le Préambule de la Constitution de 1946 dit que la loi garantit à la femme, dans tous les domaines, des droits égaux à ceux de l'homme. La Constitution actuelle demande aussi à la loi de favoriser l'égal accès des femmes et des hommes aux mandats et aux responsabilités.",
    },
    {
      question: "Depuis quand les femmes votent-elles en France ?",
      reponse: "Depuis le 21 avril 1944, selon la fiche officielle de la formation civique sur la IVe République. Deux ans plus tard, le Préambule de 1946 garantit pour la première fois l'égalité entre les femmes et les hommes, dans tous les domaines.",
    },
    {
      question: "Qu'est-ce que la parité ?",
      reponse: "La parité, c'est l'égalité entre les femmes et les hommes dans les responsabilités politiques. Une loi de 2000 oblige les partis à présenter autant de femmes que d'hommes sur les listes de candidats. Un parti qui ne respecte pas cette règle paie une amende.",
    },
  ],
  sources: [
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « L'égalité (2/3) », l'égalité entre les femmes et les hommes",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/principes-et-valeurs-de-la-republique/devise-et-symboles-de-la-republique/egalite-2/",
      type: "officiel",
      luLe: "2026-12-10",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « La IVe République (1946-1958) » (droit de vote des femmes depuis le 21 avril 1944)",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-quatrieme-republique-1946-1958/",
      type: "officiel",
      luLe: "2026-12-10",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de séjour pluriannuelle (CSP)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-10",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de résident (CR)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-10",
    },
    {
      titre: "Conseil constitutionnel : Préambule de la Constitution du 27 octobre 1946 (alinéa 3)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Conseil constitutionnel : Constitution du 4 octobre 1958 en vigueur (articles 1 et 34)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Légifrance : code du travail, articles L. 1142-1 et L. 1142-2 (égalité professionnelle entre les femmes et les hommes)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072050/LEGISCTA000006177840",
      type: "juridique",
      luLe: "2026-12-10",
    },
  ],
};

export default article;
