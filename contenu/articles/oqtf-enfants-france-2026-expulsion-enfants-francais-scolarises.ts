import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse, puis réécrit en entier par le
 * robot éditorial le 10/12/2026 (`docs/seo/ROBOT.md`), au format court et
 * visuel. La version migrée écrivait « 30 jours dans la plupart des cas,
 * parfois 15 jours » pour le recours, présentait le parent d'un enfant
 * français comme protégé contre l'OQTF, citait des « décisions types » et un
 * taux d'annulation « supérieur à 60 % » sans source. Tout est repris sur les
 * textes officiels : Légifrance, CESEDA L. 611-3 (modifié par la loi
 * n° 2024-42 du 26/01/2024, en vigueur depuis le 28/01/2024), L. 613-1,
 * L. 423-7, L. 423-23 et L. 911-1 (décret n° 2026-455), lus le 10/12/2026 ;
 * service-public F18362, lue le 09/12/2026 (le site était en maintenance le
 * 10/12).
 */
const article: Article = {
  slug: "oqtf-enfants-france-2026-expulsion-enfants-francais-scolarises",
  titre: "OQTF et enfants en France : vos enfants vous protègent-ils d'un éloignement ?",
  titreSeo: "OQTF et enfant français : ce que dit la loi",
  resume: "Un enfant en France n'empêche pas une OQTF : seuls les mineurs en sont protégés. Mais le préfet doit tenir compte de vos liens, et le juge peut l'annuler.",
  chapo: "Avoir un enfant français ou scolarisé en France ==n'empêche pas, à lui seul, une OQTF== (l'obligation de quitter la France). Depuis janvier 2024, la loi protège seulement les mineurs. Mais le préfet doit tenir compte de vos liens familiaux avant de décider, et vous pouvez la contester devant le juge, dans des délais courts.",
  publieLe: "2026-04-12",
  modifieLe: "2026-12-10",
  minutes: 4,
  theme: "L'OQTF et les parents d'enfants en France : qui est protégé (L. 611-3), ce que le préfet doit examiner (L. 613-1), les délais de recours, et la carte de séjour du parent d'un enfant français (L. 423-7)",
  motsCles: [
    "OQTF enfant français",
    "OQTF parent enfant français",
    "OQTF enfant scolarisé",
    "OQTF avec enfants",
    "parent d'enfant français titre de séjour",
    "mineur OQTF",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/oqtf-enfants-ecole.webp",
    alt: "Façade d'une école publique de village en France, avec ses volets rouges et le drapeau tricolore au-dessus de l'entrée",
    largeur: 1200,
    hauteur: 565,
    credit: "Didier Descouens, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Escatalens_-_Ecole_Publique_%27Antoine_de_Saint-Exup%C3%A9ry%27.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Avoir un enfant en France empêche-t-il une OQTF ?",
    },
    {
      type: "p",
      texte: "Non, pas à lui seul. L'OQTF, c'est l'obligation de quitter le territoire français, une décision du préfet, le représentant de l'État dans le département. Le CESEDA, le code du séjour des étrangers, dit qui ne peut pas en recevoir. Depuis le 28 janvier 2024, c'est seulement « l'étranger mineur de dix-huit ans » ([CESEDA, L. 611-3](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049050381)).",
    },
    {
      type: "comparaison",
      titre: "Qui peut recevoir une OQTF ?",
      colonnes: [
        { titre: "Jamais", ton: "vert", items: ["Un enfant de **moins de 18 ans** (L. 611-3)."] },
        { titre: "Oui, mais le préfet doit regarder vos liens", ton: "ambre", items: ["Le parent d'un enfant **français**.", "Le parent d'un enfant **scolarisé** en France.", "Le conjoint d'une personne française."] },
      ],
      legende: "Source : CESEDA, L. 611-3 et L. 613-1 (Légifrance), lus le 10/12/2026.",
    },
    {
      type: "h2",
      texte: "Que doit vérifier le préfet avant une OQTF ?",
    },
    {
      type: "p",
      texte: "Avant de décider, le préfet vérifie votre droit au séjour. Il doit tenir compte de votre durée de présence en France, de « la nature et de l'ancienneté » de vos liens avec la France, et des raisons humanitaires ([CESEDA, L. 613-1](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772744/)). Vos enfants font partie de ces liens. Trois idées reçues à corriger :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec un enfant français, vous ne pouvez pas recevoir d'OQTF.",
          vrai: false,
          explication: "L. 611-3 ne protège que les mineurs. Vos liens comptent, mais le préfet et le juge les apprécient au cas par cas.",
        },
        {
          texte: "Vos enfants mineurs peuvent recevoir leur propre OQTF.",
          vrai: false,
          explication: "L. 611-3 : un étranger de moins de 18 ans ne peut pas faire l'objet d'une OQTF.",
        },
        {
          texte: "Pendant votre recours devant le juge, vous pouvez être renvoyé.",
          vrai: false,
          explication: "F18362 : le recours est suspensif. Vous ne pouvez pas être éloigné avant le jugement.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire si vous recevez une OQTF ?",
    },
    {
      type: "p",
      texte: "Le tribunal administratif, le juge qui contrôle les décisions de l'État, peut annuler l'OQTF. Le délai est court : 1 mois en général, 7 jours si vous êtes assigné à résidence, 48 heures en rétention ([service-public, F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362)). Le détail est dans [notre page sur le délai de recours contre une OQTF](/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique).",
    },
    {
      type: "etapes",
      titre: "Les bons gestes, dans l'ordre",
      etapes: [
        { titre: "Notez la date", texte: "La date où l'OQTF vous est remise fait partir le délai.", quand: "le jour même" },
        { titre: "Trouvez de l'aide", texte: "Un avocat, une association comme La Cimade, ou une permanence d'accès au droit." },
        { titre: "Demandez l'aide juridictionnelle", texte: "La prise en charge de l'avocat par l'État, si vos revenus sont faibles (L. 911-1).", quand: "au plus tard avec le recours" },
        { titre: "Réunissez les preuves", texte: "Actes de naissance, certificats de scolarité, preuves que vous participez à l'entretien et à l'éducation des enfants." },
        { titre: "Déposez le recours", texte: "Au tribunal indiqué sur la décision.", quand: "1 mois, 7 jours ou 48 heures" },
      ],
    },
    {
      type: "appli",
      titre: "Si vous restez en France, votre prochaine carte pourra demander l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, à votre rythme.",
      ],
      bouton: "Vérifier gratuitement",
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Quelle carte de séjour pour le parent d'un enfant français ?",
    },
    {
      type: "p",
      texte: "Le titre de séjour est la carte qui autorise à vivre en France. Le parent d'un enfant français mineur qui vit en France peut obtenir une carte « vie privée et familiale » d'un an. Il doit contribuer vraiment à l'entretien et à l'éducation de l'enfant, depuis sa naissance ou depuis au moins deux ans ([CESEDA, L. 423-7](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771692/)).",
    },
    {
      type: "p",
      texte: "Sans enfant français, vos liens personnels et familiaux peuvent aussi ouvrir cette carte (L. 423-23). Voyez [la carte vie privée et familiale](/articles/carte-sejour-vie-privee-et-familiale) et [le document de circulation pour mineur (DCEM)](/articles/dcem-document-circulation-mineur). Chaque situation est différente : faites relire votre dossier par un avocat ou une association.",
    },
  ],
  faq: [
    {
      question: "Peut-on recevoir une OQTF quand on a un enfant français ?",
      reponse: "Oui. Depuis le 28 janvier 2024, l'article L. 611-3 du CESEDA ne protège que les mineurs. Mais le préfet doit tenir compte de vos liens avec la France avant de décider, et le tribunal administratif peut annuler l'OQTF si vous la contestez à temps.",
    },
    {
      question: "Un enfant mineur peut-il recevoir une OQTF ?",
      reponse: "Non. L'article L. 611-3 du CESEDA dit qu'un étranger de moins de 18 ans ne peut pas faire l'objet d'une obligation de quitter le territoire français. Ses parents, eux, peuvent en recevoir une : leurs liens familiaux sont examinés au cas par cas.",
    },
    {
      question: "Quel titre de séjour pour un parent d'enfant français ?",
      reponse: "Une carte « vie privée et familiale » d'un an (CESEDA, L. 423-7). Il faut que l'enfant soit français, mineur et vive en France. Le parent doit contribuer à son entretien et à son éducation depuis sa naissance ou depuis au moins deux ans.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : CESEDA, article L. 611-3 (modifié par la loi n° 2024-42 du 26 janvier 2024, en vigueur depuis le 28 janvier 2024)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049050381",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Légifrance : CESEDA, titre Ier du livre VI, obligation de quitter le territoire français (article L. 613-1)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772744/",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Légifrance : CESEDA, titres de séjour pour motif familial (articles L. 423-7 et L. 423-23)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042771692/",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Légifrance : CESEDA, article L. 911-1 (aide juridictionnelle, en vigueur depuis le 8 juin 2026)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049997",
      type: "juridique",
      luLe: "2026-12-10",
    },
    {
      titre: "Service-public : « Obligation de quitter le territoire français (OQTF) » (F18362)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18362",
      type: "officiel",
      luLe: "2026-12-09",
    },
  ],
};

export default article;
