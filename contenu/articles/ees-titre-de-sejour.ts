import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 30/11/2026 (`docs/seo/ROBOT.md`).
 * Requêtes visées : « ees » et « entry exit system » (1 k à 10 k recherches
 * par mois), « ees france » (100 à 1 k) ; Planificateur de mots clés, France,
 * toutes les langues, mesuré le 30/11/2026. Famille démarches du moment ;
 * angle : la personne qui vit en France avec un titre de séjour ou un visa
 * long séjour, que l'EES ne doit pas enregistrer, et les cas où il
 * l'enregistre quand même.
 * Sources lues le 30/11/2026 : service-public F39104 (vérifiée le
 * 10/04/2026) ; ministère de l'Intérieur, « Tout savoir sur le système
 * d'entrée-sortie (EES) » (publié le 29/09/2025, mis à jour depuis le
 * 10/04/2026) ; site officiel de l'Union européenne travel-europe.europa.eu,
 * « À qui l'EES ne s'applique-t-il pas ? » (règlement (UE) 2017/2226, art. 2,
 * paragraphe 3).
 * Non écrit faute de source officielle lue : le cas du récépissé et de
 * l'attestation de prolongation d'instruction, celui des trajets entre
 * l'outre-mer et l'Hexagone, et les témoignages de presse sur des personnes
 * enregistrées par erreur.
 */
