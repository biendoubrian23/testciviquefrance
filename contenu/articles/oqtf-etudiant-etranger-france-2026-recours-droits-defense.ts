import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse, puis réécrit en entier par le
 * robot éditorial le 12/12/2026 (`docs/seo/ROBOT.md`), au format court et
 * visuel : dernière page de la liste « à revérifier ». La version migrée
 * écrivait « 48 heures pour un référé liberté » et « 30 jours maximum » pour
 * le recours, des taux de succès par motif (35 à 45 %, 60 à 70 %…), un seuil
 * de ressources de 615 €, un plafond d'aide juridictionnelle et des montants
 * d'aide au retour, tous sans source : retirés ou corrigés.
 * Sources lues le 12/12/2026 : CESEDA L. 611-1, L. 911-1 et R. 911-1 (un mois,
 * en vigueur depuis le 08/06/2026, décret n° 2026-455) ; service-public F18362
 * (vérifiée le 13/11/2024, en cours de mise à jour), F2231 (vérifiée le
 * 01/12/2026) et F18074 (vérifiée le 30/11/2026). ⚠️ F2231 écrit encore
 * « 48 heures, 15 jours ou 30 jours » pour le recours : c'est R. 911-1 et
 * F18362 qui sont suivis ici.
 */
const article: Article = {
  slug: "oqtf-etudiant-etranger-france-2026-recours-droits-defense",
  titre: "Étudiant étranger et OQTF : quel délai pour contester, et que regarde la préfecture ?",
  titreSeo: "OQTF étudiant étranger : délai et recours",
  resume: "Étudiant étranger avec une OQTF : 1 mois en général pour saisir le tribunal. Ce que la préfecture vérifie dans vos études, et les étapes du recours.",
  chapo: "Une OQTF (l'obligation de quitter la France) peut suivre le refus de renouveler une carte « étudiant ». Vous avez en général ==1 mois== pour la contester devant le tribunal administratif, le juge des décisions de l'État. Pendant ce recours, vous ne pouvez pas être éloigné.",
  publieLe: "2026-05-09",
  modifieLe: "2026-12-12",
  minutes: 4,
  theme: "L'obligation de quitter le territoire français (OQTF) reçue par un étudiant étranger : le refus de renouvellement, le caractère réel et sérieux des études, les délais de recours, l'aide juridictionnelle",
  motsCles: [
    "OQTF étudiant",
    "OQTF étudiant étranger",
    "OQTF refus renouvellement étudiant",
    "recours OQTF étudiant",
    "caractère réel et sérieux des études",
    "refus titre de séjour étudiant",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/oqtf-etudiant-universite-strasbourg.webp",
    alt: "Haut de la façade du palais universitaire de Strasbourg, avec l'inscription « Université de Strasbourg » et un groupe de statues",
    largeur: 1024,
    hauteur: 700,
    credit: "Zéphyrios, via Flickr",
    licence: "CC0",
    source: "https://www.flickr.com/photos/147161025@N05/31509527784",
  },
  blocs: [
    {
      type: "encadre",
      titre: "Article corrigé le 12 décembre 2026",
      texte: "La version précédente donnait des délais de recours faux et des « taux de succès » sans source. Tout a été repris sur les textes officiels.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Pourquoi un étudiant reçoit-il une OQTF ?",
      id: "qu-est-ce-qu-oqtf-etudiant",
    },
    {
      type: "p",
      texte: "L'OQTF est une décision du préfet, le représentant de l'État dans le département. Il peut la prendre s'il refuse votre titre de séjour, ou si vous restez en France sans demander son renouvellement ([CESEDA, le code du séjour des étrangers, L. 611-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578)). Le titre de séjour est la carte qui vous autorise à vivre en France.",
    },
    {
      type: "p",
      texte: "Pour renouveler une carte « étudiant », la préfecture vérifie que vos études sont « réelles et sérieuses ». Elle regarde tout votre parcours depuis votre arrivée ([service-public, F2231](https://www.service-public.gouv.fr/particuliers/vosdroits/F2231)) :",
    },
    {
      type: "comparaison",
      titre: "Ce que la préfecture regarde",
      colonnes: [
        { titre: "Vos études", ton: "bleu", items: ["Votre présence en cours (l'assiduité).", "Vos résultats aux examens.", "Vos diplômes obtenus.", "Vos explications si vous changez de cursus."] },
        { titre: "Votre situation", ton: "violet", items: ["Votre inscription dans un établissement.", "Vos ressources : au moins **891,8 € par mois**."] },
      ],
      legende: "Source : service-public F2231, vérifiée le 01/12/2026, lue le 12/12/2026.",
    },
    {
      type: "h2",
      texte: "Quel délai avez-vous pour contester ?",
      id: "delais-critiques",
    },
    {
      type: "p",
      texte: "Le délai part de la notification, le jour où la décision vous est remise. Il est d'un mois dans le cas général ([CESEDA, R. 911-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054213317)). Il devient très court si vous êtes assigné à résidence (obligé de rester dans un lieu) ou en rétention (enfermé avant un départ).",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1 mois", libelle: "pour saisir le tribunal, dans le cas général" },
        { valeur: "7 jours", libelle: "si vous êtes assigné à résidence" },
        { valeur: "48 heures", libelle: "si vous êtes en rétention" },
      ],
      source: "[service-public F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362) et [CESEDA, R. 911-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054213317), lus le 12/12/2026",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Un seul redoublement suffit à prouver que vos études ne sont pas sérieuses.",
          vrai: false,
          explication: "F2231 : un redoublement par cycle d'études ne remet pas en cause, par lui-même, le sérieux des études.",
        },
        {
          texte: "Écrire au préfet vous donne plus de temps pour aller au tribunal.",
          vrai: false,
          explication: "R. 911-1 : un recours administratif ne prolonge pas le délai du tribunal.",
        },
        {
          texte: "Vous pouvez être éloigné pendant que le tribunal administratif examine votre recours.",
          vrai: false,
          explication: "F18362 : à ce stade, le recours est suspensif.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire dès que vous recevez l'OQTF ?",
      id: "procedure-tribunal",
    },
    {
      type: "p",
      texte: "Lisez la décision en entier : elle donne ses raisons, le délai et le tribunal. Si elle parle de vos études, rassemblez ce qui les explique. Vous pouvez contester en même temps le refus de titre et l'OQTF (F18362).",
    },
    {
      type: "etapes",
      titre: "Le recours, pas à pas",
      etapes: [
        { titre: "Notez la date", texte: "Le délai part du jour de la notification.", quand: "le jour même" },
        { titre: "Trouvez de l'aide", texte: "Un avocat, une association comme La Cimade, ou une permanence d'accès au droit.", quand: "dans les premiers jours" },
        { titre: "Réunissez vos preuves", texte: "Inscription, relevés de notes, attestations d'assiduité, ressources, certificat médical si besoin." },
        { titre: "Déposez le recours", texte: "Au tribunal administratif, avec la demande d'aide juridictionnelle au plus tard ce jour-là.", quand: "1 mois, 7 jours ou 48 heures" },
      ],
    },
    {
      type: "p",
      texte: "L'aide juridictionnelle, c'est l'avocat payé par l'État, en tout ou partie, si vos revenus sont faibles. Vous pouvez la demander même si votre titre n'est plus valide, si vous vivez habituellement en France ([F18074](https://www.service-public.gouv.fr/particuliers/vosdroits/F18074)).",
    },
    {
      type: "appli",
      titre: "Après vos études, une autre carte peut demander l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Comment éviter d'en arriver là ?",
    },
    {
      type: "p",
      texte: "Demandez votre renouvellement à temps, et expliquez par écrit un échec ou un changement de cursus. Cet article donne la règle générale, pas un avis sur votre dossier. Pour aller plus loin :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "[Renouveler sa carte « étudiant » sur l'ANEF](/articles/anef-etudiant-etranger-2026) (le site officiel des démarches de séjour)",
        "[Passer d'étudiant à salarié](/articles/changement-statut-etudiant-salarie-2026-demarches-anef)",
        "[OQTF : les délais de recours en détail](/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique)",
        "[Saisir le Défenseur des droits](/articles/defenseur-des-droits) (il aide gratuitement face à une administration)",
      ],
    },
  ],
  faq: [
    {
      question: "Un étudiant étranger peut-il recevoir une OQTF ?",
      reponse: "Oui. Le préfet peut prendre une OQTF quand il refuse de délivrer ou de renouveler un titre de séjour. Il le peut aussi quand la personne reste en France sans demander le renouvellement (CESEDA, L. 611-1). L'étudiant peut contester cette décision devant le tribunal administratif.",
    },
    {
      question: "Un redoublement peut-il entraîner un refus de titre de séjour étudiant ?",
      reponse: "Pas à lui seul : service-public précise qu'un redoublement par cycle d'études ne remet pas en cause le sérieux des études. Mais la préfecture regarde tout le parcours : assiduité, résultats, diplômes et explications en cas de changement de cursus.",
    },
    {
      question: "Quel est le délai de recours contre une OQTF étudiant ?",
      reponse: "Le même que pour les autres OQTF : en général 1 mois après la notification (CESEDA, R. 911-1). Il est de 7 jours en cas d'assignation à résidence et de 48 heures en rétention. Une lettre au préfet ne prolonge pas ce délai.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : CESEDA, article R. 911-1 (recours d'un mois contre l'OQTF, en vigueur depuis le 08/06/2026, décret n° 2026-455)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000054213317",
      type: "juridique",
      luLe: "2026-12-12",
    },
    {
      titre: "Légifrance : CESEDA, article L. 911-1 (aide juridictionnelle au plus tard avec le recours, en vigueur depuis le 08/06/2026)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049997",
      type: "juridique",
      luLe: "2026-12-12",
    },
    {
      titre: "Légifrance : CESEDA, article L. 611-1 (cas où le préfet peut prendre une OQTF)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578",
      type: "juridique",
      luLe: "2026-12-12",
    },
    {
      titre: "Service-public : Obligation de quitter le territoire français (F18362, vérifiée le 13/11/2024, en cours de mise à jour)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18362",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Service-public : Étudiant étranger en France, visa de long séjour ou titre de séjour (F2231, vérifiée le 01/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Service-public : Aide juridictionnelle (F18074, vérifiée le 30/11/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18074",
      type: "officiel",
      luLe: "2026-12-12",
    },
  ],
};

export default article;
