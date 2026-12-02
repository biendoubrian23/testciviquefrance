import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 01/12/2026 (`docs/seo/ROBOT.md`), premier
 * article au format court et visuel.
 * Requêtes visées : « mariage oqtf » et « mariage sous oqtf » (100 à 1 k
 * recherches par mois, + 900 % sur un an), « se marier sous oqtf » et
 * « maire refus mariage » (10 à 100) ; Planificateur de mots clés, France,
 * toutes les langues, mesuré le 01/12/2026. Famille actualité et démarches
 * du moment : le jugement du maire de Béziers, attendu le 01/12/2026, remet
 * la question en tête des recherches.
 * Sources lues le 01/12/2026 : Légifrance (Code civil, art. 175-2, en vigueur
 * depuis le 26/08/2021 ; Code pénal, art. 432-7 (motif des poursuites
 * selon France 3 Occitanie : « discrimination au mariage ») ; CESEDA, art. L. 611-1 et
 * L. 611-3) ; Conseil constitutionnel, décision n° 2003-484 DC
 * (considérants 94 et 95) ; service-public F2209 (vérifiée le 06/11/2026) ;
 * Sénat, question d'actualité n° 0659G et sa réponse (JO Sénat du
 * 22/01/2026).
 * Complété le 02/12/2026 : le jugement du 01/12 (franceinfo, lu le 02/12),
 * l'appel annoncé. Non écrit : le détail
 * des débats de l'Assemblée nationale de juin 2026 (seulement dans la presse).
 */
