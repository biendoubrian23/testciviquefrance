import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-batch-mai-2026-1.ts`,
 * sans changer d'adresse.
 * Réécrit en entier le 30/11/2026 par le robot éditorial (liste « à
 * revérifier » de `docs/seo/MOTS-CLES.md`). La version migrée était fausse sur
 * le niveau de français (B1 au lieu de B2), le timbre (55 € au lieu de 255 €),
 * l'examen civique (présenté comme exigé pour le mariage, alors que F39426 le
 * réserve à la naturalisation par décret), et donnait des taux de refus
 * (« ~35 % », « ~12 % »), des délais par préfecture, des seuils de revenus et
 * un « décret du 1er janvier 2026 » sans aucune source officielle.
 * Sources : service-public F2213 (vérifiée le 16/07/2026, lue le 30/11/2026),
 * F2726, F11926 et F39426 (lues le 27/11/2026), code civil art. 21-25-1 (lu
 * le 24/11/2026).
 */
const article: Article = {
  slug: "naturalisation-decret-mariage-2026-comparatif-conditions-delais",
  titre: "Naturalisation par décret ou nationalité par mariage : les différences, et laquelle vous concerne",
  titreSeo: "Naturalisation décret ou mariage : que choisir ?",
  resume: "Décret ou mariage : durée, niveau B2, examen civique, prix, délais. Le comparatif des deux voies vers la nationalité française, sur les textes officiels.",
  chapo: "Si vous êtes marié depuis ==4 ans== à une personne française, vous pouvez demander la nationalité par ==déclaration==, sans examen civique. Sinon, la voie générale est la ==naturalisation par décret== : en principe 5 ans de résidence, l'examen civique et un entretien. Les deux demandent le niveau ==B2== en français et coûtent ==255 €==.",
  publieLe: "2026-05-06",
  modifieLe: "2026-11-30",
  minutes: 7,
  theme: "Naturalisation par décret et déclaration de nationalité par mariage : conditions, langue, examen civique, prix, dépôt, délais et refus",
  motsCles: [
    "naturalisation par décret ou par mariage",
    "naturalisation décret mariage",
    "nationalité française mariage ou décret",
    "différence naturalisation et déclaration",
    "naturalisation par mariage conditions",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/naturalisation-decret-ou-mariage.webp",
    alt: "Tableau ancien montrant un premier mariage civil dans un hôtel de ville, devant un officier portant l'écharpe tricolore",
    largeur: 1024,
    hauteur: 626,
    credit: "dalbera, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/72746018@N00/2642266506",
  },
  blocs: [
    {
      type: "encadre",
      titre: "Article corrigé le 30/11/2026",
      texte: "Une version précédente indiquait le niveau B1 de français, un timbre de 55 € et un examen civique obligatoire pour le mariage. Selon service-public, il faut le niveau ==B2==, le timbre coûte ==255 €==, et l'examen civique concerne seulement la naturalisation par décret. Les taux de refus et les délais « selon les départements », sans source officielle, ont été retirés.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Quelle est la différence entre les deux voies ?",
    },
    {
      type: "p",
      texte: "La ==naturalisation par décret== est une décision de l'État. Un décret, c'est un texte signé par le Premier ministre et publié au Journal officiel. Même si vous remplissez les conditions, l'État peut refuser ou reporter votre demande ([service-public, F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213)).",
    },
    {
      type: "p",
      texte: "La ==nationalité par mariage== est une déclaration. Vous la signez devant un agent de l'État, et elle est enregistrée si vous remplissez les conditions de la loi. Le gouvernement peut seulement s'y opposer dans des cas précis ([service-public, F2726](https://www.service-public.gouv.fr/particuliers/vosdroits/F2726)). Notre guide sur [la nationalité par déclaration](/articles/nationalite-francaise-par-declaration) présente les autres cas de déclaration. Dans les deux cas, la préfecture (le service de l'État dans votre département) reçoit le dossier et vous reçoit en entretien. Pour le décret, il faut aussi un titre de séjour valide : c'est la carte qui vous autorise à vivre en France.",
    },
    {
      type: "tableau",
      entetes: ["", "Naturalisation par décret", "Déclaration par mariage"],
      lignes: [
        ["Pour qui ?", "Toute personne étrangère majeure qui vit en France", "La personne mariée à un Français ou une Française"],
        ["Durée exigée", "5 ans de résidence en France, parfois 2 ans ou aucune", "4 ans de mariage (5 ans dans certains cas)"],
        ["Français", "Niveau B2 à l'oral et à l'écrit", "Niveau B2 à l'oral et à l'écrit"],
        ["Examen civique", "**Oui**", "**Non**"],
        ["Entretien", "Oui, seul", "Oui, en couple"],
        ["Prix", "255 € (127,50 € en Guyane)", "255 € (127,50 € en Guyane)"],
        ["Dépôt", "En ligne, sur le téléservice", "À la préfecture (son service nationalité)"],
        ["Délai de réponse", "18 mois au plus (12 mois après 10 ans en France)", "1 an pour un refus d'enregistrement (2 ans en cas d'opposition)"],
        ["Pouvoir de l'État", "Il peut refuser ou reporter (ajourner)", "Il enregistre si les conditions sont remplies, sauf opposition"],
      ],
      legende: "Sources : service-public F2213 (lue le 30/11/2026), F2726, F11926 et F39426 (lues le 27/11/2026), code civil, article 21-25-1 (lu le 24/11/2026).",
    },
    {
      type: "h2",
      texte: "Quelles sont les conditions de la naturalisation par décret ?",
    },
    {
      type: "p",
      texte: "Selon la fiche [F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213), vous devez :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "avoir **18 ans** (la demande peut être déposée dès 17 ans) ;",
        "**résider en France** : y avoir le centre de vos intérêts, votre travail et votre famille, au moment de la signature du décret ;",
        "y résider depuis **5 ans** ;",
        "avoir un **titre de séjour valide** le jour du dépôt, sauf si vous êtes européen ou suisse ;",
        "réussir l'**examen civique** et passer un **entretien** en préfecture ;",
        "avoir le **niveau B2** en français ;",
        "avoir des **revenus stables et suffisants** pour vous et votre foyer ;",
        "être de « bonnes vie et mœurs », c'est-à-dire ne pas avoir commis d'actes contraires à l'ordre public.",
      ],
    },
    {
      type: "p",
      texte: "La durée de 5 ans a des exceptions. Elle passe à **2 ans** si vous avez obtenu un diplôme de l'enseignement supérieur français après 2 ans d'études, ou pour un parcours d'intégration exceptionnel. Aucune durée n'est exigée, par exemple, pour une personne réfugiée, ou pour une personne qui vient d'un pays francophone et dont le français est la langue maternelle.",
    },
    {
      type: "p",
      texte: "Service-public ne fixe aucun montant de revenus. Pour les erreurs qui font le plus souvent refuser un dossier, lisez [notre article sur les refus de naturalisation](/articles/refus-naturalisation-7-erreurs-90-pourcent-candidats).",
    },
    {
      type: "h2",
      texte: "Quelles sont les conditions de la nationalité par mariage ?",
    },
    {
      type: "p",
      texte: "Selon la fiche [F2726](https://www.service-public.gouv.fr/particuliers/vosdroits/F2726), il faut, le jour de la déclaration :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "être marié depuis **4 ans** ;",
        "ou depuis **5 ans** si vous avez vécu moins de 3 ans en France depuis le mariage. Une exception : votre époux ou épouse était inscrit au registre des Français établis hors de France ;",
        "une **vie commune** qui n'a jamais cessé depuis le mariage ;",
        "un époux ou une épouse ==resté français== pendant tout ce temps ;",
        "le **niveau B2** en français.",
      ],
    },
    {
      type: "p",
      texte: "Le PACS et l'union libre n'ouvrent pas cette voie : seul le mariage compte. Une personne pacsée avec un Français passe par la naturalisation par décret. Le détail du dossier, des pièces et de l'entretien en couple est dans [notre guide de la nationalité par mariage](/articles/nationalite-francaise-par-mariage-2026-conditions-delai-4-ans-dossier).",
    },
    {
      type: "h2",
      texte: "Quel niveau de français, et faut-il passer l'examen civique ?",
    },
    {
      type: "p",
      texte: "Pour les deux voies, il faut ==le niveau B2==, à l'oral et à l'écrit ([service-public, F11926](https://www.service-public.gouv.fr/particuliers/vosdroits/F11926)). B2, c'est le niveau d'une personne qui suit une discussion sur un sujet courant et donne son avis avec des arguments. Vous le prouvez par un diplôme français, comme le brevet, ou par une attestation TCF ou TEF de moins de 2 ans. Notre article sur [les niveaux A2, B1 et B2](/articles/niveau-francais-a2-b1-b2-2026-titre-sejour-naturalisation) explique les tests.",
    },
    {
      type: "p",
      texte: "L'examen civique est un QCM de 40 questions sur les valeurs, les institutions, l'histoire et la vie en France. Il concerne ==seulement la naturalisation par décret== ([service-public, F39426](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426)). La déclaration par mariage n'en demande pas. Mais l'entretien en couple vérifie votre assimilation, c'est-à-dire votre accord avec les valeurs essentielles de la République. Ce que contient l'examen pour la naturalisation est détaillé dans [notre article dédié](/articles/examen-civique-naturalisation).",
    },
    {
      type: "cta",
      texte: "Que vous passiez l'examen civique ou l'entretien, les mêmes thèmes reviennent : laïcité, égalité, institutions. Sur Test Civique France, entraînez-vous sur des questions types corrigées, thème par thème. L'inscription est gratuite.",
    },
    {
      type: "h2",
      texte: "Combien coûte la demande, et où la déposer ?",
    },
    {
      type: "p",
      texte: "Les deux démarches coûtent ==255 €==, payés par timbre fiscal, et 127,50 € en Guyane. Service-public le rappelle : à part ce timbre, la démarche est gratuite. Méfiez-vous des sites privés qui font payer un rendez-vous. Le Sénat a voté le 28 novembre 2026 un timbre à 1 000 €, mais ce n'est pas encore la loi. Notre article sur [l'amendement du Sénat](/articles/timbre-naturalisation-1000-euros-senat) suit la suite du budget.",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Décret** : la demande se dépose en ligne, sur le téléservice de naturalisation. En cas de difficulté, le centre de contact citoyens de l'ANTS ou le point d'accueil numérique de la préfecture peut vous aider. Le téléservice n'est pas ouvert à Saint-Barthélemy, Saint-Martin, Saint-Pierre-et-Miquelon, Wallis-et-Futuna, en Polynésie française et en Nouvelle-Calédonie.",
        "**Mariage** : la déclaration se dépose à la plateforme d'accès à la nationalité française de votre département. C'est le service nationalité de la préfecture. À l'étranger, elle se dépose au consulat.",
      ],
    },
    {
      type: "h2",
      texte: "Combien de temps faut-il attendre ?",
    },
    {
      type: "p",
      texte: "Pour la **naturalisation**, l'administration doit répondre dans les ==18 mois== qui suivent la remise d'un dossier complet, ou 12 mois si vous résidez en France depuis au moins 10 ans. Ce délai peut être prolongé une fois de 3 mois ([code civil, article 21-25-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419662)). Le décret prend effet le jour de sa signature : [notre article sur le décret de naturalisation](/articles/decret-de-naturalisation-trouver-et-apres) explique comment le trouver.",
    },
    {
      type: "p",
      texte: "Pour le **mariage**, le dossier part au ministère dans les 6 mois après la signature, s'il n'est pas enregistré tout de suite. Le ministère a ensuite ==1 an== pour refuser l'enregistrement, et ==2 ans== s'il engage une opposition (F2726). Vous êtes français à la date de la déclaration, une fois qu'elle est enregistrée.",
    },
    {
      type: "h2",
      texte: "Alors, quelle voie vous concerne ?",
    },
    {
      type: "p",
      texte: "Si vous êtes marié depuis 4 ans à une personne française, avec une vie commune continue, la déclaration est en général la voie prévue pour vous. Si vous n'êtes pas marié, ou depuis moins longtemps, c'est la naturalisation par décret, si vous remplissez ses conditions.",
    },
    {
      type: "encadre",
      titre: "Le bon réflexe",
      texte: "Vérifiez chaque condition sur la fiche officielle (F2213 ou F2726) avant de payer le timbre. Votre situation est particulière (une condamnation, une séparation, un mariage à l'étranger non transcrit, une longue absence) ? Demandez conseil à un avocat, à une association comme La Cimade, ou à une permanence d'accès au droit. Après un refus, [voici les recours possibles](/articles/naturalisation-francaise-refusee-2026-raisons-cachees-contester-recours).",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Quelle est la différence entre naturalisation et nationalité par mariage ?",
      reponse: "La naturalisation par décret est une décision de l'État, qui peut refuser même si les conditions sont remplies. La nationalité par mariage est une déclaration : elle est enregistrée si les conditions de la loi sont remplies, sauf opposition du gouvernement. La naturalisation exige l'examen civique ; la déclaration par mariage, non.",
    },
    {
      question: "Le PACS permet-il d'obtenir la nationalité française ?",
      reponse: "Non, pas par déclaration. Selon service-public, la déclaration de nationalité vise les personnes mariées à un Français ou une Française. Une personne pacsée ou en union libre peut demander la naturalisation par décret. Ses conditions sont, en principe : 5 ans de résidence, niveau B2, examen civique et entretien.",
    },
    {
      question: "Faut-il passer l'examen civique pour la nationalité par mariage ?",
      reponse: "Non. Selon service-public, l'examen civique concerne uniquement la naturalisation par décret. La déclaration par mariage demande le niveau B2 en français et un entretien en couple. Cet entretien vérifie votre vie commune et votre accord avec les valeurs essentielles de la République.",
    },
    {
      question: "Quel niveau de français pour la naturalisation par mariage ?",
      reponse: "Le niveau B2, à l'oral et à l'écrit, comme pour la naturalisation par décret, selon service-public. Vous le prouvez par un diplôme français comme le brevet, ou par un diplôme qui atteste au moins le B2. Une attestation TCF ou TEF de moins de 2 ans convient aussi. Seul un handicap ou un état de santé peut en dispenser.",
    },
  ],
  sources: [
    {
      titre: "Service-public : naturalisation française par décret (F2213, vérifiée le 16/07/2026), conditions, prix, dépôt, entretien, refus",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213",
      type: "officiel",
      luLe: "2026-11-30",
    },
    {
      titre: "Service-public : nationalité française par mariage (F2726, vérifiée le 01/05/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2726",
      type: "officiel",
      luLe: "2026-11-27",
    },
    {
      titre: "Service-public : niveau de langue française exigé pour acquérir la nationalité (F11926, vérifiée le 01/01/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11926",
      type: "officiel",
      luLe: "2026-11-27",
    },
    {
      titre: "Service-public : examen civique (F39426, vérifiée le 16/07/2026), procédures concernées",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
      type: "officiel",
      luLe: "2026-11-27",
    },
    {
      titre: "Légifrance : code civil, article 21-25-1 (délai de réponse à une demande de naturalisation)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419662",
      type: "juridique",
      luLe: "2026-11-24",
    },
  ],
};

export default article;
