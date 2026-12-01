import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-vie-pratique-2.ts`
 * et `lib/data/seo-articles.ts`, sans changer d'adresse.
 * Réécrit en entier par le robot éditorial le 01/12/2026 (liste « à
 * revérifier » de `docs/seo/MOTS-CLES.md`), au format court et visuel.
 * Faux dans la version d'avant : « B1 oral minimum » pour la naturalisation
 * (B2 à l'oral et à l'écrit, F11926), le DELF B1 « requis pour la
 * naturalisation », l'A2 pour la carte de résident (B1, F34501), le « TCF
 * ANF » ; retirés faute de source officielle : les prix des examens, les
 * sessions, les durées de préparation.
 * Sources lues le 01/12/2026 : service-public F11926 (vérifiée le
 * 01/01/2026, onglets naturalisation et mariage) et F34501 (vérifiée le
 * 10/02/2026). France Éducation international n'a pas pu être lu (contrôle
 * anti-robot) : rien n'est écrit sur le DILF au-delà de service-public.
 */
const article: Article = {
  slug: "delf-tcf-dilf-certification-francais-2026-titre-sejour-naturalisation-laquelle-choisir",
  titre: "DELF, TCF ou TEF : quel test de français pour votre carte de séjour ou votre naturalisation ?",
  titreSeo: "DELF, TCF ou TEF : quel test de français choisir ?",
  resume: "A2 pour la carte pluriannuelle, B1 pour la carte de résident, B2 pour la nationalité : quel diplôme ou test de français est accepté, et lequel choisir.",
  chapo: "Le niveau dépend de votre demande : ==A2== pour une première carte pluriannuelle, ==B1== pour une première carte de résident, ==B2 à l'oral et à l'écrit== pour la nationalité. Un diplôme comme le DELF ne s'arrête jamais de compter. Un test TCF ou TEF est plus rapide, mais il n'est valable que ==2 ans==.",
  publieLe: "2026-04-10",
  modifieLe: "2026-12-01",
  minutes: 5,
  theme: "DELF titre de séjour naturalisation France",
  motsCles: [
    "DELF titre de séjour naturalisation France",
    "TCF naturalisation française 2026",
    "DILF titre de séjour France",
    "certification français titre de séjour France 2026",
    "quel diplôme français pour naturalisation",
    "DELF B2 naturalisation",
    "TEF IRN",
    "différence DELF TCF",
    "validité TCF naturalisation",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/salle-examen-tables.webp",
    alt: "Des rangées de tables et de chaises vides dans une grande salle d'examen",
    largeur: 1023,
    hauteur: 653,
    credit: "Lauren Manning, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/28541331@N00/2318943806",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quel niveau de français pour quelle demande ?",
    },
    {
      type: "p",
      texte: "Trois demandes exigent une preuve de français. La ==carte de séjour pluriannuelle== est une carte valable plusieurs années, qui suit souvent le premier titre. La carte de résident est la carte de longue durée qui vient ensuite. La naturalisation par ==décret== est une décision du gouvernement qui vous donne la nationalité française.",
    },
    {
      type: "p",
      texte: "Les niveaux A2, B1 et B2 viennent du ==CECRL==, le cadre européen qui classe la maîtrise d'une langue du niveau A1 (débutant) au niveau C2. Depuis le 1er janvier 2026, chaque demande a son niveau ([service-public, F34501](https://www.service-public.gouv.fr/particuliers/vosdroits/F34501) et [F11926](https://www.service-public.gouv.fr/particuliers/vosdroits/F11926)) :",
    },
    {
      type: "chiffres",
      titre: "Le niveau à prouver",
      chiffres: [
        { valeur: "A2", libelle: "1re carte de séjour pluriannuelle, avant 65 ans" },
        { valeur: "B1", libelle: "1re carte de résident" },
        { valeur: "B2", libelle: "nationalité, par décret ou par mariage, à l'oral et à l'écrit" },
      ],
      source: "Service-public, [F34501](https://www.service-public.gouv.fr/particuliers/vosdroits/F34501) (vérifiée le 10/02/2026) et [F11926](https://www.service-public.gouv.fr/particuliers/vosdroits/F11926) (vérifiée le 01/01/2026), lues le 01/12/2026",
    },
    {
      type: "p",
      texte: "Un niveau plus haut vaut toujours pour un niveau plus bas : un B2 suffit pour une carte de résident. Toutes les cartes ne sont pas concernées : notre page sur le [niveau A2, B1 ou B2](/articles/niveau-francais-a2-b1-b2-2026-titre-sejour-naturalisation) donne la liste des exceptions.",
    },
    {
      type: "h2",
      texte: "DELF, TCF ou TEF : quelle différence ?",
    },
    {
      type: "p",
      texte: "Le DELF est un ==diplôme==. Le TCF et le TEF sont des ==tests==. Pour un titre de séjour, service-public précise que ce sont les deux seuls tests reconnus par le ministère de l'Intérieur. Voici ce qui les sépare :",
    },
    {
      type: "comparaison",
      titre: "Diplôme ou test ?",
      colonnes: [
        {
          titre: "Diplôme (DELF, DALF, DCL…)",
          ton: "bleu",
          items: [
            "Ne s'arrête jamais de compter",
            "Délivré au niveau visé : il faut viser juste",
            "DELF et DALF : France Éducation international",
          ],
        },
        {
          titre: "Test (TCF ou TEF)",
          ton: "ambre",
          items: [
            "Valable **2 ans** seulement",
            "Donne votre niveau, quel qu'il soit",
            "TCF : France Éducation international ; TEF : CCI Paris",
          ],
        },
      ],
      legende: "Sources : service-public F34501 et F11926, lues le 01/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Pour la naturalisation, le niveau B1 à l'oral suffit.",
          vrai: false,
          explication: "F11926 : il faut le B2, à l'oral et à l'écrit, par décret comme par mariage.",
        },
        {
          texte: "Un TCF passé il y a 3 ans compte encore pour une carte de résident.",
          vrai: false,
          explication: "F34501 : l'attestation d'un test est valable 2 ans. Après, il faut le repasser.",
        },
        {
          texte: "Un diplôme français, comme le brevet ou un CAP, peut remplacer le test.",
          vrai: true,
          explication: "F34501 et F11926 citent le brevet et les diplômes à partir du niveau 3 (CAP, BEP).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Lequel choisir ?",
    },
    {
      type: "p",
      texte: "Si votre dépôt est proche, le ==test== est souvent le plus simple : il mesure votre niveau, même s'il est plus haut ou plus bas que prévu. Si vous visez plusieurs étapes, par exemple la carte de résident puis la nationalité, un ==diplôme== au bon niveau vous évite de repasser un test tous les 2 ans.",
    },
    {
      type: "etapes",
      titre: "Avant de vous inscrire",
      etapes: [
        { titre: "Repérez votre niveau", texte: "A2, B1 ou B2, selon la carte ou la nationalité visée." },
        { titre: "Choisissez test ou diplôme", texte: "Test pour un dépôt proche ; diplôme pour plusieurs étapes." },
        { titre: "Vérifiez la date", texte: "Un test doit avoir moins de 2 ans le jour du dépôt.", quand: "2 ans" },
        { titre: "Gardez l'attestation", texte: "Vous la joindrez à votre dossier." },
      ],
    },
    {
      type: "p",
      texte: "Le DILF ne figure pas parmi les diplômes cités par service-public pour ces cartes. Pour la nationalité, un handicap ou un problème de santé peut ouvrir des aménagements, ou une dispense : F11926 en donne les conditions.",
    },
    {
      type: "appli",
      titre: "Le français et l'examen civique vont ensemble : préparez les deux",
      points: [
        "Vérifiez en une minute si l'examen civique vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et l'examen civique ?",
    },
    {
      type: "p",
      texte: "Pour ces mêmes cartes, la langue ne suffit pas : il faut aussi réussir l'==examen civique==, un QCM sur les valeurs et les institutions de la France (F34501). Lisez notre page sur [l'examen pour la carte de résident](/articles/examen-civique-carte-de-resident) et celle sur [l'examen pour la naturalisation](/articles/examen-civique-naturalisation).",
    },
  ],
  faq: [
    {
      question: "Quel niveau de français pour la naturalisation ?",
      reponse: "Le niveau B2, à l'oral et à l'écrit, pour la naturalisation par décret comme pour la déclaration par mariage (service-public, F11926). Il se prouve par un diplôme d'au moins ce niveau, un diplôme français comme le brevet, ou un TCF ou TEF de moins de 2 ans.",
    },
    {
      question: "Combien de temps le TCF est-il valable ?",
      reponse: "L'attestation d'un TCF ou d'un TEF est valable 2 ans, pour une carte de séjour comme pour la nationalité (F34501, F11926). Un diplôme comme le DELF, lui, ne s'arrête pas de compter. Vérifiez la date de votre test avant de déposer votre dossier.",
    },
    {
      question: "Le DELF A2 suffit-il pour la carte de résident ?",
      reponse: "Non. Depuis le 1er janvier 2026, une première carte de résident demande le niveau B1 (F34501). Le DELF A2 vaut pour une première carte de séjour pluriannuelle, qui demande l'A2. Un DELF B1 ou B2 convient pour la carte de résident.",
    },
  ],
  sources: [
    {
      titre: "Service-public : carte de résident et carte de séjour pluriannuelle, justifier de sa connaissance du français, F34501 (vérifiée le 10/02/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34501",
      type: "officiel",
      luLe: "2026-12-01",
    },
    {
      titre: "Service-public : nationalité française, justifier de son niveau en français, F11926 (vérifiée le 01/01/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11926",
      type: "officiel",
      luLe: "2026-12-01",
    },
  ],
};

export default article;
