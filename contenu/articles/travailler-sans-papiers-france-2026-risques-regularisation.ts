import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026, corrigé le 30/12/2026, puis réécrit en entier par le
 * robot éditorial le 01/01/2027 au format court et visuel (`docs/seo/ROBOT.md`),
 * sans changer d'adresse. Lus le 01/01/2027 : code du travail L. 8251-1,
 * L. 8252-1, L. 8252-2, L. 8252-4, L. 8253-1 et L. 8256-2 ; CESEDA L. 435-1
 * et L. 435-4 (fin au 31/12/2026) ; service-public F33886 (vérifiée le
 * 01/12/2026), F16053 (bandeau « a pris fin au 31 décembre 2026 »), F18362
 * (vérifiée le 13/11/2024, en cours de mise à jour) et F2360.
 * Retirés, faute de source : nombre de travailleurs et parts par secteur,
 * « 10 ans » sous L. 423-23, taxes « 58 € à 580 € », délais de la DREETS et
 * des préfectures, liste des métiers, retraite, conseils pour convaincre un
 * employeur, et la troisième voie « introduction » (elle concerne une personne
 * qui vit hors de France, pas une régularisation).
 */
const article: Article = {
  slug: "travailler-sans-papiers-france-2026-risques-regularisation",
  titre: "Travailler sans papiers en France : ce que vous risquez, et les droits que vous gardez",
  titreSeo: "Travailler sans papiers : risques et droits",
  resume: "Travail sans titre de séjour : ce que risquent le salarié et l'employeur, le salaire toujours dû, et la régularisation par le travail en 2027.",
  chapo: "Sans titre de séjour, la carte qui autorise à vivre en France, vous risquez une décision de départ. Mais ==le salaire de votre travail vous reste dû==. Les peines prévues pour l'embauche visent l'employeur. Une régularisation reste possible en 2027, au cas par cas. La voie spéciale des métiers en tension, elle, a pris fin le 31 décembre 2026.",
  publieLe: "2026-04-12",
  modifieLe: "2027-01-01",
  minutes: 5,
  theme: "Travail sans titre de séjour : risques pour le salarié et l'employeur, droits conservés et régularisation par le travail",
  motsCles: [
    "travailler sans papiers",
    "travailler sans papiers en france",
    "travail sans papiers régularisation",
    "travailleur sans papiers",
    "salaire travailleur sans papiers",
    "employeur étranger sans titre de séjour amende",
    "régularisation par le travail 2027",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/titre-de-sejour-salarie.webp",
    alt: "Grue de chantier rouge et jaune sur un ciel blanc, la flèche tendue au-dessus d'un chantier",
    largeur: 1024,
    hauteur: 683,
    credit: "Alexandre Prevot, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/32569229@N06/51820406298",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que risque-t-on quand on travaille sans papiers ?",
    },
    {
      type: "p",
      texte: "La loi interdit d'embaucher ou de garder un étranger sans titre qui l'autorise à travailler ([code du travail, L. 8251-1](https://code.travail.gouv.fr/code-du-travail/l8251-1)). Les risques ne sont pas les mêmes pour chacun :",
    },
    {
      type: "comparaison",
      titre: "Qui risque quoi ?",
      colonnes: [
        {
          titre: "Vous, sans titre de séjour",
          ton: "ambre",
          items: [
            "Une **OQTF** : l'obligation de quitter le territoire français.",
            "En général, **30 jours** pour partir. Parfois aucun délai.",
            "Un recours est possible devant un juge.",
          ],
        },
        {
          titre: "Votre employeur",
          ton: "rouge",
          items: [
            "Jusqu'à **5 ans de prison** et **30 000 €** d'amende par personne.",
            "Une amende administrative, jusqu'à **21 950 €** par personne.",
            "Parfois, la fermeture de l'établissement, 3 mois au plus.",
          ],
        },
      ],
      legende: "Sources : code du travail, L. 8256-2 ; service-public, F33886 et F18362. Lus le 01/01/2027.",
    },
    {
      type: "p",
      texte: "Le tribunal administratif, c'est le tribunal qui juge les décisions de l'État. Le délai pour le saisir contre une OQTF est court. Il est écrit sur la décision. Notre guide sur [l'OQTF et les recours](/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique) explique la marche à suivre.",
    },
    {
      type: "h2",
      texte: "Quels droits gardez-vous face à l'employeur ?",
    },
    {
      type: "p",
      texte: "Pour la durée du travail, les repos, les congés, la santé et la sécurité, la loi vous traite comme un salarié embauché légalement ([L. 8252-1](https://code.travail.gouv.fr/code-du-travail/l8252-1)). Et elle protège votre paie :",
    },
    {
      type: "chiffres",
      titre: "Ce que l'employeur vous doit",
      chiffres: [
        { valeur: "3 mois", libelle: "de travail présumés, si personne ne prouve une autre durée" },
        { valeur: "3 mois", libelle: "de salaire d'indemnité si le contrat est rompu, ou plus si une autre règle est meilleure" },
        { valeur: "30 jours", libelle: "pour vous payer, après le constat de l'infraction" },
      ],
      source: "[Code du travail, L. 8252-2](https://code.travail.gouv.fr/code-du-travail/l8252-2) et [L. 8252-4](https://code.travail.gouv.fr/code-du-travail/l8252-4), lus le 01/01/2027",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Sans papiers, l'employeur peut refuser de vous payer.",
          vrai: false,
          explication: "Non. Le salaire de la période travaillée est dû, même sans autorisation de travail (L. 8252-2).",
        },
        {
          texte: "Sans contrat écrit, vous ne pouvez rien prouver.",
          vrai: false,
          explication: "Non. La loi accepte toutes les preuves du travail effectué (L. 8252-2).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire si votre salaire n'est pas payé ?",
    },
    {
      type: "p",
      texte: "Le conseil de prud'hommes est le tribunal des litiges entre salarié et employeur ([F2360](https://www.service-public.gouv.fr/particuliers/vosdroits/F2360)). Un salarié étranger sans autorisation peut y demander son salaire et son indemnité (L. 8252-2). Avant d'agir, parlez de votre situation à une association ou à un avocat :",
    },
    {
      type: "etapes",
      titre: "Réclamer ce qui est dû",
      etapes: [
        { titre: "Gardez les preuves", texte: "Messages, photos, plannings, virements, noms de collègues." },
        { titre: "Notez vos heures", texte: "Dates, horaires, lieux, sommes déjà reçues." },
        { titre: "Faites-vous aider", texte: "Le Gisti, La Cimade, un syndicat ou un avocat.", quand: "avant toute démarche" },
        { titre: "Saisissez les prud'hommes", texte: "Le juge peut ordonner une avance sur l'indemnité.", quand: "si l'employeur refuse" },
      ],
    },
    {
      type: "h2",
      texte: "Comment se régulariser par le travail en 2027 ?",
    },
    {
      type: "p",
      texte: "Les métiers en tension sont ceux qui manquent de candidats. Leur voie spéciale [a pris fin le 31 décembre 2026](/articles/regularisation-metiers-en-tension). Reste la voie générale, prévue par le CESEDA, le code des étrangers ([L. 435-1](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772028)). La préfecture, le service de l'État qui gère les titres, décide au cas par cas :",
    },
    {
      type: "tableau",
      entetes: ["Ce que la préfecture regarde", "En pratique"],
      lignes: [
        ["Votre présence en France", "Au moins 7 ans peuvent être exigés"],
        ["Votre travail", "Bulletins de salaire, virements, et le formulaire n° 15186 signé par l'employeur"],
        ["Votre français", "Un diplôme français ou une certification, par exemple"],
        ["Votre situation", "Ni menace pour l'ordre public, ni OQTF non exécutée"],
        ["Plus de 10 ans de présence prouvés", "Avant un refus, avis obligatoire de la [commission du titre de séjour](/articles/commission-titre-de-sejour)"],
      ],
      legende: "Sources : service-public, F16053, et CESEDA, L. 435-1, lus le 01/01/2027.",
    },
    {
      type: "encadre",
      titre: "Avant de déposer",
      texte: "Un refus s'accompagne le plus souvent d'une OQTF (F16053). Faites relire votre dossier par une association ou un avocat. Le détail est dans notre guide de [la régularisation](/articles/regularisation-sans-papiers-france-2026-methode-demarches-circulaire-valls).",
      ton: "ambre",
    },
    {
      type: "appli",
      titre: "Un titre plus long demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et pour se soigner ou chercher un emploi ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Se soigner** : [l'aide médicale de l'État](/articles/aide-medicale-etat-ame) couvre des soins, sous conditions de durée et de ressources.",
        "**S'inscrire à France Travail** : il faut un titre qui autorise à travailler. Voyez [quels documents sont acceptés](/articles/inscription-france-travail-etranger-ofii).",
      ],
    },
  ],
  faq: [
    {
      question: "Peut-on travailler sans papiers en France ?",
      reponse: "Non. Un employeur n'a pas le droit d'embaucher une personne étrangère sans titre qui l'autorise à travailler. S'il le fait, il risque des peines lourdes. Le travail déjà fait doit quand même être payé, et les règles de sécurité et de repos s'appliquent.",
    },
    {
      question: "Que risque un employeur qui fait travailler une personne sans papiers ?",
      reponse: "Jusqu'à 5 ans de prison et 30 000 € d'amende par personne concernée. En bande organisée, c'est jusqu'à 10 ans et 200 000 €. S'y ajoute une amende administrative de 21 950 € au plus par personne (code du travail, L. 8256-2 ; service-public, F33886).",
    },
    {
      question: "Peut-on être régularisé grâce à son travail ?",
      reponse: "Oui, mais ce n'est pas un droit : la préfecture décide au cas par cas. Elle regarde la durée de présence, le travail, le français et l'insertion. Une présence d'au moins 7 ans peut être exigée. La voie des métiers en tension s'est arrêtée le 31 décembre 2026 (F16053).",
    },
  ],
  sources: [
    { titre: "Code du travail numérique : article L. 8251-1 (interdiction d'emploi)", url: "https://code.travail.gouv.fr/code-du-travail/l8251-1", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article L. 8252-1 (droits du salarié étranger)", url: "https://code.travail.gouv.fr/code-du-travail/l8252-1", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article L. 8252-2 (salaire et indemnité)", url: "https://code.travail.gouv.fr/code-du-travail/l8252-2", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article L. 8252-4 (paiement sous 30 jours)", url: "https://code.travail.gouv.fr/code-du-travail/l8252-4", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article L. 8256-2 (sanctions pénales de l'employeur)", url: "https://code.travail.gouv.fr/code-du-travail/l8256-2", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : salarié étranger sans autorisation de travail (F33886, vérifiée le 01/12/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33886", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : régularisation d'un étranger par le travail (F16053, en cours de mise à jour)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16053", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : obligation de quitter le territoire français (F18362, en cours de mise à jour)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F18362", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : saisir le conseil de prud'hommes (F2360, vérifiée le 12/11/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2360", type: "officiel", luLe: "2027-01-01" },
    { titre: "Légifrance : CESEDA, articles L. 435-1 à L. 435-4 (admission exceptionnelle au séjour)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772028", type: "officiel", luLe: "2027-01-01" },
  ],
};

export default article;
