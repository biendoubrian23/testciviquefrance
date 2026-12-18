import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 18/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Guide permanent : « changement d'adresse titre de séjour »
 * 1 k à 10 k recherches par mois, « anef changement d'adresse » 100 à 1 k
 * (Planificateur, 15/12/2026). Bâti sur la fiche service-public F35807
 * (vérifiée le 01/05/2026 : carte de plus d'un an, 3 mois, gratuit,
 * attestation, nouvelle carte facultative à 50 €, article R. 431-23 du
 * CESEDA), la fiche R59398 (vérifiée le 16/12/2026), la fiche F33071 (achat du
 * timbre), la FAQ « changement de situation » de la préfecture de la Loire et
 * le guide de l'usager de la préfecture des Alpes-Maritimes (titre encore
 * valable plus de 3 mois, choix de la nouvelle carte, confirmation par
 * e-mail), lus le 18/12/2026. Légifrance refusait la lecture automatique ce
 * jour : l'article R. 431-23 est cité d'après F35807. Aucune sanction en cas
 * de retard n'est écrite : aucune source officielle lue ne la donne. La FAQ
 * de l'ANEF (lue le 18/12/2026 dans assets/i18n/faq/sejour/fr.json) ajoute :
 * déclaration facultative pour un titre de moins d'un an, attestation sur le
 * compte après instruction.
 */
