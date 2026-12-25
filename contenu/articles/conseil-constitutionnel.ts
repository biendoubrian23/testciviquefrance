import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 21/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (pas d'édition du JORF
 * depuis le n° 0297 du 20/12, déjà traité). Famille examen civique (1 sur les
 * dix dernières publications), thématique officielle « Système institutionnel
 * et politique » (référentiel : « autres institutions : Conseil
 * constitutionnel »).
 * Requête visée : « conseil constitutionnel » (10 k à 100 k recherches par
 * mois, Planificateur, France, mesures du 15/12 et du 17/12/2026,
 * `docs/seo/VOLUMES.md`) ; « conseil constitutionnel rôle » 100 à 1 k.
 * L'angle neuf : la QPC n° 2026-1246 sur l'article L. 432-12 du CESEDA (carte
 * de résident retirée, autorisation provisoire de séjour), renvoyée par le
 * Conseil d'État le 04/12/2026 et enregistrée le 07/12/2026.
 * Sources lues le 21/12/2026 : Constitution en vigueur (art. 56, 61, 61-1,
 * 62) et pages « Présentation générale », « Le Palais-Royal », « Affaires en
 * instance » et « Bilan statistique » (conseil-constitutionnel.fr) ; portail
 * QPC 360 ; décision du Conseil d'État n° 519556 du 04/12/2026 (PDF de
 * saisine) ; listes officielles des questions CSP et CR.
 */
