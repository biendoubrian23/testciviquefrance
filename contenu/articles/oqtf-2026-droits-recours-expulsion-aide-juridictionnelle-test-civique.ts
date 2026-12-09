import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse, puis réécrit en entier par le
 * robot éditorial le 09/12/2026 (`docs/seo/ROBOT.md`), au format court et
 * visuel. La version migrée écrivait « 30 jours (ou 48h) » pour le recours, un
 * plafond d'aide juridictionnelle de 1 100 € par mois et une liste de
 * « protections absolues » sans source : tout est repris sur les sources
 * officielles, lues le 09/12/2026 : service-public F18362 (vérifiée le
 * 13/11/2024, en cours de mise à jour, recoupée avec le CESEDA en vigueur),
 * F18074 (vérifiée le 30/11/2026) ; Légifrance, CESEDA L. 611-1 et L. 911-1
 * (en vigueur depuis le 08/06/2026, décret n° 2026-455 du 06/06/2026).
 */
const article: Article = {
  slug: "oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique",
  titre: "OQTF : combien de temps avez-vous pour faire un recours ?",
  titreSeo: "OQTF : délai de recours et aide d'un avocat",
  resume: "OQTF : 1 mois pour saisir le tribunal administratif, 7 jours si vous êtes assigné à résidence, 48 heures en rétention. L'aide d'un avocat, pas à pas.",
  chapo: "Après une OQTF (l'obligation de quitter la France), vous avez en général ==1 mois== pour la contester devant le tribunal administratif, le juge qui contrôle les décisions de l'État. Ce délai tombe à 7 jours si vous êtes assigné à résidence, et à 48 heures si vous êtes placé en rétention. Pendant le recours, vous ne pouvez pas être éloigné.",
  publieLe: "2026-04-04",
  modifieLe: "2026-12-09",
  minutes: 4,
  theme: "L'obligation de quitter le territoire français (OQTF) : le délai de départ, les délais de recours devant le tribunal administratif, l'effet suspensif, l'aide juridictionnelle et l'aide d'un avocat ou d'une association",
  motsCles: [
    "délai recours OQTF",
    "OQTF recours",
    "contester une OQTF",
    "OQTF aide juridictionnelle",
    "OQTF tribunal administratif",
    "OQTF sans délai de départ volontaire",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/oqtf-recours-palais-justice.webp",
    alt: "Façade à colonnes d'un palais de justice en France, avec le drapeau français au-dessus de l'entrée",
    largeur: 1024,
    hauteur: 768,
    credit: "ell brown, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/39415781@N06/5782651993",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qu'une OQTF ?",
    },
    {
      type: "p",
      texte: "L'OQTF, c'est l'obligation de quitter le territoire français. C'est une décision du préfet, le représentant de l'État dans le département (ses services forment la préfecture). Elle arrive souvent après un refus de titre de séjour, la carte qui autorise à vivre en France, ou quand ce titre manque ([CESEDA, L. 611-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578)). Le CESEDA est le code du séjour des étrangers.",
    },
    {
      type: "p",
      texte: "En général, l'OQTF vous laisse ==30 jours== pour partir : c'est le délai de départ volontaire. Le préfet peut le supprimer, par exemple en cas de menace pour l'ordre public ou de risque de fuite ([service-public, F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362)). Voici les délais pour contester :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1 mois", libelle: "pour saisir le tribunal administratif, dans le cas général" },
        { valeur: "7 jours", libelle: "si vous êtes assigné à résidence" },
        { valeur: "48 heures", libelle: "si vous êtes placé en rétention" },
      ],
      source: "[service-public F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362), lue le 09/12/2026 ; délais comptés à partir de la notification",
    },
    {
      type: "h2",
      texte: "Quel délai s'applique à vous ?",
    },
    {
      type: "p",
      texte: "Le délai court à partir de la notification, le jour où l'OQTF vous est remise ou envoyée. Il dépend de votre situation à ce moment-là, pas du délai de départ. Lisez bien la décision : elle indique le tribunal et le délai.",
    },
    {
      type: "comparaison",
      titre: "Trois situations, trois délais",
      colonnes: [
        { titre: "Vous êtes libre", ton: "bleu", items: ["Recours en **1 mois**.", "Le tribunal juge en 6 mois au plus."] },
        { titre: "Assigné à résidence", ton: "ambre", items: ["Recours en **7 jours**.", "Un juge seul statue en 15 jours."] },
        { titre: "En rétention", ton: "rouge", items: ["Recours en **48 heures**.", "Un juge seul statue en 96 heures."] },
      ],
      legende: "Source : service-public F18362, lue le 09/12/2026.",
    },
    {
      type: "p",
      texte: "L'assignation à résidence, c'est l'obligation de rester dans un lieu et de pointer à la police. La rétention, c'est l'enfermement dans un centre en attendant le départ. Deux idées reçues à corriger :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Un recours gracieux (une lettre au préfet pour qu'il revienne sur sa décision) vous donne plus de temps pour aller au tribunal.",
          vrai: false,
          explication: "F18362 : le recours gracieux ou hiérarchique ne prolonge pas le délai de recours devant le tribunal administratif.",
        },
        {
          texte: "Pendant le recours au tribunal administratif, vous pouvez être renvoyé dans votre pays.",
          vrai: false,
          explication: "F18362 : ce recours est suspensif. Vous ne pouvez pas être éloigné tant que le tribunal n'a pas jugé.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment faire le recours ?",
    },
    {
      type: "p",
      texte: "Agissez tout de suite, car les délais sont courts. L'aide juridictionnelle, la prise en charge de l'avocat par l'État, se demande au plus tard en déposant le recours ([CESEDA, L. 911-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049997)). Elle reste possible si votre titre de séjour n'est plus valide ([F18074](https://www.service-public.gouv.fr/particuliers/vosdroits/F18074)).",
    },
    {
      type: "etapes",
      titre: "Le recours, dans l'ordre",
      etapes: [
        { titre: "Notez la date", texte: "La date de notification fait partir le délai.", quand: "le jour même" },
        { titre: "Trouvez de l'aide", texte: "Un avocat, une association comme La Cimade, ou une permanence d'accès au droit." },
        { titre: "Demandez l'aide juridictionnelle", texte: "Pour l'avocat, si vos revenus sont faibles.", quand: "au plus tard avec le recours" },
        { titre: "Déposez le recours", texte: "Au tribunal administratif indiqué sur la décision, avec la copie de l'OQTF et vos preuves.", quand: "1 mois, 7 jours ou 48 heures" },
      ],
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Une OQTF sans délai de départ s'accompagne en principe d'une interdiction de retour, jusqu'à **5 ans** (F18362).",
        "Si le tribunal rejette le recours, l'appel n'est pas suspensif (F18362).",
      ],
    },
    {
      type: "appli",
      titre: "Si vous restez en France, votre prochaine carte pourra demander l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Qui peut vous aider ?",
    },
    {
      type: "p",
      texte: "Chaque dossier est différent : cet article explique la règle générale, pas votre cas. Pour l'aide juridictionnelle, le plafond est de 12 957 € de revenu fiscal de référence par an pour une personne seule (F18074). Le [Défenseur des droits](/articles/defenseur-des-droits) peut aussi être saisi, sans arrêter le délai.",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "[Refus de titre de séjour et OQTF : le recours](/articles/refus-titre-sejour-oqtf-recours-2026-guide-etrangers-france)",
        "[Le retrait du titre de séjour](/articles/retrait-titre-de-sejour)",
        "[La commission du titre de séjour](/articles/commission-titre-de-sejour)",
        "[Le délai de réponse de la préfecture](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours)",
      ],
    },
  ],
  faq: [
    {
      question: "Quel est le délai pour contester une OQTF ?",
      reponse: "Selon service-public, vous avez en général 1 mois après la notification pour saisir le tribunal administratif. Le délai est de 7 jours si vous êtes assigné à résidence, et de 48 heures si vous êtes placé en rétention. Un recours gracieux ne prolonge pas ce délai.",
    },
    {
      question: "Peut-on être expulsé pendant un recours contre une OQTF ?",
      reponse: "Non, pas pendant le recours devant le tribunal administratif : service-public indique qu'il est suspensif. Vous ne pouvez pas être éloigné avant le jugement. En revanche, l'appel devant la cour administrative d'appel n'est pas suspensif.",
    },
    {
      question: "Peut-on avoir un avocat gratuit pour une OQTF ?",
      reponse: "Oui, avec l'aide juridictionnelle, si vos revenus sont sous les plafonds : 12 957 € de revenu fiscal de référence par an pour une aide totale, personne seule (F18074). Demandez-la au plus tard en déposant le recours (CESEDA, L. 911-1).",
    },
  ],
  sources: [
    {
      titre: "Service-public : Obligation de quitter le territoire français (OQTF) (F18362, vérifiée le 13/11/2024, en cours de mise à jour)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18362",
      type: "officiel",
      luLe: "2026-12-09",
    },
    {
      titre: "Service-public : Aide juridictionnelle (F18074, vérifiée le 30/11/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18074",
      type: "officiel",
      luLe: "2026-12-09",
    },
    {
      titre: "Légifrance : CESEDA, article L. 611-1 (cas où le préfet peut prendre une OQTF)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042775578",
      type: "juridique",
      luLe: "2026-12-09",
    },
    {
      titre: "Légifrance : CESEDA, article L. 911-1 (recours contre l'OQTF et aide juridictionnelle, en vigueur depuis le 08/06/2026, décret n° 2026-455)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049997",
      type: "juridique",
      luLe: "2026-12-09",
    },
  ],
};

export default article;
