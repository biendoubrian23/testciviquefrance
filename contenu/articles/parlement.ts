import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 23/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0298 du 22/12 :
 * rien sur nos sujets). Famille examen civique (2 sur les dix dernières
 * publications), thématique officielle « Système institutionnel et
 * politique » (référentiel : « faire les lois (députés et sénateurs) », « la
 * durée des principaux mandats : président, députés, sénateurs, maires »).
 * Requête visée : « le parlement » (1 k à 10 k recherches par mois,
 * Planificateur, France, mesure du 15/12/2026, `docs/seo/VOLUMES.md`).
 * L'angle : les 8 questions des listes officielles (CSP et CR) sur le
 * Parlement, corrigées, et le parcours d'une vraie loi du moment, la loi de
 * financement de la sécurité sociale pour 2027 (adoptée le 18/12, Conseil
 * constitutionnel saisi le 21/12).
 * Sources lues le 23/12/2026 : Constitution en vigueur (art. 10, 24, 39, 45,
 * 49, 61) sur conseil-constitutionnel.fr ; fiches de synthèse n° 1 et n° 3 de
 * l'Assemblée nationale ; page « Mode d'élection des sénateurs » du Sénat ;
 * dossier législatif du Sénat sur le PLFSS 2027 (page du 23/12) ; listes
 * officielles des questions CSP et CR (formation-civique.interieur.gouv.fr).
 * Couverture reprise de `separation-des-pouvoirs` (Openverse et Commons
 * saturés ce matin).
 */