const article: Article = {
  slug: "conseil-constitutionnel",
  titre: "Conseil constitutionnel : à quoi sert-il ? Son rôle expliqué simplement, et la question qu'il examine sur la carte de résident",
  titreSeo: "Conseil constitutionnel : rôle, membres et QPC",
  resume: "Le Conseil constitutionnel en mots simples : son rôle, ses 9 membres, la QPC, et la question qu'il examine sur la carte de résident retirée.",
  chapo: "Le Conseil constitutionnel vérifie que ==les lois respectent la Constitution==. Il compte 9 membres, nommés pour 9 ans, et ses décisions s'imposent à tous. En ce moment, il examine une règle sur le retrait de la carte de résident (le titre de séjour de 10 ans). Voici son rôle, en mots simples.",
  publieLe: "2026-12-21",
  modifieLe: "2026-12-21",
  minutes: 4,
  theme: "Le Conseil constitutionnel : rôle, composition, saisine, QPC, et la QPC n° 2026-1246 sur l'article L. 432-12 du CESEDA",
  motsCles: [
    "conseil constitutionnel",
    "conseil constitutionnel rôle",
    "rôle du conseil constitutionnel",
    "qpc",
    "question prioritaire de constitutionnalité",
    "conseil constitutionnel examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/conseil-constitutionnel.webp",
    alt: "La façade du Palais-Royal à Paris, avec un drapeau français sur le toit et des passants sur la place",
    largeur: 1200,
    hauteur: 682,
    credit: "Alexandre Prevot from Nancy, France, via Wikimedia Commons",
    licence: "CC BY-SA 2.0",
    source: "https://commons.wikimedia.org/wiki/File:Palais_Royal,_Paris_8_September_2019.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que le Conseil constitutionnel ?",
    },
    {
      type: "p",
      texte: "La Constitution est le texte le plus important de la France : elle dit qui gouverne et quels droits sont protégés. Le Conseil constitutionnel est l'institution qui vérifie que **les lois la respectent**. Il siège au Palais-Royal, à Paris, depuis sa création fin 1958 ([Conseil constitutionnel](https://www.conseil-constitutionnel.fr/le-conseil-constitutionnel/presentation-generale)).",
    },
    {
      type: "p",
      texte: "Il contrôle aussi la régularité de l'élection du Président de la République, des élections des parlementaires et des référendums. Voici les chiffres à retenir :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "9", libelle: "membres nommés" },
        { valeur: "9 ans", libelle: "de mandat, non renouvelable" },
        { valeur: "3 ans", libelle: "un tiers des membres change" },
        { valeur: "1 mois", libelle: "pour juger une loi (8 jours en urgence)" },
      ],
      source: "[Constitution, articles 56 et 61](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur), lus le 21/12/2026",
    },
    {
      type: "p",
      texte: "Qui nomme les membres ? Le Président de la République en nomme 3, le président de l'Assemblée nationale 3, et le président du Sénat 3. Les anciens Présidents de la République sont membres de droit, à vie ([article 56](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)).",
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
        question: "Combien de membres nommés compte le Conseil constitutionnel ?",
        choix: ["5", "9", "12"],
        reponse: 1,
        explication: "Neuf membres, nommés pour 9 ans (Constitution, article 56).",
      },
    },
    {
      type: "h2",
      texte: "Comment le Conseil constitutionnel est-il saisi ?",
    },
    {
      type: "p",
      texte: "« Saisir » le Conseil veut dire lui demander de juger. Il y a deux chemins : avant qu'une loi s'applique, ou après, pendant un procès. Le second s'appelle la **question prioritaire de constitutionnalité (QPC)**. Elle existe depuis le 1er mars 2010 ([portail QPC 360](https://qpc360.conseil-constitutionnel.fr/)).",
    },
    {
      type: "comparaison",
      titre: "Deux façons de saisir le Conseil",
      colonnes: [
        {
          titre: "Avant la loi (article 61)",
          ton: "bleu",
          items: [
            "Le texte est voté, mais pas encore promulgué.",
            "Saisi par le Président, le Premier ministre, les présidents des deux assemblées, ou **60 députés ou 60 sénateurs**.",
            "Décision en 1 mois.",
          ],
        },
        {
          titre: "Après la loi : la QPC (article 61-1)",
          ton: "violet",
          items: [
            "La loi s'applique déjà.",
            "Une personne qui a un procès dit qu'elle viole un droit garanti par la Constitution.",
            "Le **Conseil d'État** ou la **Cour de cassation** décide de transmettre.",
          ],
        },
      ],
      legende: "Source : Constitution, articles 61 et 61-1, conseil-constitutionnel.fr, lus le 21/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Vous pouvez écrire directement au Conseil constitutionnel pour contester une loi.",
          vrai: false,
          explication: "Non. La QPC se pose pendant un procès, et passe par le Conseil d'État ou la Cour de cassation (article 61-1).",
        },
        {
          texte: "On peut faire appel d'une décision du Conseil constitutionnel.",
          vrai: false,
          explication: "Non. Ses décisions « ne sont susceptibles d'aucun recours » et s'imposent à toutes les autorités (article 62).",
        },
        {
          texte: "Une loi jugée contraire à la Constitution peut disparaître.",
          vrai: true,
          explication: "Oui. Après une QPC, la règle est abrogée, le jour de la décision ou à une date fixée par le Conseil (article 62).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Quelle question examine-t-il sur la carte de résident ?",
    },
    {
      type: "p",
      texte: "Depuis la loi du 26 janvier 2024, la préfecture peut retirer la carte de résident si la personne est une « menace grave pour l'ordre public » (article L. 432-4 du CESEDA, le code des étrangers). Si elle ne peut pas être expulsée, elle reçoit de droit une **autorisation provisoire de séjour**, et non une carte ([L. 432-12](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059481)).",
    },
    {
      type: "p",
      texte: "Un étranger dont la carte a été retirée conteste cette règle devant le tribunal administratif (le juge des décisions de l'administration). Selon lui, elle porte atteinte au droit de mener une vie familiale normale. Le Conseil d'État a jugé la question « sérieuse » et l'a transmise ([décision n° 519556](https://www.conseil-constitutionnel.fr/sites/default/files/2026-12/20261246qpc_saisinece.pdf)). Voici son chemin :",
    },
    {
      type: "etapes",
      titre: "Le chemin de la QPC n° 2026-1246",
      etapes: [
        { titre: "Le tribunal administratif", texte: "Le tribunal de Strasbourg transmet la question au Conseil d'État.", quand: "4 septembre 2026" },
        { titre: "Le Conseil d'État", texte: "Il juge la question sérieuse et la renvoie.", quand: "4 décembre 2026" },
        { titre: "Le Conseil constitutionnel", texte: "La question est enregistrée : affaire n° 2026-1246 QPC.", quand: "7 décembre 2026" },
        { titre: "La décision", texte: "Règle conforme, ou abrogée. Date pas encore publiée.", quand: "à venir" },
      ],
    },
    {
      type: "encadre",
      titre: "Rien ne change aujourd'hui",
      texte: "L'article L. 432-12 s'applique tant que le Conseil n'a pas rendu sa décision. Elle sera publiée sur la page des [affaires en instance](https://www.conseil-constitutionnel.fr/decisions/affaires-en-instances), puis au Journal officiel (le journal où l'État publie ses textes). Pour votre situation, adressez-vous à un avocat ou à une association comme La Cimade. Sur le retrait de la carte, lisez notre page [retrait du titre de séjour](/articles/retrait-titre-de-sejour).",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Que retenir pour l'examen civique ?",
    },
    {
      type: "p",
      texte: "Le [référentiel de l'examen](https://formation-civique.interieur.gouv.fr/) range le Conseil constitutionnel parmi les « autres institutions », avec le [Défenseur des droits](/articles/defenseur-des-droits). Il ne fait pas partie des trois pouvoirs : il les contrôle. Les listes officielles demandent aussi « Qu'est-ce que la Constitution ? ». Testez-vous :",
    },
    {
      type: "qcm",
      thematique: "Système institutionnel et politique",
      question: "Quel est le rôle principal du Conseil constitutionnel ?",
      choix: ["Voter les lois", "Vérifier que les lois respectent la Constitution", "Juger les crimes"],
      reponse: 1,
      explication: "Le Parlement vote les lois, les tribunaux jugent les crimes. Le Conseil constitutionnel contrôle que les lois respectent la Constitution (articles 61 et 61-1).",
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "Le Conseil a déjà jugé des règles des étrangers : par exemple, sur la [commission du titre de séjour](/articles/commission-titre-de-sejour) en octobre 2026. Pour comprendre sa place, lisez aussi nos pages sur la [Constitution de 1958](/articles/constitution-1958), la [séparation des pouvoirs](/articles/separation-des-pouvoirs) et l'[État de droit](/articles/etat-de-droit).",
    },
  ],
  faq: [
    {
      question: "Quel est le rôle du Conseil constitutionnel ?",
      reponse: "Il vérifie que les lois respectent la Constitution, avant leur promulgation ou, par la QPC, pendant un procès. Il contrôle aussi la régularité de l'élection présidentielle, des élections des députés et des sénateurs, et des référendums. Ses décisions s'imposent à toutes les autorités, sans recours possible.",
    },
    {
      question: "Qui nomme les membres du Conseil constitutionnel ?",
      reponse: "Il compte neuf membres nommés pour neuf ans, sans renouvellement. Le Président de la République en nomme trois, le président de l'Assemblée nationale trois, et le président du Sénat trois. Un tiers change tous les trois ans. Les anciens Présidents de la République sont membres de droit.",
    },
    {
      question: "Qu'est-ce qu'une QPC ?",
      reponse: "La question prioritaire de constitutionnalité permet à une personne qui a un procès de dire qu'une loi viole un droit garanti par la Constitution. Le Conseil d'État ou la Cour de cassation décide de la transmettre. Si le Conseil constitutionnel lui donne raison, la règle est abrogée.",
    },
  ],
  sources: [
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur (articles 56, 61, 61-1, 62)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-21",
    },
    {
      titre: "Conseil constitutionnel : présentation générale",
      url: "https://www.conseil-constitutionnel.fr/le-conseil-constitutionnel/presentation-generale",
      type: "officiel",
      luLe: "2026-12-21",
    },
    {
      titre: "Conseil constitutionnel : affaires en instance (n° 2026-1246 QPC, enregistrée le 07/12/2026)",
      url: "https://www.conseil-constitutionnel.fr/decisions/affaires-en-instances",
      type: "officiel",
      luLe: "2026-12-21",
    },
    {
      titre: "Conseil d'État, décision n° 519556 du 4 décembre 2026 (renvoi de la QPC sur l'article L. 432-12 du CESEDA)",
      url: "https://www.conseil-constitutionnel.fr/sites/default/files/2026-12/20261246qpc_saisinece.pdf",
      type: "juridique",
      luLe: "2026-12-21",
    },
    {
      titre: "Légifrance : CESEDA, article L. 432-12",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049059481",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Conseil constitutionnel : portail QPC 360",
      url: "https://qpc360.conseil-constitutionnel.fr/",
      type: "officiel",
      luLe: "2026-12-21",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-12-21",
    },
  ],
};

export default article;
