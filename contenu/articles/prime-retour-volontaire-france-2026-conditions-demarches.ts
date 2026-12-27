import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-buzz-generaux-4.ts` et `lib/data/seo-articles.ts`, sans changer d'adresse
 * (`/articles/prime-retour-volontaire-france-2026-conditions-demarches`). Texte d'origine conservé ; seuls les tirets
 * cadratins ont été remplacés. L'image de couverture vient d'Unsplash
 * (licence Unsplash : usage libre, commercial compris) ; ses dimensions sont
 * nominales.
 */
const article: Article = {
  slug: "prime-retour-volontaire-france-2026-conditions-demarches",
  titre: "Prime de retour volontaire 2026 : jusqu'à 2 500 € pour rentrer chez soi, conditions, démarches et pièges à éviter",
  titreSeo: "Prime de retour volontaire 2026 : jusqu'à 2 500 € pour rentrer chez soi, conditions, démarches et pièges à éviter",
  resume: "La France paie jusqu'à 2 500 € + billet d'avion pour les étrangers qui souhaitent rentrer dans leur pays. Mais attention : vous perdez votre titre de séjour, vos droits à retraite et votre ancienneté de résidence. Ce que personne ne vous dit avant de signer.",
  chapo: "La France propose une aide financière pour les étrangers qui souhaitent rentrer dans leur pays d'origine, et la plupart des gens qui pourraient en bénéficier ne le savent pas. Cette aide s'appelle l'**Aide au Retour Volontaire (ARV)**. Dans le cas général, elle va jusqu'à **1 200 € par personne**, et jusqu'à **2 500 €** quand un montant majoré est accordé. Elle est versée aux étrangers en situation irrégulière, le plus souvent après une obligation de quitter le territoire français (OQTF). Ce guide explique exactement qui peut en bénéficier, combien on reçoit vraiment, comment faire la demande, et surtout les conséquences à long terme sur vos droits en France, que beaucoup de gens découvrent trop tard.",
  publieLe: "2026-04-12",
  modifieLe: "2026-04-12",
  minutes: 19,
  theme: "prime retour volontaire France 2026",
  motsCles: [
    "prime retour volontaire France 2026",
    "aide au retour volontaire ARV France",
    "aide retour pays étranger France",
    "OFII aide retour volontaire montant",
    "retour volontaire sans papiers France 2026",
    "aide financière retour pays France",
    "combien prime retour volontaire France",
    "conditions aide retour OFII",
    "demande aide retour volontaire France",
    "conséquences retour volontaire titre séjour",
    "retour volontaire peut-on revenir France",
    "aide réinsertion pays d'origine France",
    "aide retour volontaire famille enfants",
    "OFII programme retour humanitaire",
    "quitter France aide gouvernement 2026",
  ],
  rubrique: "conseils",
  auteur: "Brian B",
  couverture: {
    src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    alt: "",
    largeur: 1200,
    hauteur: 800,
    credit: "Unsplash",
    licence: "licence Unsplash",
    source: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
  },
  blocs: [
    {
      type: "h2",
      texte: "C'est quoi exactement l'Aide au Retour Volontaire (ARV) ?",
      id: "cest-quoi-arv",
    },
    {
      type: "p",
      texte: "L'Aide au Retour Volontaire (ARV) est un programme géré par l'**Office Français de l'Immigration et de l'Intégration (OFII)**. Il a été créé en 1984 et existe depuis plus de 40 ans. Ce n'est pas une expulsion déguisée, c'est une démarche volontaire et indemnisée pour aider les personnes qui souhaitent rentrer chez elles à financer ce retour.",
    },
    { type: "h3", texte: "Pourquoi la France fait ça ?" },
    { type: "p", texte: "L'État a plusieurs raisons :" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Humanitaire** : aider des personnes qui souhaitent rentrer mais n'ont pas les moyens du billet d'avion",
        "**Budgétaire** : un retour volontaire coûte moins cher qu'une expulsion forcée (qui peut coûter 10 000 € par personne selon la Cour des comptes)",
        "**Social** : permettre une réinsertion digne dans le pays d'origine plutôt qu'une expulsion traumatisante",
      ],
    },
    { type: "h3", texte: "Les deux types d'aide" },
    { type: "p", texte: "L'OFII propose deux aides :" },
    { type: "p", texte: "**1. L'aide au retour**" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Pour les étrangers en situation irrégulière qui rentrent dans leur pays d'origine",
        "Préparation du voyage, transport et allocation jusqu'à **1 200 € par personne** dans le cas général",
      ],
    },
    { type: "p", texte: "**2. L'aide à la réinsertion**" },
    {
      type: "liste",
      style: "puces",
      items: [
        "En complément de l'aide au retour, ou seule, sous conditions",
        "Aide sociale jusqu'à **400 € pour une personne seule**, aide à l'emploi ou à la création d'entreprise",
      ],
    },
    {
      type: "encadre",
      texte: "En pratique, dans les médias et dans les conversations, les deux aides sont souvent appelées \"prime de retour volontaire\". Ce guide couvre les deux.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Qui peut en bénéficier ? Les conditions exactes",
      id: "conditions-eligibilite",
    },
    { type: "p", texte: "Voici les règles générales, selon la [fiche officielle de service-public](https://www.service-public.gouv.fr/particuliers/vosdroits/F33974)." },
    { type: "h3", texte: "Conditions générales" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Être majeur** (ou mineur accompagné d'un adulte)",
        "**Résider en France depuis au moins 3 mois consécutifs**",
        "**Ne pas avoir déjà obtenu cette aide** : elle est accordée une seule fois",
        "**Ne pas être ressortissant** de l'Union européenne, de Suisse, d'Andorre, de Monaco, de Saint-Marin ou du Vatican",
        "**Rentrer dans votre pays d'origine** : un autre pays n'est pas accepté",
      ],
    },
    { type: "h3", texte: "Votre situation en France" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Être en **situation irrégulière**",
        "Avoir une **obligation de quitter le territoire français (OQTF)** au moment du départ",
        "Ou venir d'un pays qui a signé avec la France, avant le 5 décembre 2025, un accord prévoyant une aide à la réinsertion",
      ],
    },
    {
      type: "p",
      texte: "**Pays dispensés de visa, Biélorussie et Kosovo :** les montants sont plus bas. L'aide à la réinsertion est refusée si l'OQTF a été notifiée plus de 4 mois avant la validation de la demande.",
    },
    { type: "h3", texte: "Qui est exclu ?" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Les citoyens de l'Union Européenne et de l'Espace Économique Européen",
        "Les personnes qui ont déjà obtenu cette aide",
        "Les personnes sous le coup d'une procédure pénale en France",
        "Certaines nationalités selon les accords bilatéraux en vigueur",
      ],
    },
    { type: "h2", texte: "Combien exactement ? Les montants 2026", id: "montants-2026" },
    {
      type: "p",
      texte: "Voici les montants maximaux publiés par service-public (fiche vérifiée le 18 décembre 2026).",
    },
    { type: "h3", texte: "Allocation de retour, par personne (cas général)" },
    {
      type: "tableau",
      entetes: ["Temps écoulé entre l'OQTF et la validation de la demande", "Montant maximal"],
      lignes: [
        ["1er mois", "**1 200 €**"],
        ["De 2 à 4 mois", "**600 €**"],
        ["Plus de 4 mois", "**400 €**"],
      ],
    },
    {
      type: "encadre",
      texte: "Pour un pays dispensé de visa, la Biélorussie ou le Kosovo, c'est 300 €, puis 150 €, puis 0 €. Les 2 500 € souvent cités sont un montant majoré, que l'OFII peut accorder à la demande du préfet : 2 500 € le 1er mois, puis 800 €, puis 400 €.",
      ton: "bleu",
    },
    { type: "h3", texte: "Aide à la réinsertion sociale" },
    {
      type: "tableau",
      entetes: ["Situation", "Montant maximal"],
      lignes: [
        ["Personne seule", "**400 €**"],
        ["Couple", "**800 €**"],
        ["Enfant mineur à charge", "**300 €**"],
      ],
    },
    { type: "h3", texte: "L'aide à la réinsertion : le vrai bonus méconnu" },
    {
      type: "p",
      texte: "En plus de l'allocation, une **aide à la réinsertion** par l'emploi ou par la création d'entreprise peut être accordée, avec parfois une formation professionnelle. Votre projet doit être économiquement viable.",
    },
    {
      type: "p",
      texte: "Ces aides dépendent de votre pays : demandez à l'OFII ce qui existe pour le vôtre.",
    },
    { type: "h3", texte: "Ce qui est inclus en dehors de l'argent" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Billet d'avion** pris en charge directement par l'OFII (aller simple)",
        "**Transport vers l'aéroport** si nécessaire",
        "**Accompagnement administratif** dans le pays d'origine (via les partenaires locaux de l'OFII)",
      ],
    },
    {
      type: "h2",
      texte: "Comment faire la demande : les étapes concrètes",
      id: "comment-faire-demande",
    },
    { type: "h3", texte: "Étape 1 : Contacter l'OFII" },
    {
      type: "p",
      texte: "La démarche commence toujours par une prise de contact avec l'OFII (Office Français de l'Immigration et de l'Intégration).",
    },
    { type: "p", texte: "**Comment les contacter :**" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Téléphone** : 0 806 000 104 (numéro non surtaxé)",
        "**Email** : via le formulaire sur ofii.fr",
        "**En personne** : l'OFII dispose d'antennes dans toutes les grandes villes (Paris, Lyon, Marseille, Bordeaux, Lille, Toulouse, Strasbourg, Nantes...)",
      ],
    },
    { type: "h3", texte: "Étape 2 : L'entretien d'information" },
    { type: "p", texte: "Un agent OFII vous reçoit en entretien confidentiel pour :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Vérifier votre éligibilité",
        "Vous informer sur les montants auxquels vous avez droit",
        "Vous expliquer les conséquences (notamment sur vos droits futurs, voir section suivante)",
        "Vous remettre un formulaire de demande",
      ],
    },
    {
      type: "encadre",
      texte: "**Cet entretien est confidentiel.** L'OFII ne peut pas utiliser les informations que vous donnez pour initier une procédure d'expulsion. C'est une garantie légale.",
      ton: "bleu",
    },
    { type: "h3", texte: "Étape 3 : Constitution du dossier" },
    { type: "p", texte: "Documents à fournir :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Pièce d'identité ou passeport",
        "Titre de séjour (si vous en avez un)",
        "Justificatif de domicile en France",
        "Actes de naissance des enfants accompagnants",
        "Eventuellement : justificatifs de ressources",
      ],
    },
    { type: "h3", texte: "Étape 4 : La décision et l'organisation du départ" },
    {
      type: "p",
      texte: "L'OFII traite les dossiers en **2 à 4 semaines**. Une fois le dossier accepté :",
    },
    {
      type: "liste",
      style: "numeros",
      items: [
        "L'OFII achète votre billet d'avion",
        "L'allocation est versée **en une seule fois**",
      ],
    },
    {
      type: "encadre",
      texte: "La date de départ est fixée d'un commun accord, vous gardez la maîtrise du calendrier dans des limites raisonnables.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Ce qu'on perd en partant : les conséquences sur vos droits futurs",
      id: "consequences-droits-futurs",
    },
    {
      type: "p",
      texte: "C'est la partie la plus importante et la moins bien communiquée. **Avant de prendre une décision, lisez attentivement cette section.**",
    },
    { type: "h3", texte: "Conséquence 1 : La perte du titre de séjour" },
    {
      type: "p",
      texte: "En partant dans le cadre de l'ARV, vous **remettez votre titre de séjour** à l'OFII. Il est annulé. Vous ne pouvez plus revenir en France avec ce titre.",
    },
    { type: "h3", texte: "Conséquence 2 : Le délai de réadmission" },
    {
      type: "p",
      texte: "Si vous avez bénéficié de l'aide au retour, il existe généralement une **interdiction de retour en France implicite** : dans les faits, si vous revenez en France trop rapidement, votre demande de visa sera refusée et votre demande de titre de séjour sera compliquée.",
    },
    { type: "p", texte: "À savoir aussi :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Vous ne pourrez **pas redemander** l'aide au retour : elle est accordée une seule fois",
        "Une nouvelle demande de visa pour la France sera examinée normalement, mais vos années d'intégration en France ne comptent plus comme \"durée de résidence\"",
      ],
    },
    { type: "h3", texte: "Conséquence 3 : La perte des droits sociaux accumulés" },
    { type: "p", texte: "En partant, vous perdez :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Vos droits à la **retraite française** pour les années cotisées (sauf si une convention bilatérale existe entre la France et votre pays, vérifiez avant de partir)",
        "Votre affiliation à l'**Assurance Maladie** (CPAM)",
        "Vos droits en cours à la **CAF** (APL, allocations familiales)",
        "L'ancienneté que vous aviez accumulée pour une future naturalisation",
      ],
    },
    { type: "h3", texte: "Conséquence 4 : L'impact sur vos enfants" },
    {
      type: "p",
      texte: "Si vos enfants sont **français**, ils peuvent rester en France ou partir avec vous, c'est votre choix. Si vous partez avec un enfant français, vous devrez lui faire établir un passeport français avant le départ et gérer sa scolarisation dans le pays d'origine.",
    },
    {
      type: "p",
      texte: "Si vos enfants sont étrangers comme vous, ils partent avec vous. À leur retour futur en France (pour des études, par exemple), leurs années de scolarisation française seront un atout, mais pas un droit acquis.",
    },
    { type: "h3", texte: "Questions à se poser avant de décider" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Avez-vous des enfants français dont la présence en France vous protégerait en cas de recours OQTF ?",
        "Avez-vous des droits à la retraite française que vous perdriez ?",
        "Existe-t-il une voie de régularisation que vous n'avez pas explorée ?",
        "Votre situation en France est-elle vraiment sans issue, ou est-ce un moment de découragement passager ?",
      ],
    },
    { type: "h2", texte: "Les 5 pièges à éviter", id: "pieges-a-eviter" },
    { type: "h3", texte: "Piège 1 : Confondre l'ARV avec une expulsion" },
    {
      type: "p",
      texte: "L'ARV est **strictement volontaire**. Aucun agent de l'État ne peut vous forcer à signer une demande ARV. Si quelqu'un (préfecture, police, centre de rétention) vous dit que vous \"devez\" signer pour l'ARV, c'est faux ou trompeur. Refusez et demandez à parler à un avocat ou une association.",
    },
    { type: "h3", texte: "Piège 2 : Partir sans vérifier ses droits à la retraite" },
    {
      type: "p",
      texte: "Des dizaines de personnes sont parties avec une prime de retour volontaire sans savoir qu'elles avaient accumulé des droits à retraite en France. Avant de partir, contactez votre **caisse de retraite (CNAV ou MSA)** pour connaître vos droits et les conventions bilatérales applicables.",
    },
    { type: "h3", texte: "Piège 3 : Partir en pensant pouvoir revenir facilement" },
    {
      type: "p",
      texte: "Certains pensent à tort que l'ARV est une \"pause\", qu'ils pourront revenir en France facilement après quelques années. Dans les faits, revenir légalement après une ARV nécessite de reprendre toutes les démarches depuis zéro. Si vous avez des enfants en France, des liens familiaux ou un projet professionnel solide, partez avec un plan précis de retour.",
    },
    { type: "h3", texte: "Piège 4 : Ne pas utiliser l'aide à la réinsertion" },
    {
      type: "p",
      texte: "L'aide à la réinsertion professionnelle est sous-utilisée. Beaucoup de bénéficiaires prennent l'argent et partent sans projet. C'est dommage : un projet professionnel préparé en amont (formation, matériel, local commercial) maximise les chances de réussite dans le pays d'origine.",
    },
    { type: "h3", texte: "Piège 5 : Prendre la décision seul sous pression" },
    {
      type: "p",
      texte: "Recevoir une OQTF ou vivre dans la peur constante d'une expulsion crée une pression psychologique intense. Beaucoup de personnes demandent l'ARV dans un moment de découragement, sans avoir vérifié si elles avaient des recours juridiques. **Avant de signer quoi que ce soit, parlez à une association ou un avocat** : au moins pour être sûr de votre décision.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "L'Aide au Retour Volontaire est un outil qui peut être précieux pour les personnes qui ont pris la décision réfléchie de rentrer dans leur pays d'origine, avec un projet, une famille qui les attend, et la conviction que c'est le bon moment. Elle est beaucoup moins adaptée à ceux qui sont dans un moment de détresse et cherchent une sortie rapide. Les conséquences à long terme, perte du titre de séjour, des droits sociaux accumulés, de l'ancienneté pour une naturalisation, sont réelles et durables. Si vous envisagez l'ARV, prenez le temps de consulter une association spécialisée pour explorer toutes vos options avant de vous décider. Et si vous décidez de partir, utilisez pleinement l'aide à la réinsertion pour vous donner les meilleures chances dans votre pays d'origine.",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Peut-on revenir en France après avoir pris la prime de retour volontaire ?",
      reponse: "Oui, mais pas facilement. Il faut reprendre toutes les démarches de visa depuis le début, depuis votre pays d'origine. Votre ancienneté en France et votre titre de séjour précédent ne comptent plus. L'aide elle-même n'interdit pas de revenir, sauf si votre OQTF est accompagnée d'une interdiction de retour (IRTF), mais en pratique, obtenir un nouveau visa est difficile.",
    },
    {
      question: "La prime de retour volontaire est-elle imposable ?",
      reponse: "Non. L'Aide au Retour Volontaire est exonérée d'impôt sur le revenu. Elle ne génère aucune obligation déclarative fiscale.",
    },
    {
      question: "Peut-on demander l'ARV si on est en cours de procédure de naturalisation ?",
      reponse: "Techniquement oui, mais ce serait contraire à votre intérêt. Une demande de naturalisation en cours est abandonnée dès lors que vous quittez le territoire et remettez votre titre de séjour. Si vous avez un dossier de naturalisation solide, il serait dommage de l'abandonner pour cette prime.",
    },
    {
      question: "Peut-on recevoir la prime et rester en France quelques semaines pour organiser son départ ?",
      reponse: "Oui. L'OFII fixe une date de départ d'un commun accord avec vous. Il y a généralement une période de 2 à 6 semaines pour s'organiser entre la décision et le départ. Vous pouvez continuer à résider légalement en France pendant cette période.",
    },
    {
      question: "L'OFII peut-il dénoncer ma situation à la préfecture si je viens me renseigner et décide de ne pas partir ?",
      reponse: "Non. L'entretien d'information avec l'OFII est confidentiel. Si vous venez vous renseigner et décidez finalement de ne pas partir, l'OFII ne peut pas utiliser ces informations pour initier une procédure contre vous. C'est une garantie légale importante.",
    },
  ],
  sources: [
    {
      titre: "OFII : Programme d'aide au retour",
      url: "https://www.ofii.fr/vos-droits-vos-demarches/retour-dans-votre-pays",
      type: "officiel",
      description: "Programme officiel de l'OFII pour l'aide au retour volontaire",
    },
    {
      titre: "Service-public.fr, Qu'est-ce que l'aide au retour et à la réinsertion ?",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F33974",
      type: "officiel",
      description: "Fiche officielle sur les conditions et montants de l'aide au retour",
      luLe: "2026-12-27",
    },
    {
      titre: "GISTI : Note sur les aides au retour",
      url: "https://www.gisti.org",
      type: "article",
      description: "Analyse critique et juridique des programmes d'aide au retour",
    },
  ],
};

export default article;