const article: Article = {
  slug: "mariage-sous-oqtf",
  titre: "Mariage sous OQTF : le maire peut-il refuser ? Ce que la loi permet, et ce que le mariage ne change pas",
  titreSeo: "Mariage sous OQTF : le maire peut-il refuser ?",
  resume: "Se marier sous OQTF est permis en France. Ce que le maire peut faire en cas de doute, et pourquoi le mariage n'annule pas l'OQTF.",
  chapo: "Oui, une personne sous OQTF peut se marier en France : un séjour irrégulier ==n'empêche pas, à lui seul, le mariage==. Le maire ne peut pas refuser pour ce motif. S'il a des doutes sérieux sur le consentement, il saisit le procureur. Mais attention : le mariage ==n'annule pas l'OQTF==.",
  publieLe: "2026-12-01",
  modifieLe: "2026-12-02",
  minutes: 5,
  theme: "Le mariage en France d'une personne étrangère sous OQTF : la liberté du mariage, le rôle du maire et du procureur, les effets sur l'OQTF et le titre de séjour",
  motsCles: [
    "mariage oqtf",
    "mariage sous oqtf",
    "se marier sous oqtf",
    "maire refus mariage",
    "oqtf mariage avec un français",
    "mariage étranger situation irrégulière",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/mariage-sous-oqtf.webp",
    alt: "La façade de l'hôtel de ville d'Épernay, avec ses drapeaux tricolores et le monument aux morts devant l'entrée",
    largeur: 1024,
    hauteur: 683,
    credit: "©HTO3, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/33534994@N00/4970760544",
  },
  blocs: [
    {
      type: "h2",
      texte: "Peut-on se marier en France avec une OQTF ?",
    },
    {
      type: "p",
      texte: "Une OQTF, c'est une ==obligation de quitter le territoire français==. La préfecture, le service de l'État dans le département, demande ainsi à une personne étrangère de partir ([CESEDA, L. 611-1](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772748/)). Le CESEDA est le code qui réunit le droit des étrangers.",
    },
    {
      type: "p",
      texte: "Le mariage reste pourtant possible. Le Conseil constitutionnel l'a jugé en 2003 : un séjour irrégulier ne peut pas, ==à lui seul, empêcher de se marier== ([décision n° 2003-484 DC](https://www.conseil-constitutionnel.fr/decision/2003/2003484DC.htm)). C'est la liberté du mariage. Voici ce que le maire peut faire, et ce qu'il ne peut pas faire :",
    },
    {
      type: "comparaison",
      titre: "Le maire face à un mariage sous OQTF",
      colonnes: [
        {
          titre: "Il peut",
          ton: "vert",
          items: [
            "Auditionner les futurs époux avant le mariage",
            "Saisir le procureur s'il a des **indices sérieux** d'un faux mariage",
            "Retenir le séjour irrégulier comme **un indice parmi d'autres**",
          ],
        },
        {
          titre: "Il ne peut pas",
          ton: "rouge",
          items: [
            "Refuser le mariage pour le **seul** motif de l'OQTF",
            "Traiter le séjour irrégulier comme une preuve de fraude",
            "Décider seul d'une opposition : c'est le rôle du procureur",
          ],
        },
      ],
      legende: "Sources : Code civil, art. 175-2 ; Conseil constitutionnel, décision n° 2003-484 DC, considérants 94 et 95 ; lus le 01/12/2026.",
    },
    {
      type: "h2",
      texte: "Que se passe-t-il si le maire a un doute ?",
    },
    {
      type: "p",
      texte: "Le maire agit ici comme ==officier de l'état civil== : il célèbre les mariages au nom de l'État. S'il craint un mariage sans vrai consentement, il saisit le ==procureur de la République==, le magistrat qui défend la loi devant les tribunaux. La procédure est écrite à l'[article 175-2 du Code civil](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043982422) :",
    },
    {
      type: "etapes",
      titre: "Le doute du maire, étape par étape",
      etapes: [
        { titre: "Le maire saisit le procureur", texte: "Il prévient aussi les futurs époux.", quand: "sans délai" },
        { titre: "Le procureur décide", texte: "Laisser faire le mariage, s'y opposer, ou le suspendre pour enquêter.", quand: "sous 15 jours" },
        { titre: "Le sursis éventuel", texte: "Un mois, renouvelable une fois, par une décision motivée.", quand: "1 mois, 2 au plus" },
        { titre: "La contestation", texte: "Chaque futur époux peut contester le sursis devant le président du tribunal judiciaire.", quand: "jugé en 10 jours" },
      ],
    },
    {
      type: "p",
      texte: "Un maire qui refuse un mariage hors de cette procédure s'expose à des poursuites. Refuser par discrimination ==un droit accordé par la loi== est puni de ==5 ans de prison et 75 000 € d'amende== ([Code pénal, art. 432-7](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026268216)). Selon France 3 Occitanie, c'est le motif des poursuites contre le maire de Béziers.",
    },
    {
      type: "p",
      texte: "Le 1er décembre 2026, le tribunal correctionnel de Montpellier l'a condamné à ==10 000 € d'amende et un an d'inéligibilité==, selon [franceinfo](https://www.franceinfo.fr/faits-divers/justice-proces/le-maire-de-beziers-robert-menard-condamne-a-10-000-euros-d-amende-et-un-an-d-ineligibilite-pour-avoir-refuse-de-celebrer-le-mariage-d-un-etranger-sous-obligation-de-quitter-le-territoire_8309523.html). Il a annoncé faire appel : la décision n'est pas définitive.",
    },
    {
      type: "h2",
      texte: "Le mariage efface-t-il l'OQTF ?",
    },
    {
      type: "p",
      texte: "Non. Le mariage ne donne ==aucun titre de séjour automatique==, et l'OQTF reste en vigueur. Depuis la loi du 26 janvier 2024, seul un mineur est protégé de l'OQTF par principe ([CESEDA, L. 611-3](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049050381)). Testez trois idées que l'on lit souvent :",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec une OQTF, le mariage est interdit en France.",
          vrai: false,
          explication: "Le séjour irrégulier ne peut pas, à lui seul, empêcher un mariage (Conseil constitutionnel, 2003-484 DC).",
        },
        {
          texte: "Une fois marié avec une personne française, l'OQTF disparaît.",
          vrai: false,
          explication: "Le mariage ne l'annule pas. Seule une décision de la préfecture ou d'un tribunal peut la lever.",
        },
        {
          texte: "Un conjoint de Français entré avec un visa court peut, sous conditions, demander une carte de séjour.",
          vrai: true,
          explication: "Service-public F2209 : mariage en France et 6 mois de vie commune en France, pour une carte d'un an.",
        },
      ],
    },
    {
      type: "p",
      texte: "La carte de séjour du conjoint de Français est détaillée dans notre page sur la [carte « vie privée et familiale »](/articles/carte-sejour-vie-privee-et-familiale). Pour contester une OQTF, les délais sont courts : lisez [nos explications sur les recours](/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique). Faites-vous aider tout de suite par un avocat ou une association comme La Cimade.",
    },
    {
      type: "appli",
      titre: "En couple avec une personne française ? L'examen civique viendra avec la carte de plusieurs années",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "La loi va-t-elle changer ?",
    },
    {
      type: "p",
      texte: "Le Sénat a adopté une proposition de loi qui interdirait le mariage d'une personne en situation irrégulière. Le 21 janvier 2026, le garde des Sceaux a indiqué aux sénateurs que l'Assemblée nationale ne l'avait pas votée ([réponse publiée au JO Sénat](https://www.senat.fr/questions/base/2026/qSEQ26010659G.html)). Au 1er décembre 2026, ==rien n'a changé== : l'article 175-2 est le même depuis 2021.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Le mariage est permis, mais il ne règle pas la question du séjour. Pour un cas précis, adressez-vous à un avocat, à une association agréée ou au [Défenseur des droits](/articles/defenseur-des-droits). Outre-mer, les règles de séjour peuvent différer : renseignez-vous auprès de la préfecture ou du haut-commissariat. Le parcours du conjoint de Français, carte par carte, est dans [notre guide de l'examen civique](/articles/examen-civique-conjoint-de-francais).",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Peut-on se marier avec une personne sous OQTF ?",
      reponse: "Oui. En France, le séjour irrégulier ne peut pas, à lui seul, empêcher un mariage : le Conseil constitutionnel l'a jugé en 2003 (décision n° 2003-484 DC). Le mariage se fait à la mairie, comme tout mariage, après la publication des bans.",
    },
    {
      question: "Le maire peut-il refuser un mariage avec un étranger en situation irrégulière ?",
      reponse: "Non, pas pour ce seul motif. S'il a des indices sérieux d'un mariage sans vrai consentement, il saisit le procureur, qui décide sous 15 jours (Code civil, art. 175-2). Un refus discriminatoire peut être puni par l'article 432-7 du Code pénal.",
    },
    {
      question: "Le mariage annule-t-il une OQTF ?",
      reponse: "Non. L'OQTF reste valable après le mariage, et le mariage ne donne pas de titre de séjour automatique. Seule la préfecture ou un tribunal peut la lever. Pour un cas précis, consultez vite un avocat ou une association, car les délais de recours sont courts.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : Code civil, article 175-2 (saisine du procureur, en vigueur depuis le 26/08/2021)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043982422",
      type: "juridique",
      luLe: "2026-12-01",
    },
    {
      titre: "Conseil constitutionnel : décision n° 2003-484 DC du 20 novembre 2003 (considérants 94 et 95, liberté du mariage)",
      url: "https://www.conseil-constitutionnel.fr/decision/2003/2003484DC.htm",
      type: "juridique",
      luLe: "2026-12-01",
    },
    {
      titre: "Légifrance : CESEDA, articles L. 611-1 à L. 611-3 (obligation de quitter le territoire français)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772748/",
      type: "officiel",
      luLe: "2026-12-01",
    },
    {
      titre: "Légifrance : Code pénal, article 432-7 (discrimination par une personne dépositaire de l'autorité publique)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000026268216",
      type: "juridique",
      luLe: "2026-12-01",
    },
    {
      titre: "Service-public : carte de séjour « vie privée et familiale », F2209 (vérifiée le 06/11/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2209",
      type: "officiel",
      luLe: "2026-12-01",
    },
    {
      titre: "Sénat : question d'actualité n° 0659G, « Refus du mariage des étrangers en situation irrégulière », et réponse du garde des Sceaux (JO Sénat du 22/01/2026)",
      url: "https://www.senat.fr/questions/base/2026/qSEQ26010659G.html",
      type: "officiel",
      luLe: "2026-12-01",
    },
    {
      titre: "franceinfo : le maire de Béziers condamné à 10 000 euros d'amende et un an d'inéligibilité (01/12/2026)",
      url: "https://www.franceinfo.fr/faits-divers/justice-proces/le-maire-de-beziers-robert-menard-condamne-a-10-000-euros-d-amende-et-un-an-d-ineligibilite-pour-avoir-refuse-de-celebrer-le-mariage-d-un-etranger-sous-obligation-de-quitter-le-territoire_8309523.html",
      type: "article",
      luLe: "2026-12-02",
    },
    {
      titre: "France 3 Occitanie : le procès du maire de Béziers pour son refus de marier un homme sous OQTF",
      url: "https://france3-regions.franceinfo.fr/occitanie/herault/montpellier/je-savais-les-risques-que-je-prenais-juge-pour-son-refus-de-marier-un-homme-sous-oqtf-robert-menard-assume-son-acte-au-tribunal-soutenu-par-bruno-retailleau-3425739.html",
      type: "article",
      luLe: "2026-12-01",
    },
  ],
};

export default article;