const article: Article = {
  slug: "changement-adresse-titre-de-sejour",
  titre: "Changement d'adresse avec un titre de séjour : 3 mois pour le déclarer, et faut-il une nouvelle carte ?",
  titreSeo: "Changement d'adresse titre de séjour : 3 mois",
  resume: "Vous déménagez avec une carte de séjour ? Déclarez votre nouvelle adresse sur l'ANEF sous 3 mois. C'est gratuit ; la nouvelle carte, elle, coûte 50 €.",
  chapo: "Vous avez une carte de séjour de plus d'un an et vous déménagez ? Vous devez déclarer votre nouvelle adresse ==dans les 3 mois==, en ligne sur l'ANEF. La déclaration est gratuite. Une nouvelle carte n'est pas obligatoire : si vous la demandez, elle coûte 50 €.",
  publieLe: "2026-12-18",
  modifieLe: "2026-12-18",
  minutes: 4,
  theme: "Déclarer un changement d'adresse quand on a un titre de séjour : délai de 3 mois, démarche sur l'ANEF, attestation gratuite et nouvelle carte facultative",
  motsCles: [
    "changement d'adresse titre de séjour",
    "anef changement d'adresse",
    "changement d'adresse carte de séjour",
    "déménagement titre de séjour",
    "changement de situation anef",
    "nouvelle adresse titre de séjour délai",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/changement-adresse-demenagement.webp",
    alt: "L'arrière ouvert d'un camion de déménagement, rempli de cartons, d'une lampe et de meubles",
    largeur: 1200,
    hauteur: 900,
    credit: "brownpau, via Wikimedia Commons",
    licence: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:An_Overview_of_Moving_Companies_and_Their_Use_of_Moving_Boxes.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que devez-vous faire quand vous déménagez ?",
    },
    {
      type: "p",
      texte: "Votre titre de séjour, c'est la carte qui vous autorise à vivre en France. Si elle dure ==plus d'un an==, vous devez dire à l'État où vous habitez maintenant. Cela vaut pour un déménagement dans la même ville comme dans une autre ([F35807](https://www.service-public.gouv.fr/particuliers/vosdroits/F35807)).",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "3 mois", libelle: "après le déménagement, pour déclarer la nouvelle adresse" },
        { valeur: "0 €", libelle: "pour la déclaration, avec une attestation à garder" },
        { valeur: "50 €", libelle: "en timbres fiscaux, seulement si vous voulez une nouvelle carte" },
      ],
      source: "[Service-public, fiche F35807](https://www.service-public.gouv.fr/particuliers/vosdroits/F35807) (vérifiée le 01/05/2026), lue le 18/12/2026",
    },
    {
      type: "p",
      texte: "Le délai de 3 mois vient de l'article R. 431-23 du code des étrangers, cité par cette fiche. La démarche se fait sur l'ANEF : c'est le site du ministère de l'Intérieur pour les démarches des étrangers.",
    },
    {
      type: "encadre",
      titre: "Votre carte dure un an ou moins ?",
      texte: "La déclaration n'est pas obligatoire. Mais vous pouvez la faire, quel que soit votre titre, dit la [FAQ de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq).",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Faut-il demander une nouvelle carte ?",
    },
    {
      type: "p",
      texte: "Non, ce n'est pas obligatoire. Votre carte actuelle reste valable jusqu'à sa date de fin. Vous choisissez vous-même, pendant la démarche, si vous voulez une carte refaite avec la nouvelle adresse :",
    },
    {
      type: "comparaison",
      titre: "Deux choix, à cocher dans la même démarche",
      colonnes: [
        {
          titre: "Déclaration seule",
          ton: "vert",
          items: [
            "Gratuite.",
            "Une **attestation** arrive sur votre compte ANEF, après examen.",
            "Vous gardez votre carte actuelle.",
          ],
        },
        {
          titre: "Déclaration et nouvelle carte",
          ton: "bleu",
          items: [
            "**50 €** en timbres fiscaux.",
            "Il faut aussi le code d'une **e-photo**.",
            "Pas de timbre pour l'Union européenne, l'EEE, la Suisse et l'accord de retrait.",
          ],
        },
      ],
      legende: "Source : service-public, fiche F35807, lue le 18/12/2026.",
    },
    {
      type: "p",
      texte: "Le timbre fiscal, c'est la taxe que vous payez pour un papier officiel. Il s'achète en ligne ou dans un bureau de tabac équipé ([F33071](https://www.service-public.gouv.fr/particuliers/vosdroits/F33071)). L'e-photo est une photo d'identité avec un code, faite chez un photographe ou dans une cabine agréée.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Si vous restez dans la même ville, vous n'avez rien à déclarer.",
          vrai: false,
          explication: "La fiche F35807 vise tout déménagement, « dans la même commune ou dans une autre ».",
        },
        {
          texte: "Changer d'adresse oblige à payer une nouvelle carte.",
          vrai: false,
          explication: "La déclaration est gratuite. Les 50 € ne se paient que si vous demandez une nouvelle carte (F35807).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment déclarer votre nouvelle adresse sur l'ANEF ?",
    },
    {
      type: "p",
      texte: "Préparez trois documents en version numérique, bien lisibles. Il vous faut votre titre de séjour et votre passeport (pages d'identité, dates et cachets d'entrée). Ajoutez un justificatif de domicile de moins de 3 mois, comme une facture. Puis suivez ces étapes :",
    },
    {
      type: "etapes",
      titre: "La démarche, écran par écran",
      etapes: [
        { titre: "Connectez-vous à l'ANEF", texte: "Votre identifiant est votre numéro étranger, écrit sur votre carte." },
        { titre: "Ouvrez le bon menu", texte: "« Je déclare un changement de situation (Domicile, Situation familiale, État civil) »." },
        { titre: "Choisissez le bon cas", texte: "« Je déclare un changement d'adresse postale », puis remplissez la nouvelle adresse." },
        { titre: "Joignez les pièces", texte: "Le justificatif de domicile. Cochez ou non la fabrication d'une nouvelle carte." },
        { titre: "Envoyez", texte: "Un e-mail confirme le dépôt. Gardez ensuite l'attestation.", quand: "sous 3 mois" },
      ],
    },
    {
      type: "encadre",
      titre: "Vous allez aussi renouveler votre carte ?",
      texte: "Déclarez ==d'abord== la nouvelle adresse, puis demandez le renouvellement. Dans le formulaire de renouvellement, les champs de l'adresse sont grisés : vous ne pourrez pas la changer ([FAQ ANEF de la DGEF](https://www.jura.gouv.fr/index.php/contenu/telechargement/26624/208719/file/FAQ%20ANEF%20transverse.pdf), question 8).",
      ton: "ambre",
    },
    {
      type: "appli",
      titre: "Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et si le site bloque ?",
    },
    {
      type: "p",
      texte: "Connexion impossible ? Lisez [que faire quand la connexion ANEF échoue](/articles/anef-mon-compte-connexion-probleme-solution-2026), et préparez-vous au [code de connexion du 4 janvier 2027](/articles/anef-code-connexion). Le centre de contact citoyens répond au 0 806 001 620. Si vous demandez une nouvelle carte, vous irez la chercher à la préfecture, le bureau de l'État dans votre département : lisez [comment la retirer](/articles/recuperer-titre-de-sejour).",
    },
  ],
  faq: [
    {
      question: "Combien de temps pour faire un changement d'adresse avec un titre de séjour ?",
      reponse: "Vous avez 3 mois après votre déménagement pour déclarer votre nouvelle adresse, si votre carte de séjour dure plus d'un an. La règle vaut aussi pour un déménagement dans la même commune. La déclaration se fait en ligne, sur le site de l'ANEF.",
    },
    {
      question: "Le changement d'adresse sur le titre de séjour est-il payant ?",
      reponse: "Non, la déclaration est gratuite et vous recevez une attestation. Une nouvelle carte n'est pas obligatoire. Si vous la demandez, vous payez 50 € en timbres fiscaux, sauf exceptions pour l'Union européenne, l'EEE, la Suisse et l'accord de retrait (fiche F35807).",
    },
    {
      question: "Comment faire un changement d'adresse sur l'ANEF ?",
      reponse: "Connectez-vous, choisissez « Je déclare un changement de situation », puis « Je déclare un changement d'adresse postale ». Remplissez la nouvelle adresse, joignez un justificatif de domicile de moins de 3 mois et envoyez. Un e-mail confirme le dépôt.",
    },
  ],
  sources: [
    {
      titre: "Service-public : que doit faire un étranger en cas de changement d'adresse ?, fiche F35807 (vérifiée le 01/05/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F35807",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "ANEF : foire aux questions sur le séjour (question « J'ai déménagé et je souhaite obtenir un nouveau titre de séjour »)",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Service-public : faire une demande sur internet (titre de séjour, changement de situation) sur l'ANEF, fiche R59398 (vérifiée le 16/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R59398",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Service-public : étranger en France, comment acheter un timbre fiscal ?, fiche F33071",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33071",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Direction générale des étrangers en France : FAQ ANEF Séjour, transverse (27/01/2023), publiée par la préfecture du Jura",
      url: "https://www.jura.gouv.fr/index.php/contenu/telechargement/26624/208719/file/FAQ%20ANEF%20transverse.pdf",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Préfecture de la Loire : FAQ changement de situation sur l'ANEF",
      url: "https://www.loire.gouv.fr/contenu/telechargement/13385/99790/file/FAQ_Changement%20situation.pdf",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Préfecture des Alpes-Maritimes : guide de l'usager, dépôt d'une demande de changement d'adresse",
      url: "https://www.alpes-maritimes.gouv.fr/contenu/telechargement/41036/306405/file/Guide%20USAGER%20-%20changement%20d'adresse.pdf",
      type: "officiel",
      luLe: "2026-12-18",
    },
  ],
};

export default article;
