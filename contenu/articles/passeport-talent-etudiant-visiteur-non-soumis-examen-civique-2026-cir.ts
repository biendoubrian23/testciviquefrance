import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-titres-non-soumis-examen-civique-2026.ts`
 * et `lib/data/seo-articles.ts`, sans changer d'adresse.
 *
 * Réécrit en entier par le robot éditorial le 19/12/2026, au format court et
 * visuel. La version migrée affirmait que les cartes « passeport talent »
 * (et famille), étudiant, visiteur, stagiaire et travailleur temporaire
 * étaient dispensées de l'examen civique, parce qu'elles sont dispensées du
 * contrat d'intégration républicaine (L. 413-5 du CESEDA). Service-public dit
 * le contraire : F39530 (vérifiée le 18/12/2026) ne dispense que trois cartes
 * pluriannuelles (protection subsidiaire et famille, apatride et famille,
 * travailleur saisonnier), plus les renouvellements et les plus de 65 ans ;
 * F16922 (18/12/2026) demande l'attestation pour la carte bleue européenne,
 * le chercheur et le salarié qualifié ; F2231 (18/12/2026) pour la première
 * carte pluriannuelle étudiant. Le site de la formation civique parle, lui,
 * des « signataires du CIR » : la page le dit, et conseille de se préparer.
 * Le slug, qui dit « non soumis », ne change pas (une adresse publiée ne
 * change jamais) ; le titre, lui, dit la règle.
 */
const article: Article = {
  slug: "passeport-talent-etudiant-visiteur-non-soumis-examen-civique-2026-cir",
  titre: "Passeport talent, étudiant : faut-il passer l'examen civique pour votre carte ?",
  titreSeo: "Passeport talent et étudiant : examen civique ?",
  resume: "Selon service-public, la première carte pluriannuelle talent ou étudiant demande l'examen civique. Les 3 cartes dispensées, et que faire.",
  chapo: "Oui, selon service-public. Une ==première carte de séjour pluriannuelle== talent, carte bleue européenne ou étudiant demande la réussite à l'examen civique, sauf après 65 ans. Seules trois cartes pluriannuelles en sont dispensées. Cette page disait le contraire jusqu'au 19 décembre 2026 : nous l'avons corrigée.",
  publieLe: "2026-08-27",
  modifieLe: "2026-12-19",
  minutes: 4,
  theme: "Les cartes de séjour pluriannuelles qui demandent l'examen civique (passeport talent, carte bleue européenne, étudiant) et celles qui en sont dispensées",
  motsCles: [
    "passeport talent examen civique",
    "étudiant examen civique obligatoire",
    "titres dispensés examen civique",
    "carte bleue européenne examen civique",
    "visiteur examen civique",
    "chercheur examen civique France",
    "carte pluriannuelle examen civique",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/amphitheatre-sieges-vides.webp",
    alt: "Les rangées de sièges vides d'un amphithéâtre universitaire, avec une casquette posée sur un siège",
    largeur: 1024,
    hauteur: 684,
    credit: "sidewalk flying, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/76994867@N00/5375603380",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quelles cartes demandent l'examen civique ?",
      id: "regle-exacte",
    },
    {
      type: "p",
      texte: "L'examen civique est un questionnaire sur les valeurs, l'histoire et les institutions de la France. Depuis le 1er janvier 2026, il faut le réussir pour obtenir un ==premier== titre de séjour pluriannuel. Le titre de séjour, c'est la carte qui vous autorise à vivre en France ; « pluriannuel » veut dire valable plusieurs années ([F39530](https://www.service-public.gouv.fr/particuliers/vosdroits/F39530)).",
    },
    {
      type: "p",
      texte: "Voici ce que disent les fiches de service-public, vérifiées début décembre 2026 :",
    },
    {
      type: "comparaison",
      titre: "Votre carte demande-t-elle l'examen ?",
      colonnes: [
        {
          titre: "Examen demandé",
          ton: "bleu",
          items: ["Talent : salarié qualifié, chercheur, carte bleue européenne.", "Étudiant, à la première carte pluriannuelle.", "Salarié, à la première carte pluriannuelle."],
        },
        {
          titre: "Pas d'examen",
          ton: "vert",
          items: ["Protection subsidiaire, et sa famille.", "Apatride, et sa famille.", "Travailleur saisonnier.", "Un renouvellement, ou plus de 65 ans."],
        },
        {
          titre: "Carte d'un an",
          ton: "gris",
          items: ["Visiteur, stagiaire : carte temporaire.", "Pas une carte pluriannuelle."],
        },
      ],
      legende: "Sources : F39530, F16922 et F2231 (vérifiées le 18/12/2026), F15898 (08/12/2026), F302 et F17312 (vérifiées le 01/12/2026), lues le 19/12/2026.",
    },
    {
      type: "h2",
      texte: "Pourquoi lit-on encore que le passeport talent est dispensé ?",
      id: "quand-la-regle-bascule",
    },
    {
      type: "p",
      texte: "Parce que la carte talent est dispensée du contrat d'intégration républicaine (CIR). C'est le contrat signé avec l'OFII, l'office qui accueille les étrangers ([F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048)). Le [site de la formation civique](https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/) présente l'examen pour les signataires du CIR.",
    },
    {
      type: "p",
      texte: "Mais service-public range bien la carte talent parmi les cartes qui demandent l'examen. Deux sources officielles ne disent donc pas la même chose. Ne comptez pas sur une dispense : préparez l'examen, ou faites confirmer par écrit.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Pas de CIR, donc pas d'examen civique.",
          vrai: false,
          explication: "F39530 ne dispense que 3 cartes pluriannuelles. La carte talent n'en fait pas partie.",
        },
        {
          texte: "Le renouvellement d'une carte talent demande l'examen.",
          vrai: false,
          explication: "Seule la première carte pluriannuelle est concernée (F39530).",
        },
        {
          texte: "Après 65 ans, l'examen n'est pas demandé.",
          vrai: true,
          explication: "F39530 : vous n'êtes pas soumis à l'examen si vous avez plus de 65 ans.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire avant votre demande ?",
      id: "verifier-sa-situation",
    },
    {
      type: "p",
      texte: "La préfecture (le service de l'État qui délivre les titres) décide de votre dossier. Avancez dans cet ordre :",
    },
    {
      type: "etapes",
      titre: "Votre plan, étape par étape",
      etapes: [
        { titre: "Lisez la mention de votre carte", texte: "Talent, étudiant, salarié : elle décide de la règle." },
        { titre: "Comparez avec F39530", texte: "Trois cartes dispensées seulement, plus deux cas personnels." },
        { titre: "En cas de doute, demandez", texte: "À la préfecture, par écrit, avant de déposer." },
        { titre: "Passez l'examen", texte: "Dans un centre agréé, mention « carte de séjour pluriannuelle ».", quand: "avant le dépôt" },
        { titre: "Joignez l'attestation", texte: "À votre demande de première carte pluriannuelle." },
      ],
    },
    {
      type: "encadre",
      titre: "Une dispense pour raison de santé",
      texte: "Si votre handicap ou votre état de santé rend l'examen impossible, vous pouvez être dispensé de l'attestation. Un certificat médical est toujours demandé. Si l'examen reste possible, vous pouvez demander un aménagement de l'épreuve (F39530).",
      ton: "bleu",
    },
    {
      type: "appli",
      titre: "Votre première carte pluriannuelle passe sans doute par l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et plus tard, pour rester ou devenir Français ?",
    },
    {
      type: "p",
      texte: "La carte de résident est la carte de 10 ans que l'on peut demander après plusieurs années de séjour. Sa première demande passe aussi par l'examen, avec une autre mention : « carte de résident » (F39530). Lisez nos guides sur la [carte de résident](/articles/carte-resident-10-ans-france-2026-conditions-obtention-refus-prefecture) et sur [l'examen civique pour la naturalisation](/articles/examen-civique-naturalisation).",
    },
    {
      type: "p",
      texte: "Pour votre carte elle-même, voyez les [conditions des cartes talent](/articles/passeport-talent-2026-conditions-metiers-demarches), la [carte bleue européenne avec 3 ans d'expérience](/articles/carte-bleue-europeenne-3-ans-experience) et le [titre de séjour étudiant](/articles/titre-sejour-etudiant-france-guide-2025).",
    },
  ],
  faq: [
    {
      question: "Le passeport talent est-il soumis à l'examen civique ?",
      reponse: "Selon service-public (F16922 et F39530, vérifiées le 18 décembre 2026), oui pour une première carte pluriannuelle talent, dont la carte bleue européenne, sauf après 65 ans. La carte talent est dispensée du contrat d'intégration républicaine, mais pas de l'examen. En cas de doute, demandez à la préfecture.",
    },
    {
      question: "Je suis étudiant : dois-je passer l'examen civique ?",
      reponse: "Pas pour la première carte étudiant d'un an. La première carte pluriannuelle étudiant se demande après un an de séjour. Pour elle, service-public (F2231, vérifiée le 18 décembre 2026) demande l'attestation de réussite à l'examen civique, mention « carte de séjour pluriannuelle ».",
    },
    {
      question: "Un renouvellement de passeport talent nécessite-t-il l'examen civique ?",
      reponse: "Non. Selon la fiche F39530 de service-public, seule la première demande de carte de séjour pluriannuelle est concernée. Les demandes de renouvellement ne le sont pas. La première carte de résident, elle, demande l'examen avec la mention « carte de résident ».",
    },
  ],
  sources: [
    {
      titre: "Service-public : carte de séjour pluriannuelle et carte de résident, comment passer l'examen civique, fiche F39530 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : carte de séjour talent, fiche F16922 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16922",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : titre de séjour étudiant, fiche F2231 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : contrat d'intégration républicaine, fiche F17048 (vérifiée le 26/06/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17048",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : carte de séjour salarié ou travailleur temporaire, fiche F15898 (vérifiée le 08/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15898",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : carte de séjour visiteur, fiche F302 (vérifiée le 01/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F302",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : carte de séjour stagiaire, fiche F17312 (vérifiée le 01/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17312",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : informations générales sur l'examen civique",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
      type: "officiel",
      luLe: "2026-12-19",
    },
  ],
};

export default article;
