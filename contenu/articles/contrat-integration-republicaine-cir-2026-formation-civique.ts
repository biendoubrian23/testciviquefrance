import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse, puis réécrit en entier par le
 * robot éditorial le 25/12/2026 (liste « à revérifier » de
 * `docs/seo/MOTS-CLES.md`), au format court et visuel. La version migrée
 * donnait une formation civique de « 4 jours (32 heures) » (F17048 : 4
 * sessions, 24 heures), des cours de français sous le niveau « A1 » (A2), des
 * listes de personnes concernées et dispensées sans source (les cartes
 * visiteur, étudiant, talent ou pour soins n'y figuraient pas comme
 * dispensées ; « 3 ans avec un titre dispensé » n'apparaît nulle part), et
 * renvoyait vers un autre site.
 * Source lue le 25/12/2026 : service-public F17048 (vérifiée le 26/06/2026).
 */
const article: Article = {
  slug: "contrat-integration-republicaine-cir-2026-formation-civique",
  titre: "Contrat d'intégration républicaine (CIR) : qui le signe, ce qu'il contient, et ce qui arrive si vous ne le respectez pas",
  titreSeo: "CIR : durée, formation civique et obligations",
  resume: "Le contrat d'intégration républicaine en clair : qui doit le signer, la formation civique de 24 heures, les cours de français, sa durée et ses conséquences.",
  chapo: "Le contrat d'intégration républicaine (CIR) se signe à l'OFII quand vous êtes admis pour la première fois à vous installer en France. Il dure ==1 an== et comprend une formation civique de ==24 heures==, et des cours de français si votre niveau est sous A2. Ne pas le respecter ferme l'accès à la carte pluriannuelle.",
  publieLe: "2026-03-09",
  modifieLe: "2026-12-25",
  minutes: 4,
  theme: "Le contrat d'intégration républicaine (CIR) : personnes concernées et dispensées, formation civique et linguistique, durée, entretien de suivi et conséquences d'un non-respect (service-public, F17048)",
  motsCles: [
    "contrat d'intégration républicaine",
    "CIR",
    "CIR OFII",
    "formation civique OFII",
    "contrat d'intégration républicaine durée",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/formation-civique-site-officiel.webp",
    alt: "La façade de l'hôtel de Beauvau, siège du ministère de l'Intérieur à Paris, vue depuis son jardin ensoleillé",
    largeur: 1200,
    hauteur: 799,
    credit: "Croquant, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:H%C3%B4tel_de_Beauvau_JP2010_2.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que le contrat d'intégration républicaine ?",
    },
    {
      type: "p",
      texte: "C'est un contrat entre l'État et l'étranger non européen qui reçoit son premier titre de séjour, la carte qui l'autorise à vivre en France. Il le signe s'il veut s'installer durablement. Il est préparé par l'Office français de l'immigration et de l'intégration (l'OFII), l'organisme public qui accueille les nouveaux arrivants, et signé aussi par le préfet ([F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048)).",
    },
    {
      type: "p",
      texte: "Le contrat vous est présenté, traduit dans une langue que vous comprenez, lors d'un entretien à l'OFII. Voici les chiffres à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1 an", libelle: "durée du contrat, prolongeable d'1 an au plus" },
        { valeur: "24 heures", libelle: "de formation civique, en 4 sessions" },
        { valeur: "A2", libelle: "niveau de français en dessous duquel des cours sont proposés" },
        { valeur: "600 heures", libelle: "durée de la formation de français" },
      ],
      source: "[Service-public, F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048) (vérifiée le 26/06/2026), lue le 25/12/2026",
    },
    {
      type: "h2",
      texte: "Qui doit signer le CIR ?",
    },
    {
      type: "p",
      texte: "Le CIR concerne en principe les titulaires d'une carte de séjour temporaire ou pluriannuelle. Mais beaucoup de cartes en sont exclues. Voici ce que dit service-public, carte par carte :",
    },
    {
      type: "comparaison",
      titre: "Le CIR selon votre carte de séjour",
      colonnes: [
        {
          titre: "CIR à signer",
          ton: "vert",
          items: [
            "Vie privée et familiale (la plupart des cas).",
            "Visa long séjour valant titre de séjour « salarié ».",
            "Profession commerciale, industrielle ou artisanale.",
            "Réfugié, protection subsidiaire, apatride, et leur famille.",
          ],
        },
        {
          titre: "Pas de CIR",
          ton: "gris",
          items: [
            "Visiteur, étudiant, stagiaire, jeune au pair.",
            "Talent, travailleur temporaire, saisonnier, salarié détaché ICT.",
            "Carte obtenue pour raisons de santé.",
            "Certificat de résidence d'Algérien.",
          ],
        },
      ],
      legende: "Source : service-public, F17048 (vérifiée le 26/06/2026), lue le 25/12/2026. Les citoyens européens et leur famille ne sont pas concernés.",
    },
    {
      type: "p",
      texte: "Vous êtes aussi dispensé si vous avez fait au moins 3 années d'études secondaires dans un établissement français, ou au moins 1 année d'études supérieures en France. Sans CIR à l'arrivée, vous pouvez demander à le signer, auprès de la direction de l'OFII de votre lieu de résidence. Depuis le 1er janvier 2027, l'OFII peut aussi [transmettre votre demande d'inscription à France Travail](/articles/inscription-france-travail-etranger-ofii).",
    },
    {
      type: "h2",
      texte: "Que contient le contrat ?",
    },
    {
      type: "p",
      texte: "En signant, vous vous engagez à suivre les formations prescrites avec sérieux, à répondre aux convocations de l'OFII et à lui signaler tout changement de situation. Le contrat se déroule en quatre temps :",
    },
    {
      type: "etapes",
      titre: "Le CIR, du premier rendez-vous au bilan",
      etapes: [
        { titre: "Entretien à l'OFII", texte: "Présentation du contrat, test de français écrit et oral, signature.", quand: "à l'arrivée" },
        { titre: "Formation civique", texte: "Valeurs, institutions, droits et devoirs, histoire, vie en France.", quand: "4 sessions, 24 heures" },
        { titre: "Cours de français", texte: "Si le test donne un niveau inférieur à A2 ; possible aussi en ligne.", quand: "600 heures" },
        { titre: "Entretien de suivi", texte: "Bilan des formations, orientation vers France Travail ou une mission locale.", quand: "dans les 6 mois" },
      ],
    },
    {
      type: "p",
      texte: "À Mayotte, la formation civique compte 2 sessions, 12 heures en tout. En Guadeloupe, en Guyane, en Martinique, à La Réunion, à Mayotte et à Saint-Pierre-et-Miquelon, elle ajoute un volet sur l'histoire et la géographie du territoire.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La formation civique du CIR dure 4 jours de 8 heures.",
          vrai: false,
          explication: "Non. Elle compte 4 sessions, 24 heures en tout, et 12 heures à Mayotte (F17048).",
        },
        {
          texte: "Les cours de français sont proposés sous le niveau A1.",
          vrai: false,
          explication: "Non. Ils sont proposés si votre résultat est inférieur au niveau A2 (F17048).",
        },
        {
          texte: "Suivre la formation civique dispense de l'examen civique.",
          vrai: false,
          explication: "Non. Depuis le 1er janvier 2026, une première carte pluriannuelle ou de résident demande aussi la réussite à l'examen civique (F17048).",
        },
      ],
    },
    {
      type: "appli",
      titre: "Après le CIR, l'examen civique : préparez-le chez vous",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques de la formation civique.",
        "Entraînez-vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Que se passe-t-il si vous ne respectez pas le CIR ?",
    },
    {
      type: "p",
      texte: "Le préfet peut résilier le contrat, sur proposition de l'OFII, si vous ne suivez pas une formation sans motif légitime. Il doit d'abord vous dire pourquoi. Ensuite, vous ne pouvez pas obtenir de carte pluriannuelle, et votre carte d'un an ne peut être renouvelée que 3 fois au plus ([F17048](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048)).",
    },
    {
      type: "p",
      texte: "Ne confondez pas le CIR avec le [contrat d'engagement républicain](/articles/contrat-engagement-republicain-2026-obligations-formation-civique), signé pour toute demande de titre. Le contenu de la formation est présenté dans [le site officiel de la formation civique](/articles/formation-civique-site-officiel), et le niveau de langue dans notre page sur [les niveaux A2, B1 et B2](/articles/niveau-francais-a2-b1-b2-2026-titre-sejour-naturalisation). Pour réviser, voyez [comment réviser l'examen civique par thème](/articles/reviser-examen-civique-par-theme).",
    },
  ],
  faq: [
    {
      question: "Qui doit signer le contrat d'intégration républicaine ?",
      reponse: "L'étranger non européen admis pour la première fois au séjour qui veut s'installer durablement, avec une carte vie privée et familiale, salarié ou réfugié par exemple. Les cartes visiteur, étudiant, talent, stagiaire, pour soins ou le certificat de résidence d'Algérien n'en demandent pas (F17048).",
    },
    {
      question: "Combien de temps dure le contrat d'intégration républicaine ?",
      reponse: "Le CIR est conclu pour 1 an. Le préfet peut le prolonger d'1 an au plus, sur proposition de l'OFII, pour un motif légitime. Il faut que vos formations soient encore en cours et que votre séjour soit régulier (F17048).",
    },
    {
      question: "Combien d'heures dure la formation civique ?",
      reponse: "La formation civique du CIR compte 4 sessions, pour 24 heures en tout. À Mayotte, elle compte 2 sessions, soit 12 heures. Dans les départements d'outre-mer et à Saint-Pierre-et-Miquelon, elle ajoute un volet sur l'histoire et la géographie du territoire (F17048).",
    },
  ],
  sources: [
    {
      titre: "Service-public : contrat d'intégration républicaine (CIR), fiche F17048 (vérifiée le 26 juin 2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17048",
      type: "officiel",
      luLe: "2026-12-25",
    },
  ],
};

export default article;
