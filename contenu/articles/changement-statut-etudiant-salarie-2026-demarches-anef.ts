import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse
 * (`/articles/changement-statut-etudiant-salarie-2026-demarches-anef`).
 * Réécrit en entier par le robot éditorial le 29/12/2026 (liste « à
 * revérifier » de `docs/seo/MOTS-CLES.md`), au format court et visuel.
 * Corrigé : l'APS présentée comme le filet après le diplôme (c'est la carte
 * « recherche d'emploi ou création d'entreprise », F17319) ; la démarche
 * « entièrement sur l'ANEF » (F15898 : préfecture, selon la procédure de son
 * site) ; le formulaire Cerfa rempli par l'employeur (demande en ligne) ; les
 * récépissés sans condition de travail. Retirés faute de source : délais par
 * ville, organigramme et lettre de motivation, « CDD de 12 mois de
 * préférence », motifs de refus « les plus fréquents ».
 * Sources lues le 29/12/2026 : F2229 et F17319 (vérifiées le 01/12/2026),
 * F15898 (08/12/2026), F2728 (01/12/2026), F16922 (21/12/2026), F36206
 * (16/12/2026), décret n° 2026-1287.
 * Requêtes relevées avant la coupe : « changement de statut étudiant à
 * salarié », « avec aps », « avec promesse d'embauche » : une réponse à chacune.
 */
