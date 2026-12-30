import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-buzz-generaux-4.ts` et `lib/data/seo-articles.ts`, sans changer d'adresse
 * (`/articles/travailler-sans-papiers-france-2026-risques-regularisation`). Texte d'origine conservé ; seuls les tirets
 * cadratins ont été remplacés. L'image de couverture vient d'Unsplash
 * (licence Unsplash : usage libre, commercial compris) ; ses dimensions sont
 * nominales.
 */
const article: Article = {
  slug: "travailler-sans-papiers-france-2026-risques-regularisation",
  titre: "Travailler sans papiers en France en 2026 : risques réels pour l'employé et l'employeur, et les 3 façons légales de se régulariser",
  titreSeo: "Travailler sans papiers en France en 2026 : risques réels pour l'employé et l'employeur, et les 3 façons légales de se régulariser",
  resume: "Entre 300 000 et 400 000 étrangers travaillent sans autorisation en France. Amende de 30 000 € par salarié pour l'employeur, OQTF pour l'employé, mais aussi 3 vraies voies légales de régularisation : métiers en tension (loi 2024), ancienneté 10 ans, et procédure via l'employeur.",
  chapo: "En France, on estime entre 300 000 et 400 000 le nombre d'étrangers en situation irrégulière qui travaillent, souvent dans le BTP, la restauration, l'agriculture ou les services à la personne. Ce n'est pas un sujet que les gens osent chercher ouvertement, mais c'est une réalité qui touche des centaines de milliers de familles. Ce guide ne juge pas. Il expose les **risques réels** : ceux qu'on minimise trop souvent, pour l'employé comme pour l'employeur, et surtout il détaille les **3 voies légales qui permettent de se régulariser par le travail** en 2026. Parce que rester dans l'ombre n'est jamais une solution durable.",
  publieLe: "2026-04-12",
  modifieLe: "2026-04-12",
  minutes: 22,
  theme: "travailler sans papiers France 2026",
  motsCles: [
    "travailler sans papiers France 2026",
    "travail sans titre de séjour France",
    "risques travail clandestin France",
    "régularisation par le travail France 2026",
    "métiers en tension régularisation sans papiers",
    "régularisation sans papiers 10 ans France",
    "employeur étranger sans papiers risques",
    "circulaire Valls régularisation travail",
    "DREETS inspection du travail sans papiers",
    "régularisation exceptionnelle travail France",
    "sans-papiers travailler légalement France",
    "régulariser situation France par travail",
    "travail non déclaré étranger France",
    "OQTF travail sans papiers",
    "régularisation humanitaire France 2026",
  ],
  rubrique: "cadre-legal",
  auteur: "Brian B",
  couverture: {
    src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    alt: "",
    largeur: 1200,
    hauteur: 800,
    credit: "Unsplash",
    licence: "licence Unsplash",
    source: "https://images.unsplash.com/photo-1504307651254-35680f356dfd",
  },
  blocs: [
    { type: "h2", texte: "La réalité du travail sans papiers en France", id: "realite-chiffree" },
    {
      type: "p",
      texte: "Le travail sans autorisation concerne principalement cinq secteurs : **BTP** (25 %), **restauration et hôtellerie** (20 %), **agriculture** (15 %), **services à la personne** (15 %), et **nettoyage industriel** (10 %). Ce sont des secteurs qui recrutent en sous-main, souvent parce que personne d'autre ne veut faire ces emplois aux conditions proposées.",
    },
    {
      type: "p",
      texte: "Travailler sans papiers crée une situation paradoxale : vous payez des cotisations sociales (via une fausse identité ou un numéro de sécu provisoire), vous contribuez à l'économie française, et pourtant vous n'avez aucune protection. Vous ne pouvez pas aller aux urgences sans craindre un signalement, vous ne pouvez pas porter plainte si votre employeur vous vole, et vous vivez dans la peur constante d'un contrôle.",
    },
    { type: "h3", texte: "Ce que dit la loi (en clair)" },
    {
      type: "p",
      texte: "Le travail sans autorisation est défini par l'article **L. 8251-1 du Code du travail**. Il se distingue du travail non déclaré (travail au noir) : un étranger peut travailler \"au noir\" (sans déclaration) **ET** sans titre de séjour, les deux infractions s'accumulent.",
    },
    { type: "p", texte: "La loi distingue :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**L'employeur** qui emploie un étranger sans titre valide → infraction pénale grave",
        "**L'étranger** qui travaille sans autorisation → infraction administrative entraînant l'éloignement",
      ],
    },
    {
      type: "p",
      texte: "Ce qui est important : **l'étranger qui travaille sans papiers n'est pas condamné pénalement pour le simple fait de travailler**. La sanction principale reste l'OQTF (obligation de quitter le territoire), pas la prison.",
    },
    { type: "h2", texte: "Les risques réels pour l'employé sans papiers", id: "risques-employe" },
    { type: "h3", texte: "Risque n°1 : L'OQTF immédiate" },
    {
      type: "p",
      texte: "Si vous êtes contrôlé sur votre lieu de travail (ou dans la rue), l'absence de titre de séjour valide peut aboutir à une **obligation de quitter le territoire français (OQTF)**. Le délai de départ volontaire est de **30 jours**, ou aucun dans certains cas ([service-public, F18362](https://www.service-public.gouv.fr/particuliers/vosdroits/F18362)).",
    },
    { type: "h3", texte: "Risque n°2 : L'interdiction de retour sur le territoire français (IRTF)" },
    {
      type: "p",
      texte: "Une OQTF peut être assortie d'une **interdiction de retour** de 1 à 3 ans. Cela signifie que vous ne pouvez plus demander de visa pour la France pendant cette période, même pour rendre visite à vos enfants.",
    },
    { type: "h3", texte: "Risque n°3 : L'exploitation sans recours" },
    {
      type: "p",
      texte: "C'est le risque le plus méconnu et le plus grave au quotidien. Sans contrat légal, vous n'avez **aucun recours effectif** si :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "Votre employeur ne vous paie pas (ou vous paie en dessous du SMIC)",
        "Vous avez un accident du travail (pas de prise en charge AT/MP)",
        "Vous êtes licencié sans préavis ni indemnités",
        "Votre employeur vous dénonce à la police pour se débarrasser de vous",
      ],
    },
    {
      type: "p",
      texte: "Théoriquement, la loi protège même les travailleurs sans papiers (salaires dus, dommages-intérêts). En pratique, saisir les prud'hommes expose à un risque d'interpellation.",
    },
    { type: "h3", texte: "Risque n°4 : Le blocage du dossier de régularisation futur" },
    {
      type: "p",
      texte: "Si vous êtes contrôlé et enregistré dans le fichier de police comme étant en situation irrégulière, cela **complique significativement** toute demande de titre de séjour future, même si vous remplissez les conditions. La préfecture peut opposer votre passé d'irrégularité.",
    },
    { type: "h3", texte: "Ce que vous avez quand même comme droits" },
    { type: "p", texte: "Même sans papiers, vous bénéficiez de :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "L'**aide médicale d'État (AME)** pour les soins urgents",
        "La **protection contre les violences** (vous pouvez porter plainte)",
        "Le droit à l'**instruction pour vos enfants**",
        "Le droit de **recevoir les salaires dus** (même en situation irrégulière, l'employeur vous doit ce qu'il vous doit)",
      ],
    },
    { type: "h2", texte: "Les risques réels pour l'employeur", id: "risques-employeur" },
    {
      type: "p",
      texte: "L'employeur qui recrute un étranger sans titre de travail valide prend des risques **considérables** : souvent sous-estimés.",
    },
    { type: "h3", texte: "Les sanctions pénales (article L. 8256-2 du Code du travail)" },
    {
      type: "tableau",
      entetes: ["Infraction", "Amende", "Prison"],
      lignes: [
        ["Emploi d'un étranger sans autorisation", "**30 000 € par salarié** concerné", "5 ans"],
        ["Même infraction en bande organisée", "**200 000 €**", "10 ans"],
        ["Recours, en le sachant, à un employeur de personnes sans autorisation", "30 000 € par salarié", "5 ans"],
      ],
    },
    { type: "h3", texte: "Les sanctions administratives" },
    { type: "p", texte: "En plus du pénal, l'employeur peut se voir :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Exclu des marchés publics** pendant 5 ans",
        "**Contraint de rembourser** les aides publiques perçues au cours de l'année précédente",
        "**Condamné à une amende administrative** de 21 950 € au plus par salarié ([service-public, F33886](https://www.service-public.gouv.fr/particuliers/vosdroits/F33886))",
        "Soumis à une **fermeture administrative** de son établissement (3 mois au plus)",
      ],
    },
    { type: "h3", texte: "Le devoir de vigilance : ce que la loi exige" },
    {
      type: "p",
      texte: "Depuis 2012, tout employeur doit **vérifier l'authenticité des titres de séjour** avant l'embauche en demandant une attestation à la préfecture (service gratuit disponible sur le site du ministère de l'Intérieur). Cette vérification le protège en cas de faux documents.",
    },
    { type: "h3", texte: "Qui contrôle ?" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**L'inspection du travail (DREETS)** : contrôles sur chantiers, restaurants, entrepôts",
        "**La police aux frontières (PAF)** : contrôles dans les entreprises sur dénonciation",
        "**L'URSSAF** : croisements de fichiers pour détecter les cotisations incohérentes",
        "**La douane** : sur les sites logistiques et agricoles",
      ],
    },
    {
      type: "h2",
      texte: "Voie légale n°1 : La régularisation par les métiers en tension",
      id: "voie-1-metiers-tension",
    },
    {
      type: "p",
      texte: "La loi du 26 janvier 2024 a créé une régularisation pour les personnes qui travaillent dans un **métier en tension**, c'est-à-dire un métier où les employeurs peinent à recruter. Elle s'applique **jusqu'au 31 décembre 2026**. Notre article sur [les métiers en tension](/articles/regularisation-metiers-en-tension) explique ce qui reste possible après.",
    },
    { type: "h3", texte: "Les conditions à remplir" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Résider en France depuis au moins 3 ans** (calculé à la date du dépôt de la demande)",
        "**Travailler ou avoir travaillé** dans un secteur figurant sur la liste des métiers en tension",
        "**Justifier de 12 mois de travail** (continus ou non) dans les 24 derniers mois",
        "**Avoir un employeur prêt à régulariser** la relation (contrat à durée déterminée ou indéterminée)",
        "Ne pas représenter une menace pour l'ordre public",
      ],
    },
    { type: "h3", texte: "Les secteurs en tension éligibles (liste principale 2026)" },
    {
      type: "tableau",
      entetes: ["Secteur", "Métiers principaux"],
      lignes: [
        ["BTP", "Maçon, plombier, électricien, carreleur, couvreur, peintre en bâtiment"],
        ["Hôtellerie-restauration", "Cuisinier, plongeur, serveur, agent de nettoyage hôtelier"],
        ["Agriculture", "Saisonnier agricole, ouvrier de culture maraîchère"],
        ["Transport", "Conducteur de poids lourd, chauffeur livreur"],
        ["Santé/médico-social", "Aide-soignant, auxiliaire de vie, agent de service hospitalier"],
        ["Industrie", "Opérateur de production, soudeur, technicien de maintenance"],
      ],
    },
    { type: "h3", texte: "Le titre délivré" },
    {
      type: "p",
      texte: "Si votre dossier est accepté : un **titre de séjour \"travailleur temporaire\"** ou **\"salarié\"** valable **1 an**, renouvelable. À terme, ce titre peut évoluer vers une carte pluriannuelle.",
    },
    { type: "h3", texte: "Comment déposer le dossier" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "Rassemblez vos **preuves de travail** (bulletins de paie, contrats, attestations employeur, virements bancaires)",
        "Constituez vos **preuves de résidence** depuis 3 ans (quittances, factures, attestations diverses)",
        "Obtenez une **lettre de soutien de votre employeur** actuel",
        "Déposez via l'ANEF ou en préfecture selon votre département (certaines préfectures ont des guichets dédiés)",
      ],
    },
    {
      type: "encadre",
      texte: "**Important** : Depuis la loi immigration 2024, cette procédure est **codifiée à l'article L. 435-4 du CESEDA**. Ce n'est pas un droit automatique : la préfecture décide au cas par cas.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Voie légale n°2 : La régularisation par ancienneté (10 ans de résidence)",
      id: "voie-2-anciennete",
    },
    {
      type: "p",
      texte: "Si vous ne travaillez pas dans un secteur en tension, ou si vous n'avez pas d'employeur qui accepte de régulariser, la deuxième voie repose sur votre **durée de présence en France**.",
    },
    { type: "h3", texte: "La procédure \"vie privée et familiale\" après 10 ans" },
    {
      type: "p",
      texte: "L'article **L. 423-23 du CESEDA** permet de demander un titre de séjour \"vie privée et familiale\" si vous justifiez d'une **résidence habituelle en France depuis plus de 10 ans**.",
    },
    { type: "p", texte: "**Conditions :**" },
    {
      type: "liste",
      style: "puces",
      items: [
        "10 ans de résidence effective en France (pas nécessairement continue, mais sans absence longue)",
        "Absence de menace pour l'ordre public",
        "Preuves de liens stables avec la France (famille, travail, scolarité des enfants, logement)",
      ],
    },
    { type: "p", texte: "**Ce que le préfet regarde :**" },
    {
      type: "liste",
      style: "puces",
      items: [
        "L'intensité de vos liens avec la France vs. les liens avec votre pays d'origine",
        "L'intégration (langue, scolarité des enfants, participation à la vie sociale)",
        "Les raisons de votre irrégularité (arrivée légale puis expiration du titre vs. entrée clandestine)",
      ],
    },
    { type: "h3", texte: "La procédure via les liens familiaux forts" },
    {
      type: "p",
      texte: "Même avant 10 ans, des liens familiaux particuliers peuvent justifier une régularisation :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Parent d'un enfant français** (né en France ou naturalisé) → titre \"parent d'enfant français\"",
        "**Conjoint de Français** (mariage de plus de 4 ans pour la nationalité, mais titre de séjour possible plus tôt)",
        "**Enfants scolarisés depuis plus de 3 ans** en France → argument fort dans le cadre d'une demande humanitaire",
      ],
    },
    { type: "h3", texte: "Le rôle du préfet : pouvoir discrétionnaire" },
    {
      type: "p",
      texte: "Comme la voie des métiers en tension, cette voie repose sur le **pouvoir discrétionnaire du préfet**. Cela signifie que deux dossiers identiques peuvent aboutir à des résultats différents selon la préfecture. D'où l'importance :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "De soigner la présentation du dossier",
        "De faire appel à une association spécialisée (GISTI, La Cimade, France Terre d'Asile)",
        "De joindre des lettres de soutien (mairie, école, employeur, voisins)",
      ],
    },
    {
      type: "h2",
      texte: "Voie légale n°3 : La régularisation via l'employeur (procédure d'introduction)",
      id: "voie-3-employeur",
    },
    {
      type: "p",
      texte: "La troisième voie est la moins connue et pourtant l'une des plus solides : elle repose sur votre **employeur actuel** qui initie lui-même la démarche de régularisation.",
    },
    { type: "h3", texte: "Comment ça fonctionne" },
    {
      type: "p",
      texte: "L'employeur fait une demande d'**introduction de travailleur étranger** auprès de la DREETS (Direction régionale de l'économie, de l'emploi, du travail et des solidarités). Il doit démontrer qu'il ne peut pas trouver de travailleur français ou européen pour le poste.",
    },
    { type: "p", texte: "**Les étapes :**" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "L'employeur publie une offre d'emploi sur France Travail (ex-Pôle Emploi) pendant **3 semaines minimum** : et constate l'absence de candidats locaux",
        "Il dépose une **demande d'autorisation de travail** à la DREETS",
        "La DREETS instruit le dossier (vérification du poste, des conditions de rémunération, de la situation du marché du travail)",
        "En cas d'accord, l'étranger peut régulariser sa situation administrative auprès de la préfecture",
      ],
    },
    { type: "h3", texte: "Pourquoi certains employeurs font cette démarche" },
    {
      type: "p",
      texte: "Dans les secteurs en forte tension (BTP, restauration, agricole), certains employeurs préfèrent régulariser un salarié fiable qu'ils connaissent depuis des années plutôt que de recruter quelqu'un d'inconnu. C'est aussi dans leur intérêt : ils évitent les risques pénaux tout en conservant leur employé.",
    },
    { type: "h3", texte: "Ce que vous pouvez proposer à votre employeur" },
    { type: "p", texte: "Si votre employeur hésite, vous pouvez :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Lui montrer que la démarche est **gratuite** pour lui (seul l'étranger paie des taxes OFII)",
        "Lui expliquer que la **procédure en ligne via ANEF-Pro** est simplifiée depuis 2023",
        "Lui indiquer qu'il peut se faire accompagner par son **expert-comptable ou son avocat**",
        "Rappeler que **son risque pénal est réel** s'il continue à vous employer sans titre valide",
      ],
    },
    { type: "h3", texte: "Le délai et le coût" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Délai de traitement DREETS : **2 à 4 mois** selon les régions",
        "Taxes OFII à la charge de l'étranger : de **58 € à 580 €** selon le salaire",
        "Titre délivré : **carte de séjour salarié** 1 an, renouvelable",
      ],
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Travailler sans papiers n'est pas une situation stable, c'est une situation de vulnérabilité permanente. Les risques pour l'employé vont bien au-delà de l'expulsion : c'est l'exploitation sans recours, l'accident du travail sans indemnisation, la retraite sans cotisations. Les trois voies présentées dans cet article sont réelles et accessibles : les métiers en tension (codifiés dans la loi depuis 2024), l'ancienneté de résidence, et la démarche via l'employeur. Si vous êtes dans cette situation, la première chose à faire est de **contacter une association spécialisée** : La Cimade, le GISTI, ou France Terre d'Asile proposent des consultations gratuites et confidentielles. Votre dossier mérite d'être étudié sérieusement, beaucoup de personnes pensent ne pas remplir les conditions alors qu'elles le font.",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Peut-on être arrêté sur son lieu de travail et expulsé le jour même ?",
      reponse: "Non. Même lors d'un contrôle, vous avez le droit d'être entendu, de contacter un avocat ou une association. Une OQTF donne en général 30 jours pour partir, parfois aucun délai. Un recours est possible devant le tribunal administratif, dans un délai court écrit sur la décision.",
    },
    {
      question: "Mon employeur peut-il me dénoncer à la police pour se débarrasser de moi ?",
      reponse: "Oui, cela arrive. C'est une pratique illégale si elle vise à éviter de vous payer. En cas de licenciement abusif couplé à une dénonciation, vous pouvez saisir les prud'hommes. Le tribunal peut condamner l'employeur même si vous êtes en situation irrégulière.",
    },
    {
      question: "Si je me régularise, ma période de travail sans papiers sera-t-elle comptabilisée pour la retraite ?",
      reponse: "Non, les cotisations versées sous une fausse identité ne sont pas récupérables pour le calcul de la retraite. En revanche, une fois régularisé, toutes vos cotisations futures comptent normalement.",
    },
    {
      question: "La circulaire métiers en tension s'applique-t-elle dans tous les départements ?",
      reponse: "Oui, la loi immigration 2024 (article L. 435-4 CESEDA) la rend applicable sur tout le territoire. Cependant, certaines préfectures sont plus restrictives que d'autres dans l'interprétation. Le recours à une association ou un avocat augmente significativement les chances.",
    },
    {
      question: "Combien de temps faut-il pour obtenir un titre de séjour via la voie métiers en tension ?",
      reponse: "Entre 3 et 8 mois en moyenne selon la préfecture. Certaines préfectures (Paris, Île-de-France) sont plus lentes. Durant cette période, le récépissé de demande vous autorise à travailler légalement.",
    },
  ],
  sources: [
    {
      titre: "Article L. 435-4 CESEDA, Régularisation par le travail",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049044146",
      type: "juridique",
      description: "Base légale de la régularisation par les métiers en tension (loi immigration 2024)",
    },
    {
      titre: "Article L. 8256-2 du Code du travail, Sanctions employeur",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049049561",
      type: "juridique",
      description: "Sanctions pénales pour l'emploi d'étrangers sans autorisation de travail",
    },
    {
      titre: "La Cimade : Aide juridique gratuite",
      url: "https://www.lacimade.org",
      type: "officiel",
      description: "Association d'aide aux étrangers proposant des consultations juridiques gratuites",
    },
    {
      titre: "GISTI : Groupe d'Information et de Soutien des Immigrés",
      url: "https://www.gisti.org",
      type: "officiel",
      description: "Ressources juridiques et accompagnement pour les étrangers en France",
    },
  ],
};

export default article;