const article: Article = {
  slug: "ees-titre-de-sejour",
  titre: "EES : avec un titre de séjour, êtes-vous enregistré à la frontière ? Ce que disent les textes",
  titreSeo: "EES et titre de séjour : êtes-vous concerné ?",
  resume: "EES, le contrôle par empreintes aux frontières de l'Europe : qui il vise, pourquoi un titre de séjour vous en dispense, et que faire en cas d'erreur.",
  chapo: "Si vous vivez en France avec un ==titre de séjour== ou un ==visa long séjour==, vous n'êtes ==pas enregistré== dans l'EES, le nouveau fichier des entrées et sorties de l'Europe. Il vise les voyageurs de court séjour, 90 jours au plus. Mais il y a des exceptions, et une erreur au guichet peut arriver : voici quoi montrer et quoi faire.",
  publieLe: "2026-11-30",
  modifieLe: "2026-11-30",
  minutes: 7,
  theme: "Le système européen d'entrée/sortie (EES) pour les étrangers qui vivent en France : qui est exempté, les exceptions, les données, et les recours en cas d'erreur",
  motsCles: [
    "ees",
    "ees france",
    "ees titre de séjour",
    "entry exit system",
    "système entrée sortie",
    "ees aéroport",
    "ees schengen",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/ees-titre-de-sejour.webp",
    alt: "Une rangée de bornes libre-service EES, vides, dans le hall d'arrivée d'un aéroport",
    largeur: 1200,
    hauteur: 900,
    credit: "Photograph by Mike Peel (www.mikepeel.net), via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:At_Valencia_2025_394_-_EES_kiosks.jpg",
    position: "50% 60%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que l'EES ?",
    },
    {
      type: "p",
      texte: "L'EES (de l'anglais *Entry/Exit System*, « système d'entrée/sortie ») est un ==fichier européen==. Il enregistre les entrées et les sorties des voyageurs étrangers à l'Union européenne qui viennent pour un court séjour. Un court séjour, c'est ==90 jours au plus sur une période de 180 jours==.",
    },
    {
      type: "p",
      texte: "Il fonctionne aux frontières extérieures de l'espace Schengen. L'espace Schengen, c'est le groupe de 29 pays européens, dont la France, entre lesquels on circule sans contrôle aux frontières. L'EES remplace le tampon sur le passeport par un enregistrement numérique. Il calcule seul la durée du séjour, et il repère les personnes restées plus longtemps que permis ([service-public, F39104](https://www.service-public.gouv.fr/particuliers/vosdroits/F39104)).",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**12 octobre 2025** : premiers enregistrements, dans quelques aéroports, ports et gares.",
        "**10 avril 2026** : l'EES fonctionne à toutes les frontières extérieures de l'espace Schengen, et le tampon disparaît ([ministère de l'Intérieur](https://www.interieur.gouv.fr/actualites/actualites-du-ministere/tout-savoir-sur-systeme-dentree-sortie-ees-de-lespace-schengen)).",
      ],
    },
    {
      type: "h2",
      texte: "Avec un titre de séjour français, êtes-vous concerné ?",
    },
    {
      type: "p",
      texte: "==Non, en principe.== Le titre de séjour, c'est la carte qui vous autorise à vivre en France plus de 3 mois. Le ministère de l'Intérieur l'écrit clairement : les étrangers « en situation de long séjour » ne sont pas enregistrés dans l'EES. Cela vise deux documents :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**un titre de séjour** délivré par la France ou par un autre pays de l'espace Schengen : carte de séjour temporaire, carte pluriannuelle, carte de résident ;",
        "**un visa D**, dit visa long séjour. Cela comprend le VLS-TS, le visa long séjour qui vaut titre de séjour pendant sa première année.",
      ],
    },
    {
      type: "p",
      texte: "Le site officiel de l'Union européenne dit la même chose. Il cite les « titulaires de titres de séjour et de visas de long séjour » parmi les personnes à qui l'EES ne s'applique pas. La base légale est l'article 2, paragraphe 3, du règlement européen n° 2017/2226 ([travel-europe.europa.eu](https://travel-europe.europa.eu/ees/whom-does-ees-not-apply_fr)).",
    },
    {
      type: "p",
      texte: "Service-public ajoute un cas utile. Vous n'êtes pas enregistré non plus si vous arrivez avec un visa de court séjour **et** un contrat de travail ou un certificat de scolarité de plus de 3 mois. C'est le cas en attendant votre titre de séjour. Cela vaut par exemple pour les étudiants, les chercheurs ou les jeunes au pair.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Avec un titre de séjour ou un visa long séjour valide, vous ne devez ni donner vos empreintes ni être photographié pour l'EES. Montrez votre passeport ==et== votre titre au contrôle, à chaque passage.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Dans quels cas êtes-vous quand même enregistré ?",
    },
    {
      type: "p",
      texte: "Selon [service-public (F39104)](https://www.service-public.gouv.fr/particuliers/vosdroits/F39104), certaines personnes qui vivent ou travaillent en Europe sont enregistrées malgré tout :",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "**Les travailleurs saisonniers** dont le contrat dure moins de 3 mois, ==même s'ils ont une carte de séjour==.",
        "**Les membres de la famille d'un citoyen européen** qui n'ont pas la carte de séjour « membre de famille ».",
        "**Toute personne à qui l'entrée est refusée** à la frontière.",
      ],
    },
    {
      type: "p",
      texte: "Un autre cas compte beaucoup : votre titre de séjour a expiré. Sans titre valide ni visa long séjour, vous voyagez comme un visiteur de court séjour. Si vous êtes bloqué à l'étranger avec une carte expirée, lisez [notre article sur le titre de séjour expiré pendant les vacances](/articles/titre-sejour-expire-vacances-etranger-france-que-faire-visa-retour).",
    },
    {
      type: "p",
      texte: "Et si vous avez seulement un récépissé ou une attestation de prolongation d'instruction ? Ce sont les papiers provisoires remis pendant l'étude de votre demande. Les pages officielles que nous avons lues ne disent rien de ce cas pour l'EES. Avant de partir, posez la question à la préfecture : [notre article sur l'attestation de prolongation d'instruction](/articles/attestation-prolongation-instruction) explique déjà pourquoi la prudence s'impose pour voyager avec.",
    },
    {
      type: "h2",
      texte: "Que se passe-t-il au contrôle pour un voyageur enregistré ?",
    },
    {
      type: "p",
      texte: "Pour un voyageur de court séjour, le garde-frontière, c'est-à-dire le policier chargé du contrôle, crée un dossier lors du premier passage. Il relève :",
    },
    {
      type: "tableau",
      entetes: ["Ce qui est enregistré", "Le détail"],
      lignes: [
        ["Le document de voyage", "Nom, prénoms, date et lieu de naissance, genre, nationalité, numéro et date d'expiration du passeport"],
        ["Le passage de la frontière", "Date, heure et lieu de l'entrée et de la sortie, ou du refus d'entrée"],
        ["La biométrie", "La photo du visage et les empreintes digitales, sauf pour les enfants de moins de 12 ans (pas d'empreintes)"],
      ],
      legende: "Source : service-public F39104 et ministère de l'Intérieur, lus le 30/11/2026. La biométrie, ce sont les données du corps qui permettent de reconnaître une personne.",
    },
    {
      type: "p",
      texte: "Refuser la photo ou les empreintes, quand on est concerné, entraîne un refus d'entrée. Pour aller plus vite, des bornes de pré-enregistrement sont installées dans les 25 principaux aéroports, ports et gares de France. Leur usage est ==gratuit et facultatif==, et un policier valide ensuite le dossier. Au passage suivant, une empreinte ou une photo suffit.",
    },
    {
      type: "p",
      texte: "Les données sont gardées ==3 ans== après la dernière sortie (3 ans et 1 jour pour le dossier individuel). Sans sortie enregistrée, elles sont gardées ==5 ans== après la fin du séjour autorisé. Elles sont ensuite effacées automatiquement.",
    },
    {
      type: "h2",
      texte: "Vos proches viennent vous voir : sont-ils concernés ?",
    },
    {
      type: "p",
      texte: "Oui, s'ils viennent d'un pays hors de l'Union européenne pour un court séjour, avec ou sans visa. Leur premier passage prendra donc un peu plus de temps. Prévenez-les, surtout s'ils voyagent avec des enfants ou s'ils sont âgés.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Vérifiez qu'ils repartent avant la fin des 90 jours : l'EES les compte au jour près. Service-public propose une calculatrice officielle.",
        "Préparez l'attestation d'accueil à la mairie si leur visa l'exige : notre [guide de l'attestation d'accueil](/articles/attestation-accueil-inviter-famille-france-2026-mairie-conditions) détaille les conditions.",
        "Suivez aussi ETIAS, l'autorisation de voyage en ligne prévue pour les voyageurs dispensés de visa : voir [notre article sur ETIAS](/articles/etias-autorisation-voyage-france).",
      ],
    },
    {
      type: "h2",
      texte: "Vous avez été enregistré par erreur : que faire ?",
    },
    {
      type: "p",
      texte: "Une erreur au guichet n'est pas anodine. Si l'EES vous croit en court séjour, il compte vos jours et peut vous signaler comme resté trop longtemps. Le bon réflexe se fait en trois temps.",
    },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Sur place**, montrez votre titre de séjour ou votre visa long séjour, et demandez poliment que le passage ne soit pas enregistré dans l'EES.",
        "**Ensuite**, exercez votre droit d'accès et de rectification. Écrivez au ministère de l'Intérieur à l'adresse donnée par service-public : donnees-personnelles-dgef@interieur.gouv.fr. Joignez une copie de votre titre et de votre passeport, et la date, l'heure et le lieu du passage.",
        "**Sans réponse satisfaisante**, adressez une réclamation à la CNIL, l'autorité française qui protège les données personnelles.",
      ],
    },
    {
      type: "p",
      texte: "Gardez aussi les preuves de vos voyages : cartes d'embarquement, billets. Elles servent pour l'EES, et aussi pour votre titre : une longue absence peut peser sur un renouvellement ou sur une carte de résident. Notre article sur [l'absence du territoire](/articles/absence-france-voyage-perte-titre-sejour-duree-maximale-2026) donne les durées à surveiller, et celui sur [les pays où voyager avec un titre de séjour](/articles/voyager-titre-sejour-francais-2026-pays-sans-visa-schengen) la liste des destinations.",
    },
    {
      type: "p",
      texte: "Votre prochaine étape est une carte pluriannuelle ou une carte de résident ? Elle demande désormais un examen civique. [Vérifiez en une minute s'il vous concerne](/eligibilite-examen-civique).",
    },
  ],
  faq: [
    {
      question: "Qu'est-ce que l'EES à l'aéroport ?",
      reponse: "L'EES est le système européen d'entrée/sortie. Aux frontières extérieures de l'espace Schengen, il enregistre les voyageurs étrangers de court séjour : passeport, date et lieu de passage, photo du visage et empreintes. Il remplace le tampon sur le passeport depuis le 10 avril 2026 et compte les 90 jours autorisés sur 180.",
    },
    {
      question: "Faut-il s'enregistrer dans l'EES avec un titre de séjour ?",
      reponse: "Non. Selon le ministère de l'Intérieur et service-public, vous n'êtes pas enregistré si vous avez un visa long séjour. Même chose avec un titre de séjour délivré par la France ou un autre pays de l'espace Schengen. Montrez votre titre avec votre passeport au contrôle. Les travailleurs saisonniers de moins de 3 mois sont une exception.",
    },
    {
      question: "Qui est concerné par l'EES ?",
      reponse: "Les ressortissants de pays hors de l'Union européenne qui viennent dans l'espace Schengen pour un court séjour, 90 jours au plus sur 180, avec ou sans visa. Ne sont pas concernés notamment les citoyens européens, les Suisses, les Norvégiens, et les étrangers qui ont un titre de séjour ou un visa long séjour.",
    },
    {
      question: "Combien de temps sont gardées les données EES ?",
      reponse: "Selon service-public, les fiches d'entrée et de sortie sont gardées 3 ans, et le dossier individuel 3 ans et 1 jour après la dernière sortie. Si aucune sortie n'est enregistrée, les données sont gardées 5 ans après la fin du séjour autorisé. Elles sont ensuite effacées automatiquement.",
    },
  ],
  sources: [
    {
      titre: "Service-public : séjour en France de moins de 3 mois, enregistrement dans le système européen d'entrée/sortie (F39104, vérifiée le 10/04/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39104",
      type: "officiel",
      luLe: "2026-11-30",
    },
    {
      titre: "Ministère de l'Intérieur : tout savoir sur le système d'entrée-sortie (EES) de l'espace Schengen",
      url: "https://www.interieur.gouv.fr/actualites/actualites-du-ministere/tout-savoir-sur-systeme-dentree-sortie-ees-de-lespace-schengen",
      type: "officiel",
      luLe: "2026-11-30",
    },
    {
      titre: "Union européenne, travel-europe.europa.eu : à qui l'EES ne s'applique-t-il pas ? (règlement (UE) 2017/2226, article 2, paragraphe 3)",
      url: "https://travel-europe.europa.eu/ees/whom-does-ees-not-apply_fr",
      type: "officiel",
      luLe: "2026-11-30",
    },
  ],
};

export default article;