const article: Article = {
  slug: "changement-statut-etudiant-salarie-2026-demarches-anef",
  titre: "Changement de statut d'étudiant à salarié : quelle carte demander, à quel salaire et à quel moment ?",
  titreSeo: "Changement de statut étudiant à salarié : étapes",
  resume: "Passer d'une carte étudiant à une carte salarié : le salaire de 2 846,02 €, l'autorisation de travail, le délai de 2 mois, le prix et la carte sans emploi.",
  chapo: "Pour passer d'étudiant à salarié, il vous faut un contrat ou une promesse d'embauche, et une ==autorisation de travail== demandée par l'employeur. Faites votre demande dans les ==2 mois avant la fin== de votre carte étudiant. Pas encore d'emploi ? Avec un master ou une licence professionnelle, une autre carte vous laisse un an pour chercher.",
  publieLe: "2026-03-31",
  modifieLe: "2026-12-29",
  minutes: 5,
  theme: "Le changement de statut d'étudiant à salarié : cartes possibles selon le diplôme et le salaire, étapes, prix et délais",
  motsCles: [
    "changement de statut étudiant à salarié",
    "changement de statut étudiant salarié",
    "changement de statut avec promesse d'embauche",
    "changement de statut aps à salarié",
    "titre de séjour étudiant vers salarié",
    "carte recherche d'emploi création d'entreprise",
    "salaire minimum changement de statut",
    "autorisation de travail étudiant étranger",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/changement-statut-etudiant-rennes.webp",
    alt: "Un bâtiment vitré de l'université Rennes 2, derrière un arbre en fleurs",
    largeur: 1200,
    hauteur: 967,
    credit: "XIIIfromTOKYO, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Universit%C3%A9_Rennes2_-_B%C3%A2timent_B%27.JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quelle carte demander après vos études ?",
      id: "conditions-changement-statut",
    },
    {
      type: "p",
      texte: "Un titre de séjour est la carte qui vous permet de vivre en France. Changer de statut, c'est demander une carte pour une autre raison : le travail, et non plus les études. Le choix dépend de votre diplôme et de votre salaire ([F2229](https://www.service-public.gouv.fr/particuliers/vosdroits/F2229)).",
    },
    {
      type: "comparaison",
      titre: "Trois cartes, trois situations",
      colonnes: [
        {
          titre: "Salarié ou travailleur temporaire",
          ton: "bleu",
          items: ["Un contrat ou une promesse d'embauche", "CDI : « salarié » ; CDD : « travailleur temporaire »", "Autorisation de travail obligatoire"],
        },
        {
          titre: "Talent, salarié qualifié",
          ton: "vert",
          items: ["Master ou équivalent obtenu en France", "Contrat de plus de 3 mois", "39 582 € brut par an au moins", "Pas d'autorisation de travail"],
        },
        {
          titre: "Recherche d'emploi",
          ton: "ambre",
          items: ["Pas encore d'emploi", "Master ou licence professionnelle de moins de 12 mois", "1 an, sans renouvellement"],
        },
      ],
      legende: "Sources : service-public F2229, F15898, F16922 et F17319, lus le 29/12/2026.",
    },
    {
      type: "h2",
      texte: "Quel salaire faut-il ?",
    },
    {
      type: "p",
      texte: "Pour une carte « salarié », la préfecture (le service de l'État qui délivre les titres) peut vérifier si d'autres candidats sont disponibles pour le poste. On dit que la « situation de l'emploi » vous est opposée. Vous y échappez dans deux cas ([F2229](https://www.service-public.gouv.fr/particuliers/vosdroits/F2229)) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "le métier est sur la liste des [métiers en tension](/articles/regularisation-metiers-en-tension), ceux qui manquent de candidats ;",
        "vous avez un master ou une licence professionnelle, et l'emploi est lié à vos études et payé au moins ==2 846,02 € brut par mois==.",
      ],
    },
    {
      type: "p",
      texte: "Certains pays ont signé un accord avec la France, avec leur propre liste de métiers : Bénin, Sénégal ou Tunisie, par exemple. Les Algériens suivent d'autres règles.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Une promesse d'embauche suffit pour lancer la démarche.",
          vrai: true,
          explication: "F2229 accepte un contrat signé ou une promesse d'embauche. Mais l'employeur doit aussi avoir obtenu l'autorisation de travail.",
        },
        {
          texte: "Après un master, on demande toujours une autorisation provisoire de séjour (APS).",
          vrai: false,
          explication: "C'est en général la carte « recherche d'emploi ou création d'entreprise ». L'APS reste possible pour certains pays liés par un accord (F17319).",
        },
        {
          texte: "Avec un bac+2, le changement de statut est impossible.",
          vrai: false,
          explication: "Il est possible avec un contrat et une autorisation de travail, mais la situation de l'emploi est opposée, sauf métier en tension.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment faire la demande, étape par étape ?",
      id: "procedure-anef-pas-a-pas",
    },
    {
      type: "etapes",
      titre: "De la carte étudiant à la carte salarié",
      etapes: [
        { titre: "L'employeur demande l'autorisation", texte: "Il le fait en ligne. Sans réponse en 2 mois, c'est un refus." },
        { titre: "Vous déposez votre dossier", texte: "À la préfecture, selon la méthode de son site. Carte talent : sur l'ANEF.", quand: "2 mois avant la fin" },
        { titre: "La préfecture répond", texte: "90 jours après un dossier complet, 120 s'il est complexe. Sinon, c'est un refus.", quand: "90 jours" },
        { titre: "Vous payez le timbre", texte: "250 € avec un titre encore valable, à la remise de la carte." },
      ],
    },
    {
      type: "p",
      texte: "L'ANEF est le site officiel des demandes de titre de séjour. Pour la carte talent, le dépôt s'y fait entre 4 et 2 mois avant la fin de votre titre ([F16922](https://www.service-public.gouv.fr/particuliers/vosdroits/F16922)).",
    },
    {
      type: "encadre",
      titre: "Pendant l'attente",
      texte: "Lisez la mention écrite sur votre récépissé ou votre attestation : elle dit si vous pouvez travailler. Vous touchez des prestations familiales ? À partir du 30 décembre 2026, ce papier [garde vos droits à la CAF](/articles/caf-titre-de-sejour-documents-acceptes) quand vous changez de motif.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Et si vous n'avez pas encore d'emploi ?",
      id: "aps-autorisation-provisoire-sejour",
    },
    {
      type: "p",
      texte: "La carte « recherche d'emploi ou création d'entreprise » dure ==1 an==. Demandez-la dans les 2 mois avant la fin de votre carte étudiant. Elle coûte 100 € si votre titre est encore valable. Vous pouvez travailler tout de suite, si l'emploi est lié à vos études et payé plus de 2 846,02 € brut par mois ([F17319](https://www.service-public.gouv.fr/particuliers/vosdroits/F17319)).",
    },
    {
      type: "appli",
      titre: "Votre carte de 4 ans demandera l'examen civique",
      points: [
        "Vérifiez en une minute s'il vous concerne déjà, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et après la première carte ?",
    },
    {
      type: "p",
      texte: "La carte « salarié » dure 1 an. Si vous gardez votre emploi, la suivante peut durer 4 ans : il faut alors le niveau de français A2 et [l'examen civique](/articles/examen-civique-obligatoire-carte-sejour-pluriannuelle-2026) ([F15898](https://www.service-public.gouv.fr/particuliers/vosdroits/F15898)). La [carte talent](/articles/passeport-talent-salarie-qualifie-2026-salaire-conditions-procedure) le demande dès la première carte pluriannuelle.",
    },
    {
      type: "p",
      texte: "En cas de refus, vous avez en général un [délai de recours](/articles/refus-titre-sejour-oqtf-recours-2026-guide-etrangers-france) court. Parlez-en vite à un avocat ou à une association comme La Cimade.",
    },
  ],
  faq: [
    {
      question: "Peut-on changer de statut avec une promesse d'embauche ?",
      reponse: "Oui. Service-public accepte un contrat de travail signé ou une promesse d'embauche. L'employeur doit aussi avoir obtenu une autorisation de travail pour le poste. Avec un CDI, vous demandez la carte « salarié ». Avec un CDD, c'est la carte « travailleur temporaire ».",
    },
    {
      question: "Comment passer de l'APS ou de la carte recherche d'emploi à salarié ?",
      reponse: "Déposez votre demande avant la fin de votre titre. Avec un emploi lié à votre formation et payé au moins 2 846,02 € brut par mois, la situation de l'emploi ne vous est pas opposée. À partir de 39 582 € brut par an, vous pouvez viser la carte talent.",
    },
    {
      question: "Combien coûte le changement de statut étudiant vers salarié ?",
      reponse: "La carte « salarié » coûte 250 € si votre titre de séjour est encore valable : 200 € de taxe et 50 € de droit de timbre. Vous payez par timbre fiscal, à la remise de la carte. La carte recherche d'emploi coûte 100 € dans la même situation.",
    },
  ],
  sources: [
    { titre: "Service-public : étudiant étranger, comment travailler en France après ses études ? (F2229, vérifiée le 01/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2229", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : carte de séjour salarié ou travailleur temporaire (F15898, vérifiée le 08/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15898", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : carte de séjour recherche d'emploi ou création d'entreprise (F17319, vérifiée le 01/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17319", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : autorisation de travail d'un salarié étranger (F2728, vérifiée le 01/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2728", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : carte talent, carte de séjour pluriannuelle (F16922, vérifiée le 21/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16922", type: "officiel", luLe: "2026-12-29" },
    { titre: "Service-public : attestations de demande de titre de séjour (F36206, vérifiée le 16/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36206", type: "officiel", luLe: "2026-12-29" },
    { titre: "Journal officiel du 29/12/2026 : décret n° 2026-1287 du 26 décembre 2026 (prestations familiales et changement de motif)", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055364790", type: "officiel", luLe: "2026-12-29" },
  ],
  aLireAussi: [
    { slug: "titre-de-sejour-salarie", ancre: "Titre de séjour salarié : pièces, prix et carte de 4 ans" },
    { slug: "passeport-talent-2026-conditions-metiers-demarches", ancre: "Passeport talent : le salaire minimum de chaque carte" },
    { slug: "titre-sejour-etudiant-france-guide-2025", ancre: "Titre de séjour étudiant : le guide" },
  ],
};

export default article;