const article: Article = {
  slug: "parlement",
  titre: "Le Parlement : 577 députés, 348 sénateurs, et les 8 questions de la liste officielle de l'examen civique, corrigées",
  titreSeo: "Le Parlement : rôle, députés et sénateurs",
  resume: "Le Parlement en mots simples : son rôle, l'Assemblée nationale et le Sénat, le vote d'une loi, et les 8 questions de la liste officielle de l'examen.",
  chapo: "Le Parlement ==vote les lois== et contrôle le gouvernement. Il a deux assemblées : l'Assemblée nationale, avec 577 députés élus pour 5 ans, et le Sénat, avec 348 sénateurs élus pour 6 ans. Les listes officielles de l'examen civique posent 8 questions sur lui. Voici les réponses.",
  publieLe: "2026-12-23",
  modifieLe: "2026-12-23",
  minutes: 6,
  theme: "Le Parlement français : rôle, Assemblée nationale et Sénat, vote de la loi, et les questions de la liste officielle de l'examen civique",
  motsCles: [
    "le parlement",
    "parlement français",
    "rôle du parlement",
    "combien de députés",
    "durée mandat sénateur",
    "parlement examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/separation-des-pouvoirs-palais-bourbon.webp",
    alt: "La façade à colonnes du Palais Bourbon, siège de l'Assemblée nationale à Paris, avec des drapeaux français devant les marches",
    largeur: 1200,
    hauteur: 797,
    credit: "Funky Tee, via Wikimedia Commons",
    licence: "CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Assemblee_Nationale_fa%C3%A7ade.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que le Parlement ?",
    },
    {
      type: "p",
      texte: "Le Parlement est l'institution qui fait les lois. La Constitution lui donne trois missions : ==voter la loi==, contrôler l'action du gouvernement et évaluer les politiques publiques ([article 24](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)). Il est formé de deux assemblées. Voici les chiffres à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "577", libelle: "députés à l'Assemblée nationale" },
        { valeur: "5 ans", libelle: "de mandat pour un député" },
        { valeur: "348", libelle: "sénateurs au Sénat" },
        { valeur: "6 ans", libelle: "de mandat pour un sénateur" },
      ],
      source: "[Constitution, article 24](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur), [Assemblée nationale, fiche n° 3](https://www.assemblee-nationale.fr/dyn/synthese/deputes-groupes-parlementaires/l-election-des-deputes) et [Sénat](https://www.senat.fr/connaitre-le-senat/role-et-fonctionnement/mode-delection-des-senateurs.html), lus le 23/12/2026",
    },
    {
      type: "p",
      texte: "Les deux assemblées ne sont pas élues de la même façon. Les députés sont élus au **suffrage universel direct** : les électeurs votent pour eux. Les sénateurs sont élus au **suffrage indirect** : ce sont environ 160 000 élus, les « grands électeurs » (maires, conseillers, députés), qui votent pour eux.",
    },
    {
      type: "comparaison",
      titre: "Assemblée nationale ou Sénat ?",
      colonnes: [
        {
          titre: "Assemblée nationale",
          ton: "bleu",
          items: [
            "Siège au Palais Bourbon, à Paris.",
            "577 députés, élus pour 5 ans par les électeurs.",
            "Peut renverser le gouvernement (motion de censure).",
            "A le dernier mot si les deux assemblées ne s'accordent pas.",
          ],
        },
        {
          titre: "Sénat",
          ton: "rouge",
          items: [
            "Siège au Palais du Luxembourg, à Paris.",
            "348 sénateurs, élus pour 6 ans par les grands électeurs.",
            "Représente les collectivités : communes, départements, régions.",
            "La moitié des sièges est renouvelée tous les 3 ans.",
          ],
        },
      ],
      legende: "Sources : Constitution (articles 24, 45 et 49) ; Assemblée nationale, fiche de synthèse n° 1 ; Sénat, « Mode d'élection des sénateurs », lus le 23/12/2026.",
    },
    {
      type: "appli",
      titre: "Les institutions tombent à l'examen : entraînez-vous dessus",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les institutions.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Système institutionnel et politique",
        question: "Pour combien de temps sont élus les sénateurs ?",
        choix: ["5 ans", "6 ans", "9 ans"],
        reponse: 1,
        explication: "Les sénateurs sont élus pour 6 ans, et le Sénat se renouvelle par moitié tous les 3 ans.",
      },
    },
    {
      type: "h2",
      texte: "Comment une loi est-elle votée ?",
    },
    {
      type: "p",
      texte: "Un texte peut venir du gouvernement (un « projet de loi ») ou d'un parlementaire (une « proposition de loi »). Il passe ensuite dans les deux assemblées, qui doivent adopter ==le même texte== ([article 45](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)). Ces allers-retours s'appellent la « navette ».",
    },
    {
      type: "etapes",
      titre: "Le chemin d'une loi",
      etapes: [
        { titre: "Le dépôt", texte: "Le texte est déposé à l'Assemblée nationale ou au Sénat." },
        { titre: "Les deux lectures", texte: "Chaque assemblée l'étudie, le modifie et le vote." },
        { titre: "Le désaccord", texte: "Une commission de députés et de sénateurs, en nombre égal, cherche un texte commun." },
        { titre: "Le dernier mot", texte: "Sans accord, le gouvernement peut faire trancher l'Assemblée nationale." },
        { titre: "Le contrôle", texte: "Le Conseil constitutionnel peut être saisi avant la promulgation.", quand: "1 mois pour juger" },
        { titre: "La promulgation", texte: "Le Président signe la loi, publiée au Journal officiel (le journal des textes de l'État).", quand: "sous 15 jours" },
      ],
    },
    {
      type: "p",
      texte: "Un exemple récent : la loi de financement de la sécurité sociale pour 2027. Elle a été adoptée définitivement le 18 décembre 2026. Le 21 décembre, des députés et des sénateurs ont saisi le Conseil constitutionnel. Il a jugé le 30 décembre, et la [loi](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055399939) est parue au Journal officiel le 31.",
    },
    {
      type: "encadre",
      titre: "Ce que cette loi change pour les étrangers",
      texte: "Elle prévoit ==un an de résidence== avant la plupart des prestations familiales et l'APL, pour une partie des étrangers non européens. Le délai ne s'applique pas encore : un décret doit fixer la date, au plus tard le 1er juillet 2027. Tout est expliqué sur notre page [allocations familiales et délai d'un an](/articles/allocations-familiales-etrangers-delai-un-an).",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Quelles questions sur le Parlement à l'examen civique ?",
    },
    {
      type: "p",
      texte: "Les [listes officielles](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) de la carte de séjour pluriannuelle posent 8 questions sur le Parlement. Celle de la carte de résident en reprend deux. Voici des réponses courtes, tirées de la Constitution et des sites des deux assemblées :",
    },
    {
      type: "tableau",
      entetes: ["Question de la liste", "Réponse"],
      lignes: [
        ["Combien de députés composent l'Assemblée nationale ?", "577"],
        ["Pour combien de temps sont élus les députés ?", "5 ans"],
        ["Qui élit les députés ?", "Les électeurs : les citoyens français de 18 ans et plus, inscrits sur les listes"],
        ["Pour combien de temps sont élus les sénateurs ?", "6 ans"],
        ["Quand sont élus les sénateurs ?", "Tous les 3 ans, la moitié des sièges, en septembre"],
        ["Qui vote les lois ?", "Le Parlement : les députés et les sénateurs"],
        ["Quel est le rôle des députés ?", "Voter les lois et contrôler le gouvernement"],
        ["Quel est le rôle du Parlement ?", "Voter la loi, contrôler le gouvernement, évaluer les politiques publiques"],
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le Sénat peut renverser le gouvernement.",
          vrai: false,
          explication: "Non. Seule l'Assemblée nationale peut voter une motion de censure contre le gouvernement (article 49).",
        },
        {
          texte: "Les sénateurs sont élus directement par les électeurs.",
          vrai: false,
          explication: "Non. Ils sont élus par environ 160 000 grands électeurs, des élus (Sénat).",
        },
        {
          texte: "Une loi votée s'applique dès le lendemain du vote.",
          vrai: false,
          explication: "Non. Elle doit être promulguée par le Président puis publiée au Journal officiel (article 10).",
        },
      ],
    },
    {
      type: "qcm",
      thematique: "Système institutionnel et politique",
      question: "Qui vote les lois en France ?",
      choix: ["Le Président de la République", "Le Parlement", "Le Conseil constitutionnel"],
      reponse: 1,
      explication: "Le Parlement, formé de l'Assemblée nationale et du Sénat, vote la loi (Constitution, article 24). Le Président la promulgue, le Conseil constitutionnel la contrôle.",
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "Le Parlement est l'un des trois pouvoirs : lisez notre page sur la [séparation des pouvoirs](/articles/separation-des-pouvoirs). Pour le contrôle des lois, voyez le [Conseil constitutionnel](/articles/conseil-constitutionnel). Notre guide des [institutions françaises](/articles/institutions-francaises-president-assemblee-senat) présente aussi le gouvernement, et une page explique [ce que peut faire le président](/articles/president-de-la-republique).",
    },
  ],
  faq: [
    {
      question: "Quel est le rôle du Parlement ?",
      reponse: "Le Parlement vote la loi, contrôle l'action du gouvernement et évalue les politiques publiques (Constitution, article 24). Il est formé de deux assemblées : l'Assemblée nationale, avec 577 députés, et le Sénat, avec 348 sénateurs. Les deux doivent adopter le même texte pour qu'une loi soit votée.",
    },
    {
      question: "Quelle est la différence entre l'Assemblée nationale et le Sénat ?",
      reponse: "Les députés sont élus pour 5 ans par les électeurs, les sénateurs pour 6 ans par environ 160 000 grands électeurs. Le Sénat représente les collectivités territoriales. Seule l'Assemblée nationale peut renverser le gouvernement, et elle peut avoir le dernier mot sur une loi en cas de désaccord.",
    },
    {
      question: "Combien de temps faut-il pour qu'une loi s'applique ?",
      reponse: "Après le vote définitif, le Président de la République a 15 jours pour promulguer la loi, qui est ensuite publiée au Journal officiel. Si le Conseil constitutionnel est saisi, ce délai est suspendu : il a un mois pour juger. Certaines règles attendent encore un décret.",
    },
  ],
  sources: [
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur (articles 10, 24, 39, 45, 49, 61)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-23",
    },
    {
      titre: "Assemblée nationale : fiche de synthèse n° 1, l'Assemblée nationale et le Sénat",
      url: "https://questions.assemblee-nationale.fr/dyn/synthese/assemblee-nationale-generalites/l-assemblee-nationale-et-le-senat-caracteres-generaux-du-parlement",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Assemblée nationale : fiche de synthèse n° 3, l'élection des députés",
      url: "https://www.assemblee-nationale.fr/dyn/synthese/deputes-groupes-parlementaires/l-election-des-deputes",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Sénat : mode d'élection des sénateurs",
      url: "https://www.senat.fr/connaitre-le-senat/role-et-fonctionnement/mode-delection-des-senateurs.html",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Sénat : dossier législatif du projet de loi de financement de la sécurité sociale pour 2027 (page du 23 décembre 2026)",
      url: "https://www.senat.fr/dossier-legislatif/plfss2027.html",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-23",
    },
  ],
};

export default article;
