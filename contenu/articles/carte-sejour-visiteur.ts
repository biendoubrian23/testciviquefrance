import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 08/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0286 du 08/12 :
 * aucun texte sur nos sujets ; flux officiels : rien sur 7 jours). Famille
 * guides pratiques permanents (1 sur les dix dernières publications une fois
 * `nationalite-francaise-par-declaration` sortie de la fenêtre).
 * Requête visée : « carte de séjour visiteur » (100 à 1 k recherches par mois ;
 * Planificateur de mots clés, France, mesures des 11 et 15/11/2026,
 * `docs/seo/VOLUMES.md`). Angle neuf : le seuil de ressources suit le SMIC net
 * annuel (CESEDA L. 426-20), relevé le 01/12/2026 (décret n° 2026-1082).
 * Sources lues le 08/12/2026 : service-public F302 (vérifiée le 01/12/2026),
 * F17359, A17008 ; Légifrance, CESEDA L. 426-20, L. 413-5, L. 413-7, L. 414-11.
 */
const article: Article = {
  slug: "carte-sejour-visiteur",
  titre: "Carte de séjour visiteur : combien de ressources faut-il depuis le 1er décembre ?",
  titreSeo: "Carte de séjour visiteur : les 3 conditions",
  resume: "Carte de séjour visiteur : 18 023,34 € de ressources par an depuis la hausse du SMIC, une assurance maladie, pas de travail. Le prix et les étapes.",
  chapo: "Pour obtenir la carte de séjour « visiteur », vous devez prouver au moins ==18 023,34 € de ressources par an== si vous vivez seul. Ce montant suit le SMIC, relevé le 1er décembre 2026. Il faut aussi une assurance maladie, et ne pas travailler en France.",
  publieLe: "2026-12-08",
  modifieLe: "2026-12-08",
  minutes: 4,
  theme: "La carte de séjour temporaire « visiteur » : les ressources (SMIC net annuel), l'assurance maladie, l'interdiction de travailler, le prix, le renouvellement et la suite vers la carte de résident",
  motsCles: [
    "carte de séjour visiteur",
    "titre de séjour visiteur",
    "carte de séjour visiteur conditions",
    "carte de séjour visiteur ressources",
    "carte visiteur renouvellement",
    "visa visiteur france ressources",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/carte-sejour-visiteur-rue.webp",
    alt: "Rue pavée d'une petite ville française, avec un marché aux fleurs devant de vieilles maisons en pierre et en ardoise",
    largeur: 1024,
    hauteur: 734,
    credit: "mark_whatmough, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/12970885@N03/2467459636",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la carte de séjour visiteur ?",
    },
    {
      type: "p",
      texte: "C'est un titre de séjour, la carte qui vous autorise à vivre en France, pour les personnes qui veulent rester ==plus de 3 mois sans travailler==. Par exemple : un parent qui rejoint ses enfants installés en France, ou une personne qui vit de sa retraite. Elle dure 1 an et se renouvelle ([service-public, F302](https://www.service-public.gouv.fr/particuliers/vosdroits/F302)).",
    },
    {
      type: "p",
      texte: "La règle vient du CESEDA, le code du séjour des étrangers ([article L. 426-20](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776442)). Les ressources doivent atteindre au moins le SMIC net annuel. Le SMIC, c'est le salaire minimum en France. Il a augmenté le 1er décembre 2026 ([service-public, A17008](https://www.service-public.gouv.fr/particuliers/actualites/A17008)) : voici les chiffres à retenir.",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "18 023,34 €", libelle: "de ressources par an, pour une personne seule" },
        { valeur: "1 501,94 €", libelle: "SMIC net par mois depuis le 1er décembre 2026" },
        { valeur: "1 an", libelle: "de validité, renouvelable" },
        { valeur: "350 €", libelle: "pour la première carte, en timbres fiscaux" },
      ],
      source: "[service-public F302](https://www.service-public.gouv.fr/particuliers/vosdroits/F302), vérifiée le 01/12/2026, et [A17008](https://www.service-public.gouv.fr/particuliers/actualites/A17008), lues le 08/12/2026",
    },
    {
      type: "h2",
      texte: "Quelles sont les conditions ?",
    },
    {
      type: "p",
      texte: "La préfecture (l'État dans votre département) vérifie trois conditions. Les allocations familiales ne comptent pas dans vos ressources. Les Européens ne peuvent pas avoir cette carte. Les Algériens reçoivent à la place un [certificat de résidence d'un an « visiteur »](https://www.service-public.gouv.fr/particuliers/vosdroits/F2215).",
    },
    {
      type: "comparaison",
      titre: "Ce que la carte demande, et ce qu'elle interdit",
      colonnes: [
        { titre: "Vous devez", ton: "vert", items: ["Avoir **18 023,34 € par an** au moins (personne seule).", "Avoir une **assurance maladie** pour tout le séjour.", "Signer l'engagement à respecter les principes de la République."] },
        { titre: "Vous ne pouvez pas", ton: "rouge", items: ["Travailler comme salarié.", "Travailler à votre compte : commerçant, auto-entrepreneur, artisan, profession libérale."] },
      ],
      legende: "Source : service-public F302 et CESEDA L. 426-20, lus le 08/12/2026.",
    },
    {
      type: "p",
      texte: "Autre point : pas de contrat d'intégration républicaine (CIR). C'est le contrat, avec une formation civique, que signent la plupart des nouveaux arrivants ([L. 413-5](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051562103)). Deux idées reçues à corriger :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec la carte visiteur, vous pouvez travailler quelques heures par semaine.",
          vrai: false,
          explication: "L. 426-20 : cette carte n'autorise aucune activité professionnelle. Vous signez une attestation sur l'honneur de ne pas travailler (F302).",
        },
        {
          texte: "La carte visiteur vous oblige à signer le contrat d'intégration républicaine.",
          vrai: false,
          explication: "L. 413-5 (5°) : la carte visiteur est dispensée du CIR.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment la demander ou la renouveler ?",
    },
    {
      type: "p",
      texte: "La demande se fait en ligne sur l'ANEF, le site du ministère de l'Intérieur pour les titres de séjour. Vous payez avec des timbres fiscaux, un impôt que l'on achète en ligne. Pensez aussi au certificat médical de l'OFII, l'office qui accueille les étrangers (F302).",
    },
    {
      type: "etapes",
      titre: "Les étapes, dans l'ordre",
      etapes: [
        { titre: "Préparez les preuves", texte: "Ressources sur un an, assurance maladie, attestation de ne pas travailler, justificatif de domicile de moins de 6 mois." },
        { titre: "Déposez sur l'ANEF", texte: "Ni trop tôt, ni trop tard.", quand: "de 4 à 2 mois avant la fin de votre titre" },
        { titre: "Payez", texte: "**350 €** pour une première carte, **250 €** pour un renouvellement." },
        { titre: "Attendez la réponse", texte: "Sans réponse, la demande est considérée comme refusée.", quand: "90 jours, ou 120 si prolongé" },
      ],
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Un dépôt en retard coûte en plus un droit de visa de régularisation de **180 €** (F302).",
        "Le seuil change avec le SMIC : recalculez vos ressources avant chaque renouvellement.",
      ],
    },
    {
      type: "appli",
      titre: "Dans 5 ans, votre carte de 10 ans pourra vous demander l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et après quelques années de carte visiteur ?",
    },
    {
      type: "p",
      texte: "Après 5 ans en France, notamment avec la carte visiteur, vous pouvez demander la carte de résident de longue durée-UE : une carte de séjour valable 10 ans. Il faut alors des revenus au moins égaux au SMIC. Il faut aussi le français au niveau B1 et la réussite à l'examen civique ([F17359](https://www.service-public.gouv.fr/particuliers/vosdroits/F17359) ; [L. 413-7](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049052366)).",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "[La carte de résident de 10 ans](/articles/carte-resident-10-ans-france-2026-conditions-obtention-refus-prefecture)",
        "[L'examen civique pour la carte de résident](/articles/examen-civique-carte-de-resident)",
        "[Les cartes dispensées de l'examen civique](/articles/passeport-talent-etudiant-visiteur-non-soumis-examen-civique-2026-cir)",
        "[Le délai de réponse de la préfecture](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours)",
      ],
    },
  ],
  faq: [
    {
      question: "Quel montant pour la carte de séjour visiteur ?",
      reponse: "Service-public indique un minimum de 18 023,34 € de revenus nets par an pour une personne seule. Le CESEDA fixe ce seuil au SMIC net annuel : il suit donc les hausses du SMIC, comme celle du 1er décembre 2026. Les allocations familiales ne comptent pas.",
    },
    {
      question: "Peut-on travailler avec une carte de séjour visiteur ?",
      reponse: "Non. L'article L. 426-20 du CESEDA dit que cette carte n'autorise aucune activité professionnelle, salariée ou non. Vous signez d'ailleurs une attestation sur l'honneur de ne pas travailler en France. Pour travailler, il faut une autre carte de séjour.",
    },
    {
      question: "Combien coûte la carte de séjour visiteur ?",
      reponse: "Selon service-public, la première carte coûte 350 € en timbres fiscaux (300 € de taxe et 50 € de droit de timbre). Un renouvellement coûte 250 €. Si vous déposez la demande en retard, ajoutez un droit de visa de régularisation de 180 €.",
    },
  ],
  sources: [
    {
      titre: "Service-public : Carte de séjour temporaire « visiteur » d'un étranger en France (F302, vérifiée le 01/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F302",
      type: "officiel",
      luLe: "2026-12-08",
    },
    {
      titre: "Service-public : le SMIC revalorisé de 1,6 % au 1er décembre 2026, décret n° 2026-1082 (A17008, publiée le 26/11/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/actualites/A17008",
      type: "officiel",
      luLe: "2026-12-08",
    },
    {
      titre: "Service-public : Carte de résident de longue durée-UE (F17359, vérifiée le 01/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17359",
      type: "officiel",
      luLe: "2026-12-08",
    },
    {
      titre: "Légifrance : CESEDA, article L. 426-20 (carte « visiteur », en vigueur depuis le 01/05/2021)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776442",
      type: "juridique",
      luLe: "2026-12-08",
    },
    {
      titre: "Légifrance : CESEDA, article L. 413-5 (dispense du contrat d'intégration républicaine, en vigueur depuis le 03/05/2025)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051562103",
      type: "juridique",
      luLe: "2026-12-08",
    },
    {
      titre: "Légifrance : CESEDA, article L. 413-7 (intégration républicaine et carte de résident, en vigueur depuis le 01/01/2026)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049052366",
      type: "juridique",
      luLe: "2026-12-08",
    },
  ],
};

export default article;
