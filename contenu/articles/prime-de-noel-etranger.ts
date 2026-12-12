import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 12/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0289 et 0290
 * des 11 et 12/12 : aucun texte sur nos sujets). Famille actualité et
 * démarches du moment (1 sur les dix dernières une fois `mariage-sous-oqtf`
 * sortie) : une échéance officielle à trois jours, le versement du 15 décembre.
 * Requête visée : « prime de noël » (10 k à 100 k recherches par mois,
 * + 9 900 % sur trois mois), « prime de noël 2026 » et « prime de noël rsa »
 * (1 k à 10 k) ; Planificateur de mots clés, France, mesure du 12/12/2026
 * (`docs/seo/VOLUMES.md`). Angle : la personne étrangère qui ne sait pas si
 * son titre de séjour ouvre ce droit.
 * Sources lues le 12/12/2026 : info.gouv.fr (page du 07/12/2026), caf.fr
 * (« Sous réserve de la parution du décret »), France Travail, service-public
 * F1325 (encore sur 2025), F19778 et F12484 (vérifiées le 01/04/2026), code de
 * l'action sociale et des familles L. 262-4 et L. 262-5 (Légifrance).
 * ⚠️ Le décret de 2026 n'était pas repéré au Journal officiel au 12/12 : à
 * ajouter aux sources dès sa parution.
 */
