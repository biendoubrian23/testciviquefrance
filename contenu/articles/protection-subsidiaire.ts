import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 30/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Famille guides pratiques permanents (1 sur les dix
 * dernières). Requête visée : « protection subsidiaire » (1 k à 10 k
 * recherches par mois, Planificateur, France, 27/12/2026).
 * L'angle : l'examen civique ne concerne ni la carte de 4 ans, ni la carte de
 * résident de 10 ans de L. 424-13 (L. 413-7 ne la cite pas, et F39530 non
 * plus), mais bien la carte « résident de longue durée-UE » (L. 424-14) et la
 * naturalisation.
 * Sources lues le 30/12/2026 : CESEDA, versions en vigueur (Légifrance) :
 * L. 413-7, L. 424-9 à L. 424-17, L. 512-1, L. 512-3, R. 424-7 à R. 424-12 ;
 * service-public F34692 (vérifiée le 01/07/2026), F299 (11/06/2026), F15401
 * (01/07/2026), F39530 (18/12/2026), F17048 (26/06/2026), F2213 (16/07/2026).
 */
const article: Article = {
  slug: "protection-subsidiaire",
  titre: "Protection subsidiaire : votre carte de 4 ans, vos droits, et le moment où l'examen civique devient obligatoire",
  titreSeo: "Protection subsidiaire : carte de 4 ans et droits",
  resume: "Protection subsidiaire : qui l'obtient, la différence avec le statut de réfugié, la carte de 4 ans, le travail, les voyages et l'examen civique.",
  chapo: "La protection subsidiaire protège une personne en danger grave dans son pays, mais qui n'a pas le statut de réfugié. Elle donne une ==carte de séjour de 4 ans au plus==, gratuite, qui permet de travailler. Après 4 ans, vous pouvez demander une carte de 10 ans, ==sans examen civique==.",
  publieLe: "2026-12-30",
  modifieLe: "2026-12-30",
  minutes: 5,
  theme: "La protection subsidiaire : définition, différence avec le statut de réfugié, carte de séjour pluriannuelle de 4 ans, travail, voyage, carte de résident et examen civique",
  motsCles: [
    "protection subsidiaire",
    "protection subsidiaire définition",
    "carte de séjour protection subsidiaire",
    "bénéficiaire de la protection subsidiaire",
    "différence réfugié protection subsidiaire",
    "protection subsidiaire carte de résident",
    "protection subsidiaire naturalisation",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/demande-asile-ofpra.webp",
    alt: "Panneau bleu dans une gare indiquant la sortie vers l'OFPRA, l'Office français de protection des réfugiés et apatrides",
    largeur: 1200,
    hauteur: 874,
    credit: "Chabe01, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Panneaux_Secr%C3%A9tariat_%C3%89tat_Anciens_Combattnts_%26_OFPRA_Gare_Val_Fontenay_RER_IdF_Ligne_A_-_Fontenay-sous-Bois_(FR94)_-_2026-02-04_-_1.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la protection subsidiaire ?",
    },
    {
      type: "p",
      texte: "C'est l'une des deux formes de l'asile. L'Ofpra, l'office qui juge les demandes d'asile, regarde d'abord si vous êtes réfugié. Si ce n'est pas le cas, il regarde si vous risquez dans votre pays une atteinte grave : la peine de mort, la torture, ou la violence d'une guerre ([article L. 512-1 du CESEDA](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042776171/), le code des étrangers).",
    },
    {
      type: "comparaison",
      titre: "Réfugié ou protection subsidiaire ?",
      colonnes: [
        {
          titre: "Statut de réfugié",
          ton: "bleu",
          items: [
            "Persécution pour la race, la religion, la nationalité, le groupe social ou les opinions.",
            "Carte de résident (valable **10 ans**).",
            "Naturalisation : pas de durée minimale de résidence.",
          ],
        },
        {
          titre: "Protection subsidiaire",
          ton: "vert",
          items: [
            "Risque de mort, de torture ou de violence liée à un conflit armé.",
            "Carte pluriannuelle de **4 ans** au plus.",
            "Naturalisation : **5 ans** de résidence, sauf exceptions.",
          ],
        },
      ],
      legende: "Sources : service-public F299, F15401, F34692 et F2213, lues le 30/12/2026.",
    },
    {
      type: "h2",
      texte: "Quels droits donne la carte de 4 ans ?",
    },
    {
      type: "p",
      texte: "La carte porte la mention « bénéficiaire de la protection subsidiaire ». La préfecture, le service de l'État dans votre département, doit la délivrer dans les ==3 mois== après la décision ([article R. 424-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042807142/)). Voici ce qu'elle permet, selon [service-public](https://www.service-public.gouv.fr/particuliers/vosdroits/F34692) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**Travailler**, comme salarié ou à votre compte. Votre employeur n'a aucune autorisation à demander.",
        "**Ne rien payer** : la carte est gratuite pour vous. Votre famille paie un timbre de 50 €.",
        "**Faire venir votre famille proche**, par la réunification familiale. Elle reçoit une carte identique.",
        "**Voyager** avec un titre d'identité et de voyage, [demandé en ligne](/articles/titre-voyage-refugie).",
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Vous devez attendre d'avoir la carte en main pour travailler.",
          vrai: false,
          explication: "Le droit de travailler commence dès le dépôt de la demande de carte (article L. 424-10).",
        },
        {
          texte: "Vous pouvez retourner dans votre pays pour des vacances.",
          vrai: false,
          explication: "En général, le titre de voyage interdit ce pays (F34692). Un retour volontaire peut faire perdre la protection et la carte (L. 424-15).",
        },
        {
          texte: "La protection subsidiaire est accordée pour toujours.",
          vrai: false,
          explication: "L'Ofpra peut y mettre fin si le danger a disparu de façon durable, ou en cas de fraude (L. 512-3).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Faut-il passer l'examen civique ?",
    },
    {
      type: "p",
      texte: "Pas pour vos premières cartes. L'examen civique, c'est un test de 40 questions sur la France. La loi donne la liste des cartes de résident qui le demandent ([article L. 413-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042776872/)). ==La carte de 10 ans obtenue après 4 ans de protection n'y est pas.== Mais deux projets l'exigent :",
    },
    {
      type: "tableau",
      entetes: ["Ce que vous demandez", "Quand", "Examen civique"],
      lignes: [
        ["Carte pluriannuelle « protection subsidiaire »", "Dès la décision", "Non"],
        ["Carte de résident de 10 ans", "Après 4 ans de résidence régulière", "Non"],
        ["Carte « résident de longue durée-UE »", "Après 5 ans de résidence régulière", "**Oui**"],
        ["Naturalisation (devenir français par décret)", "Après 5 ans de résidence, sauf exceptions", "**Oui**"],
      ],
      legende: "Sources : CESEDA, articles L. 413-7, L. 424-9, L. 424-13 et L. 424-14 ; service-public F39530 et F2213, lus le 30/12/2026.",
    },
    {
      type: "p",
      texte: "Pour la carte « longue durée-UE », le temps passé entre la demande d'asile et la première carte compte dans les 5 ans (article L. 424-14). Beaucoup de personnes l'ignorent.",
    },
    {
      type: "h2",
      texte: "Que faire après la décision de l'Ofpra ?",
    },
    {
      type: "p",
      texte: "La décision peut aussi venir de la CNDA, la cour qui juge les recours contre l'Ofpra. Les démarches sont les mêmes :",
    },
    {
      type: "etapes",
      titre: "De la décision à la carte de 10 ans",
      etapes: [
        { titre: "Demandez la carte en ligne", texte: "Sur l'ANEF (le site officiel des demandes de titre). Joignez la décision, un justificatif de domicile et une e-photo." },
        { titre: "Signez le contrat d'intégration", texte: "Ce contrat (le CIR) ouvre des cours de français et une formation civique.", quand: "à l'Ofii (office de l'immigration)" },
        { titre: "Demandez vos aides", texte: "À la CAF, qui verse les prestations familiales : la demande d'une personne protégée est [acceptée](/articles/caf-titre-de-sejour-documents-acceptes)." },
        { titre: "Demandez la carte de résident", texte: "Dans les 2 mois avant la fin de votre carte, ou dès vos 4 ans de résidence régulière.", quand: "après 4 ans" },
      ],
    },
    {
      type: "appli",
      titre: "Nationalité ou carte européenne : préparez l'examen civique à votre rythme",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et si l'Ofpra refuse le statut de réfugié ?",
    },
    {
      type: "p",
      texte: "Vous pouvez avoir la protection subsidiaire et penser que vous êtes réfugié. Un recours devant la CNDA existe, avec un délai court : voyez [les étapes de la demande d'asile](/articles/demande-asile-france-2026-ofpra-cnda-procedure-delais). Parlez-en vite à un avocat ou à une association comme La Cimade. Outre-mer, certaines règles diffèrent : demandez à votre préfecture.",
    },
    {
      type: "p",
      texte: "Vous visez la nationalité ? Lisez [l'examen civique pour la naturalisation](/articles/examen-civique-naturalisation).",
    },
  ],
  faq: [
    {
      question: "Quelle est la différence entre réfugié et protection subsidiaire ?",
      reponse: "Le réfugié est persécuté pour un motif précis, comme la religion ou les opinions politiques. La protection subsidiaire vise un autre danger grave : peine de mort, torture ou conflit armé. Le premier reçoit une carte de 10 ans, la seconde une carte de 4 ans au plus.",
    },
    {
      question: "Quelle est la durée de la protection subsidiaire ?",
      reponse: "La carte de séjour vaut 4 ans au maximum. La protection, elle, dure tant que le danger existe. Après 4 ans de résidence régulière, vous pouvez demander une carte de résident de 10 ans (article L. 424-13 du CESEDA et service-public F34692).",
    },
    {
      question: "Peut-on demander la nationalité française avec la protection subsidiaire ?",
      reponse: "Oui, en général après 5 ans de résidence en France. La dispense de durée vise les réfugiés, pas la protection subsidiaire (service-public F2213). Il faut aussi réussir l'examen civique, connaître le français et avoir des revenus stables. La décision reste celle de l'administration.",
    },
  ],
  sources: [
    { titre: "Service-public : protection subsidiaire, statut, titre de séjour et titre de voyage (F34692, vérifiée le 01/07/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34692", type: "officiel", luLe: "2026-12-30" },
    { titre: "Service-public : statut de réfugié, protection subsidiaire ou temporaire, quelles différences ? (F299, vérifiée le 11/06/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F299", type: "officiel", luLe: "2026-12-30" },
    { titre: "Service-public : réfugié, titre de séjour et document de voyage (F15401, vérifiée le 01/07/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15401", type: "officiel", luLe: "2026-12-30" },
    { titre: "Légifrance : CESEDA, articles L. 424-9 à L. 424-17 (cartes de la protection subsidiaire)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042776564/", type: "officiel", luLe: "2026-12-30" },
    { titre: "Légifrance : CESEDA, articles L. 512-1 à L. 512-4 (qui obtient la protection, et quand elle prend fin)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042776171/", type: "officiel", luLe: "2026-12-30" },
    { titre: "Légifrance : CESEDA, articles R. 424-7 à R. 424-12 (délai de délivrance de la carte)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042807142/", type: "officiel", luLe: "2026-12-30" },
    { titre: "Légifrance : CESEDA, article L. 413-7 (cartes de résident soumises à l'examen civique, en vigueur depuis le 01/01/2026)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042776872/", type: "officiel", luLe: "2026-12-30" },
    { titre: "Service-public : carte pluriannuelle et carte de résident, comment passer l'examen civique ? (F39530, vérifiée le 18/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530", type: "officiel", luLe: "2026-12-30" },
    { titre: "Service-public : qu'est-ce que le contrat d'intégration républicaine ? (F17048, vérifiée le 26/06/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17048", type: "officiel", luLe: "2026-12-30" },
    { titre: "Service-public : naturalisation française par décret (F2213, vérifiée le 16/07/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213", type: "officiel", luLe: "2026-12-30" },
  ],
};

export default article;
