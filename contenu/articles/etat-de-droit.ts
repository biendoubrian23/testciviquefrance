import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 09/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0286 et 0287
 * des 08 et 09/12 : aucun texte sur nos sujets ; flux officiels : rien sur
 * 7 jours). Famille culture civique et institutions (vie en France et culture
 * civique à 0 sur les dix dernières une fois `france-services` sortie).
 * Requête visée : « état de droit » (1 k à 10 k recherches par mois ;
 * Planificateur de mots clés, France, mesure du 22/11/2026,
 * `docs/seo/VOLUMES.md`), notée deux fois comme prochain sujet institutions
 * dans `MOTS-CLES.md` (04 et 05/12). Angle : la définition officielle et ses
 * 6 principes, et les questions des deux listes officielles qui en parlent.
 * Sources lues le 09/12/2026 : fiche officielle « État de droit et séparation
 * des pouvoirs : présentation de l'État de droit » (formation civique), listes
 * officielles des questions CSP et CR ; Conseil constitutionnel, DDHC (art. 6
 * et 16) et Constitution (art. 61-1 et 64).
 */
const article: Article = {
  slug: "etat-de-droit",
  titre: "L'État de droit expliqué simplement : la loi s'impose aussi à l'État",
  titreSeo: "État de droit : la définition simple, 6 principes",
  resume: "L'État de droit, c'est quand la loi est la même pour tous, y compris pour l'État. Ses 6 principes, des exemples, et deux questions types de l'examen.",
  chapo: "Un État de droit, c'est un pays où ==la loi est la même pour tous, y compris pour l'État==. Les dirigeants doivent respecter la loi, et des juges indépendants les contrôlent. C'est une notion de l'examen civique, dans la thématique des institutions.",
  publieLe: "2026-12-09",
  modifieLe: "2026-12-09",
  minutes: 4,
  theme: "L'État de droit : la définition de la formation civique officielle, ses 6 principes, la protection contre l'arbitraire, le contrôle des lois par le Conseil constitutionnel, et ce que l'examen civique demande",
  motsCles: [
    "état de droit",
    "état de droit définition",
    "qu'est-ce que l'état de droit",
    "état de droit définition simple",
    "état de droit examen civique",
    "principes de l'état de droit",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/etat-de-droit-conseil-constitutionnel.webp",
    alt: "Entrée du Conseil constitutionnel au Palais-Royal à Paris, avec son inscription en lettres dorées et deux drapeaux français",
    largeur: 1200,
    hauteur: 900,
    credit: "Wikimedia Commons / Mu, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Conseil_constitutionnel,_Palais_Royal,_Paris_1.jpg",
    position: "50% 40%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que l'État de droit ?",
    },
    {
      type: "p",
      texte: "La fiche officielle de la formation civique le dit en une phrase. C'est « un système dans lequel la loi est la même pour tous, y compris pour l'État » ([formation civique, ministère de l'Intérieur](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/etat-de-droit-et-separation-des-pouvoirs/etat-de-droit-et-separation-des-pouvoirs--presentation-de-letat-de-droit-et-principe-de-la-separation-des-pouvoirs/)). Le droit passe donc avant les dirigeants.",
    },
    {
      type: "p",
      texte: "C'est le contraire de l'arbitraire, quand un chef décide seul, sans règle. Exemple de la fiche : le droit à la sûreté vous protège. Personne ne peut vous enfermer sans raison prévue par la loi. Voici le schéma à retenir :",
    },
    {
      type: "comparaison",
      titre: "État de droit ou État arbitraire ?",
      colonnes: [
        { titre: "État de droit", ton: "vert", items: ["La loi s'applique **à tous**, dirigeants compris.", "Des **juges indépendants** contrôlent les autorités.", "Personne n'est emprisonné sans raison prévue par la loi."] },
        { titre: "État arbitraire", ton: "rouge", items: ["Le chef est **au-dessus** des lois.", "Les juges obéissent au pouvoir.", "On peut être emprisonné sans motif."] },
      ],
      legende: "Source : fiche officielle « Présentation de l'État de droit », formation civique, lue le 09/12/2026.",
    },
    {
      type: "h2",
      texte: "Quels sont les 6 principes de l'État de droit ?",
    },
    {
      type: "p",
      texte: "La fiche officielle en donne six. Les trois premiers sont le cœur de la notion. Les trois autres viennent les compléter.",
    },
    {
      type: "etapes",
      titre: "Les 6 principes, selon la fiche officielle",
      etapes: [
        { titre: "La primauté du droit", texte: "Le droit s'impose à tous, à l'État et à ses représentants aussi." },
        { titre: "L'égalité devant la loi", texte: "Mêmes lois, mêmes droits et mêmes devoirs pour tout le monde." },
        { titre: "La séparation des pouvoirs", texte: "Faire la loi, l'appliquer et juger : trois pouvoirs dans des mains différentes." },
        { titre: "La légalité", texte: "Les lois sont faites de façon transparente et démocratique." },
        { titre: "La sécurité juridique", texte: "La loi est claire et ne change pas tout le temps." },
        { titre: "Une justice efficace", texte: "La justice protège réellement : c'est la protection juridictionnelle effective." },
      ],
    },
    {
      type: "p",
      texte: "Ces principes viennent de loin. La Déclaration des droits de l'homme et du citoyen de 1789 (la DDHC) dit déjà que la loi « doit être la même pour tous » (article 6). Son article 16 exige la séparation des pouvoirs ([texte de la DDHC](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789)).",
    },
    {
      type: "h2",
      texte: "Comment l'État de droit vous protège-t-il ?",
    },
    {
      type: "p",
      texte: "Concrètement, une décision de l'administration peut être contestée devant un juge. Une loi peut aussi être contrôlée. Le Conseil constitutionnel, qui vérifie que les lois respectent la Constitution, peut être saisi pendant un procès ([Constitution, article 61-1](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)). Trois idées reçues à corriger :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Un ministre est au-dessus des lois pendant son mandat.",
          vrai: false,
          explication: "Fiche officielle : un ministre qui ne respecte pas la loi peut être sanctionné comme tout citoyen.",
        },
        {
          texte: "On a le droit de ne pas respecter une loi si on la trouve injuste.",
          vrai: false,
          explication: "La loi s'impose à tous. On peut la critiquer, voter, ou la contester devant un juge, mais on doit la respecter.",
        },
        {
          texte: "Les juges sont indépendants du Président et du Gouvernement.",
          vrai: true,
          explication: "Constitution, article 64 : le Président est garant de l'indépendance de l'autorité judiciaire.",
        },
      ],
    },
    {
      type: "p",
      texte: "Pour un étranger en France, c'est très concret. Un refus de titre de séjour (la carte qui autorise à vivre en France) se conteste devant un juge. C'est le tribunal administratif, qui contrôle les décisions de l'État. Une OQTF (l'obligation de quitter la France) aussi : voyez [le délai de recours contre une OQTF](/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique).",
    },
    {
      type: "appli",
      titre: "« Qu'est-ce que l'État de droit ? » : testez-vous avant le jour J",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les institutions.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Système institutionnel et politique",
        question: "Dans un État de droit, qui doit respecter la loi ?",
        choix: ["Seulement les citoyens", "Tout le monde, l'État compris", "Seulement les étrangers"],
        reponse: 1,
        explication: "La loi est la même pour tous, y compris pour l'État et ses représentants.",
      },
    },
    {
      type: "h2",
      texte: "Que demande l'examen civique sur l'État de droit ?",
    },
    {
      type: "p",
      texte: "La notion relève de la thématique « Système institutionnel et politique ». La [liste officielle CR](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) sert pour la carte de résident. Elle demande « Qu'est-ce que l'État de droit ? » et « Que garantit l'État de droit ? ». La [liste CSP](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) demande « Qui doit respecter la loi ? ».",
    },
    {
      type: "qcm",
      thematique: "Système institutionnel et politique",
      question: "Que se passe-t-il si un ministre ne respecte pas la loi ?",
      choix: ["Rien, il est protégé par sa fonction", "Il peut être sanctionné comme tout citoyen", "Seul le Président peut décider"],
      reponse: 1,
      explication: "Dans un État de droit, la loi s'applique à tous : un ministre qui ne la respecte pas peut être sanctionné comme tout citoyen (fiche officielle).",
    },
    {
      type: "p",
      texte: "Pour réviser autour de ce thème, lisez aussi [la séparation des pouvoirs](/articles/separation-des-pouvoirs), [la Constitution de 1958](/articles/constitution-1958) et [la DDHC expliquée simplement](/articles/ddhc-declaration-droits-homme-citoyen).",
    },
  ],
  faq: [
    {
      question: "Qu'est-ce que l'État de droit en termes simples ?",
      reponse: "C'est un pays où la loi est la même pour tous, y compris pour l'État. Les dirigeants doivent respecter la loi, et des juges indépendants les contrôlent. C'est le contraire d'un État arbitraire, où le chef décide seul, sans règle.",
    },
    {
      question: "Quels sont les principes de l'État de droit ?",
      reponse: "La fiche officielle de la formation civique en cite six. D'abord la primauté du droit, l'égalité devant la loi et la séparation des pouvoirs. Puis la légalité, la sécurité juridique et une protection juridictionnelle effective : une justice qui protège réellement.",
    },
    {
      question: "Que garantit l'État de droit ?",
      reponse: "Selon la fiche officielle, il garantit le respect des droits fondamentaux et de la démocratie. Par exemple, le droit à la sûreté protège chacun contre les arrestations et les emprisonnements arbitraires. Les décisions des autorités peuvent être contrôlées par des juges indépendants.",
    },
  ],
  sources: [
    {
      titre: "Formation civique (ministère de l'Intérieur) : « État de droit et séparation des pouvoirs : présentation de l'État de droit et principe de la séparation des pouvoirs »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/etat-de-droit-et-separation-des-pouvoirs/etat-de-droit-et-separation-des-pouvoirs--presentation-de-letat-de-droit-et-principe-de-la-separation-des-pouvoirs/",
      type: "officiel",
      luLe: "2026-12-09",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de résident (CR)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-09",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de séjour pluriannuelle (CSP)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-09",
    },
    {
      titre: "Conseil constitutionnel : Déclaration des droits de l'homme et du citoyen de 1789 (articles 6 et 16)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
      type: "juridique",
      luLe: "2026-12-09",
    },
    {
      titre: "Conseil constitutionnel : Constitution du 4 octobre 1958 en vigueur (articles 61-1 et 64)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-09",
    },
  ],
};

export default article;