const article: Article = {
  slug: "prime-de-noel-etranger",
  titre: "Prime de Noël 2026 : y avez-vous droit si vous êtes étranger ?",
  titreSeo: "Prime de Noël 2026 : étranger, y avez-vous droit ?",
  resume: "Prime de Noël 2026 : versée à partir du 15 décembre avec le RSA, l'ASS ou l'AER, sans démarche. Les conditions de titre de séjour et les montants.",
  chapo: "Oui, un étranger peut recevoir la prime de Noël. ==Ce n'est pas votre nationalité qui compte, c'est l'aide que vous touchez== : le RSA, l'ASS ou l'AER, en novembre ou en décembre 2026. Le versement est annoncé à partir du 15 décembre 2026. Il est automatique.",
  publieLe: "2026-12-12",
  modifieLe: "2026-12-12",
  minutes: 4,
  theme: "La prime de Noël 2026 pour les personnes étrangères : les aides qui l'ouvrent (RSA, ASS, AER), les conditions de titre de séjour pour le RSA, les montants, la date de versement",
  motsCles: [
    "prime de noël",
    "prime de noël 2026",
    "prime de noël rsa",
    "prime de noël étranger",
    "prime de noël titre de séjour",
    "rsa étranger",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/prime-noel-strasbourg.webp",
    alt: "Rue de Strasbourg la nuit en décembre, avec une grande arche lumineuse et des façades éclairées",
    largeur: 1200,
    hauteur: 900,
    credit: "Arnaud 25, via Wikimedia Commons",
    licence: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:March%C3%A9_de_No%C3%ABl_(Strasbourg).jpg",
    position: "50% 40%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la prime de Noël ?",
    },
    {
      type: "p",
      texte: "C'est une aide de l'État, versée une fois par an et par foyer. Elle va aux personnes qui touchent déjà l'une de ces trois aides ([info.gouv.fr, 7 décembre 2026](https://www.info.gouv.fr/actualite/prime-de-noel-2026-montant-date-de-versement-et-beneficiaires)) :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "le **RSA** (revenu de solidarité active), un revenu minimum versé par la Caf ou la MSA ;",
        "l'**ASS** (allocation de solidarité spécifique), versée par France Travail après la fin du chômage ;",
        "l'**AER** (allocation équivalent retraite), versée par France Travail.",
      ],
    },
    {
      type: "frise",
      titre: "Quand la prime arrive-t-elle ?",
      dates: [
        { date: "Novembre 2026", texte: "Vous touchez le RSA, l'ASS ou l'AER pour ce mois." },
        { date: "15 décembre 2026", texte: "Début des versements pour vous.", fort: true },
        { date: "Janvier 2027", texte: "Début des versements si votre droit a commencé en décembre." },
      ],
    },
    {
      type: "p",
      texte: "Ces dates sont officielles. Mais la [Caf](https://caf.fr/allocataires/actualites/actualites-nationales/prime-de-noel) ajoutait encore, le 12 décembre, « sous réserve de la parution du décret », le texte du gouvernement qui fixe la prime chaque année.",
    },
    {
      type: "h2",
      texte: "Étranger : quels papiers faut-il avoir ?",
    },
    {
      type: "p",
      texte: "Les pages officielles ne citent aucun titre de séjour spécial pour la prime. La condition se trouve avant, dans le RSA. Le titre de séjour est le document qui vous autorise à vivre en France. Voici la règle pour un étranger hors Union européenne, à partir de 25 ans ou avec un enfant à charge :",
    },
    {
      type: "comparaison",
      titre: "Le RSA selon votre titre",
      colonnes: [
        { titre: "Sans attendre 5 ans", ton: "vert", items: ["Carte de résident (valable 10 ans), ou titre équivalent.", "Statut de réfugié ou d'apatride (sans nationalité).", "Protection subsidiaire.", "Nationalité algérienne, selon F19778."] },
        { titre: "Après 5 ans", ton: "ambre", items: ["Les autres titres de séjour.", "Ils doivent vous **autoriser à travailler** depuis au moins 5 ans."] },
        { titre: "Pas de RSA", ton: "rouge", items: ["Sans titre de séjour.", "Étudiant ou stagiaire non rémunéré, sauf parent isolé, sous conditions."] },
      ],
      legende: "Sources : service-public F19778 et article L. 262-4 du code de l'action sociale et des familles, lus le 12/12/2026.",
    },
    {
      type: "p",
      texte: "Les citoyens européens suivent d'autres règles ([F19778](https://www.service-public.gouv.fr/particuliers/vosdroits/F19778)). Pour l'ASS, il faut surtout avoir travaillé 5 ans sur les 10 dernières années et avoir épuisé son chômage ([F12484](https://www.service-public.gouv.fr/particuliers/vosdroits/F12484)).",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Il faut être français pour toucher la prime de Noël.",
          vrai: false,
          explication: "La prime suit l'aide reçue. Un étranger qui touche le RSA, l'ASS ou l'AER est concerné.",
        },
        {
          texte: "Il faut remplir un dossier avant le 15 décembre.",
          vrai: false,
          explication: "« Le versement est automatique » : aucune démarche n'est demandée (info.gouv.fr).",
        },
        {
          texte: "La prime de Noël est imposable.",
          vrai: false,
          explication: "Elle n'est pas imposable : vous n'avez pas à la déclarer aux impôts (caf.fr).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Combien allez-vous recevoir ?",
    },
    {
      type: "p",
      texte: "Avec le RSA, le montant dépend de votre foyer. Avec l'ASS ou l'AER seules, il est fixe : 152,45 €. À Mayotte, les montants sont plus bas : 76,23 € pour une personne seule ([caf.fr](https://caf.fr/allocataires/actualites/actualites-nationales/prime-de-noel)).",
    },
    {
      type: "tableau",
      entetes: ["Enfants à charge", "Personne seule", "Couple"],
      lignes: [
        ["Aucun", "152,45 €", "228,68 €"],
        ["1 enfant", "228,68 €", "274,41 €"],
        ["2 enfants", "274,41 €", "320,15 €"],
        ["3 enfants", "335,39 €", "381,13 €"],
        ["4 enfants", "396,37 €", "442,11 €"],
        ["Par enfant en plus", "60,98 €", "60,98 €"],
      ],
      legende: "RSA, métropole et départements d'outre-mer sauf Mayotte. Source : caf.fr, lu le 12/12/2026.",
    },
    {
      type: "p",
      texte: "Vous vivez en couple ? Pour compter dans votre RSA, votre conjoint doit remplir lui aussi la condition de titre de séjour ([article L. 262-5](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006157612/)).",
    },
    {
      type: "h2",
      texte: "Que faire si la prime n'arrive pas ?",
    },
    {
      type: "etapes",
      titre: "À vérifier, dans l'ordre",
      etapes: [
        { titre: "Vos coordonnées", texte: "Votre compte bancaire et votre situation familiale sont-ils à jour dans votre espace Caf ?", quand: "dès maintenant" },
        { titre: "Votre droit", texte: "Aviez-vous bien le RSA, l'ASS ou l'AER en novembre ou en décembre ?" },
        { titre: "Votre organisme", texte: "Écrivez à la Caf ou à la MSA (RSA), ou à France Travail (ASS, AER).", quand: "si rien n'arrive" },
      ],
    },
    {
      type: "encadre",
      titre: "Attention aux faux messages",
      texte: "La prime arrive ==sans démarche==. Méfiez-vous d'un SMS ou d'un site qui demande votre carte bancaire pour la « débloquer ». Voici [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef).",
      ton: "ambre",
    },
    {
      type: "appli",
      titre: "Vous visez la carte de résident ? Préparez l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et les autres aides ?",
    },
    {
      type: "p",
      texte: "Chaque aide a sa propre règle. Lisez notre guide des [aides sociales pour les étrangers](/articles/aides-sociales-etrangers-france-2026-caf-rsa-apl-prime-activite), celui des [allocations familiales](/articles/allocations-familiales-etrangers-delai-un-an) et la page sur [l'examen civique pour la carte de résident](/articles/examen-civique-carte-de-resident) (un titre de 10 ans). Pour votre cas personnel, un conseiller [France Services](/articles/france-services) peut vous aider.",
    },
  ],
  faq: [
    {
      question: "Qui a le droit à la prime de Noël 2026 ?",
      reponse: "Les personnes qui touchent le RSA, l'ASS ou l'AER en novembre ou en décembre 2026, quelle que soit leur nationalité. Pour avoir le RSA, un étranger hors Union européenne doit en général avoir depuis 5 ans un titre de séjour qui permet de travailler, ou une carte de résident.",
    },
    {
      question: "Quand la prime de Noël 2026 est-elle versée ?",
      reponse: "À partir du 15 décembre 2026 si vous touchiez le RSA, l'ASS ou l'AER en novembre. À partir de janvier 2027 si votre droit a commencé en décembre. Le virement peut prendre quelques jours selon votre banque. La Caf précise : sous réserve de la parution du décret.",
    },
    {
      question: "Faut-il demander la prime de Noël à la Caf ?",
      reponse: "Non, il n'y a aucune démarche à faire. La Caf, la MSA ou France Travail la versent automatiquement. Vérifiez seulement que votre compte bancaire et votre situation familiale sont à jour dans votre espace personnel.",
    },
  ],
  sources: [
    {
      titre: "Info.gouv.fr (gouvernement) : Prime de Noël 2026, montant, date de versement et bénéficiaires (publié le 07/12/2026)",
      url: "https://www.info.gouv.fr/actualite/prime-de-noel-2026-montant-date-de-versement-et-beneficiaires",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Caf : Prime de Noël 2026, tout savoir (montants en métropole, dans les DOM et à Mayotte)",
      url: "https://caf.fr/allocataires/actualites/actualites-nationales/prime-de-noel",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "France Travail : Aide exceptionnelle de fin d'année dite « prime de Noël » (ASS et AER)",
      url: "https://www.francetravail.fr/candidat/mes-droits-aux-aides-et-allocati/aides-financieres-et-autres-allo/aide-exceptionnelle-de-fin-danne.html",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Service-public : RSA, demandeur de 25 ans et plus (F19778, vérifiée le 01/04/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19778",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Service-public : Allocation de solidarité spécifique (F12484, vérifiée le 01/04/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12484",
      type: "officiel",
      luLe: "2026-12-12",
    },
    {
      titre: "Légifrance : code de l'action sociale et des familles, articles L. 262-4 et L. 262-5 (conditions du RSA)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074069/LEGISCTA000006157612/",
      type: "juridique",
      luLe: "2026-12-12",
    },
  ],
};

export default article;
