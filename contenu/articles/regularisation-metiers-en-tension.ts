import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 21/10/2026 (`docs/seo/ROBOT.md`).
 * Requêtes visées : « métiers en tension » et « admission exceptionnelle au
 * séjour » (1 k à 10 k recherches par mois chacune, Planificateur de mots
 * clés, 21/10/2026). L'article L. 435-4 du CESEDA, lu sur Légifrance le
 * 21/10/2026, est « en vigueur du 28 janvier 2024 au 31 décembre 2026 » :
 * aucune version plus récente n'y figure à cette date.
 * Mis à jour le 30/12/2026, veille de l'échéance : L. 435-4 relu sur Légifrance
 * (« applicables jusqu'au 31 décembre 2026 », III de l'article 27 de la loi
 * n° 2024-42), F16053, A18881, rapport n° 117 du Sénat (28/10/2026) et rejet de
 * la proposition de loi par le Sénat (05/11/2026). Aucun texte de prolongation
 * au Journal officiel du 30/12/2026.
 */
const article: Article = {
  slug: "regularisation-metiers-en-tension",
  titre: "Métiers en tension : la régularisation spéciale a pris fin le 31 décembre 2026. Quelle voie reste ouverte ?",
  titreSeo: "Métiers en tension : que faire après fin 2026 ?",
  resume: "La régularisation par un métier en tension (CESEDA L. 435-4) a pris fin le 31 décembre 2026. Ce qui reste possible en 2027, et le dossier à préparer.",
  chapo: "La régularisation spéciale des métiers en tension ==a pris fin le 31 décembre 2026==. Au 1er janvier 2027, aucun texte publié ne la prolonge. Une voie reste ouverte pour travailler avec des papiers : la régularisation « cas général », décidée au cas par cas par la préfecture.",
  publieLe: "2026-10-21",
  modifieLe: "2027-01-01",
  minutes: 8,
  theme: "régularisation métiers en tension",
  motsCles: [
    "métiers en tension",
    "régularisation métier en tension",
    "admission exceptionnelle au séjour",
    "régularisation par le travail",
    "titre de séjour métier en tension",
    "liste des métiers en tension 2026",
    "L435-4 CESEDA",
    "métiers en tension 31 décembre 2026",
    "métiers en tension 2027",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/regularisation-metiers-en-tension.webp",
    alt: "Deux grues jaunes et des armatures métalliques sur un chantier, sous un ciel bleu",
    largeur: 1024,
    hauteur: 768,
    credit: "andrechinn, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/16167252@N00/3525054487",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce que la régularisation par les métiers en tension ?",
    },
    {
      type: "p",
      texte: "C'est une façon d'obtenir un titre de séjour (la carte qui vous autorise à vivre en France) quand vous travaillez sans papiers dans un métier qui manque de bras. On parle de « métier en tension » : un métier où les employeurs ont du mal à recruter.",
    },
    {
      type: "p",
      texte: "La règle est écrite à l'article L. 435-4 du CESEDA, le code qui regroupe les règles sur l'entrée et le séjour des étrangers ([Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049044146)). Elle a été créée par la loi du 26 janvier 2024. Elle fait partie de « l'admission exceptionnelle au séjour » : une régularisation au cas par cas.",
    },
    {
      type: "encadre",
      titre: "La date à retenir",
      texte: "Légifrance l'écrit sous l'article L. 435-4 : ces règles sont « applicables ==jusqu'au 31 décembre 2026== ». Service-public écrit que le dispositif « a pris fin au 31 décembre 2026 » ([fiche F16053](https://www.service-public.gouv.fr/particuliers/vosdroits/F16053)). Nous avons relu les deux le 1er janvier 2027.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Que se passe-t-il depuis le 31 décembre 2026 ?",
    },
    {
      type: "p",
      texte: "Les personnes qui travaillent dans un métier en tension doivent maintenant demander leur régularisation par la voie générale, l'article L. 435-1 du CESEDA. C'est ce qu'explique [un rapport du Sénat](https://www.senat.fr/rap/l26-117/l26-117_mono.html) du 28 octobre 2026. Voici la différence :",
    },
    {
      type: "comparaison",
      titre: "Deux voies de régularisation par le travail",
      colonnes: [
        {
          titre: "Métiers en tension (L. 435-4)",
          ton: "rouge",
          items: [
            "Jusqu'au **31 décembre 2026**.",
            "3 ans de présence en France.",
            "12 mois de travail sur 24 dans un métier de la liste.",
          ],
        },
        {
          titre: "Cas général (L. 435-1)",
          ton: "vert",
          items: [
            "Pas de date de fin.",
            "La préfecture peut demander **7 ans** de présence.",
            "Une certaine maîtrise du français, à prouver.",
          ],
        },
      ],
      legende: "Sources : Légifrance, article L. 435-4, et service-public F16053, lus le 30/12/2026.",
    },
    {
      type: "p",
      texte: "Le texte ne dit pas ce que deviennent les demandes déposées avant cette date et encore à l'étude. Si vous êtes dans ce cas, gardez la preuve de votre dépôt et posez la question à votre préfecture.",
    },
    {
      type: "p",
      texte: "Une proposition de loi voulait transformer cette mesure en droit. Le Sénat l'a [rejetée le 5 novembre 2026](https://www.senat.fr/dossier-legislatif/ppl24-865.html). Une proposition de loi ne change rien tant qu'elle n'est pas votée et publiée.",
    },
    {
      type: "chiffres",
      titre: "Combien de demandes « métiers en tension » ont été acceptées ?",
      chiffres: [
        { valeur: "4,5 %", libelle: "en 2024 (58 décisions favorables)" },
        { valeur: "31 %", libelle: "en 2025 (1 476 décisions favorables)" },
        { valeur: "64 %", libelle: "en 2026, au 28 octobre" },
      ],
      source: "[Sénat, rapport n° 117](https://www.senat.fr/rap/l26-117/l26-117_mono.html), chiffres du ministère de l'Intérieur, lu le 30/12/2026",
    },
    {
      type: "h2",
      texte: "Quelles conditions pour une demande faite avant cette date ?",
    },
    {
      type: "p",
      texte: "La loi fixe trois conditions principales ([CESEDA, article L. 435-4](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049044146)) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "avoir travaillé comme salarié au moins **12 mois**, de suite ou non, pendant les **24 derniers mois**, dans un métier en tension.",
        "occuper, au moment de la demande, un emploi dans un de ces métiers, dans une région où il est en tension.",
        "vivre en France sans interruption depuis au moins **3 ans**.",
      ],
    },
    {
      type: "p",
      texte: "Certaines périodes ne comptent pas. Ce sont le travail fait avec une carte « étudiant » ou « travailleur saisonnier », et le temps passé avec une attestation de demande d'asile. Le travail comme entrepreneur ou en profession libérale ne compte pas non plus ([service-public, F16053](https://www.service-public.gouv.fr/particuliers/vosdroits/F16053)).",
    },
    {
      type: "p",
      texte: "La préfecture regarde aussi votre vie en France. La préfecture, c'est le service de l'État qui gère les titres de séjour dans votre département. Elle tient compte de votre insertion sociale et familiale, du respect de l'ordre public et de votre adhésion aux principes de la République.",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Ce n'est pas un droit. La loi dit que les conditions ne sont « pas opposables » : la préfecture peut refuser même si vous les remplissez.",
        "Une condamnation inscrite au bulletin n° 2 du casier judiciaire empêche la délivrance de cette carte.",
        "Il n'est pas nécessaire d'être entré en France avec un visa de long séjour (L. 435-4).",
      ],
    },
    {
      type: "h2",
      texte: "Quels sont les métiers en tension ?",
    },
    {
      type: "p",
      texte: "La liste est fixée par un arrêté (une décision écrite des ministres) du 21 mai 2025. Il a été publié le 22 mai 2025 au Journal officiel, le journal où l'État publie ses textes ([Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051643488)). La liste change **d'une région à l'autre**.",
    },
    {
      type: "p",
      texte: "Par exemple, en Île-de-France, la liste comprend les aides à domicile, les aides-soignants, les cuisiniers et les couvreurs. Un métier en tension en Bretagne ne l'est pas forcément à Paris. C'est la région où vous travaillez qui compte.",
    },
    {
      type: "p",
      texte: "L'arrêté couvre les régions de l'Hexagone et la Corse. Aucune région d'outre-mer n'y figure. Si vous vivez en Guadeloupe, en Martinique, en Guyane, à La Réunion ou à Mayotte, renseignez-vous auprès de la préfecture de votre territoire.",
    },
    {
      type: "h2",
      texte: "Comment déposer la demande ?",
    },
    {
      type: "p",
      texte: "Vous déposez un dossier à la préfecture de votre lieu de résidence. Vous remplissez **vous-même** la demande d'autorisation de travail, sans votre employeur ([service-public, F16053](https://www.service-public.gouv.fr/particuliers/vosdroits/F16053)). Voici les principales pièces demandées :",
    },
    {
      type: "liste",
      style: "numeros",
      items: [
        "une copie intégrale de votre acte de naissance.",
        "votre passeport, ou une autre pièce d'identité avec photo (carte consulaire, par exemple).",
        "3 photos et un justificatif de domicile de moins de 6 mois.",
        "le formulaire de demande d'autorisation de travail au titre des métiers en tension, rempli et signé.",
        "des preuves de votre présence en France depuis votre arrivée : avis d'imposition ou attestation d'aide médicale de l'État, par exemple.",
        "des preuves de votre travail : bulletins de salaire, virements, certificat de travail, avis d'imposition.",
        "des preuves de votre insertion : vie associative, bénévolat, école des enfants.",
        "le contrat d'engagement à respecter les principes de la République, signé.",
      ],
    },
    {
      type: "p",
      texte: "Si le dossier est complet, la préfecture vous remet un récépissé : le papier qui prouve que votre demande est en cours. Pour cette démarche, ce récépissé vous autorise à travailler (F16053). Notre article sur le [récépissé](/articles/recepisse-titre-de-sejour-droits-duree-voyage) détaille vos droits pendant l'attente.",
    },
    {
      type: "h2",
      texte: "Quelle carte obtenez-vous, et combien coûte-t-elle ?",
    },
    {
      type: "p",
      texte: "Si la préfecture accepte, vous recevez une carte de séjour temporaire. Avec un CDI, c'est une carte « salarié » valable 1 an et renouvelable. Avec un CDD, c'est une carte « travailleur temporaire », valable le temps du contrat (F16053).",
    },
    {
      type: "p",
      texte: "Au moment de la remise, vous payez un timbre fiscal, une somme due à l'État. Depuis le 1er mai 2026, il coûte ==350 €== pour un premier titre au tarif normal ([service-public, A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881)).",
    },
    {
      type: "p",
      texte: "S'y ajoute parfois le droit de visa de régularisation. Il est dû en cas d'entrée en France sans visa, ou sans titre demandé dans les délais. Il coûte ==300 €==, dont 100 € payés au dépôt et non remboursables (A18881). Notre page sur le [timbre fiscal du titre de séjour](/articles/hausse-taxes-titres-sejour-mai-2026-nouveaux-tarifs-prefecture-loi-finances) donne tout le barème.",
    },
    {
      type: "p",
      texte: "Pour les autres façons de travailler légalement en France, voyez notre guide sur l'[autorisation de travail](/articles/travailler-france-etranger-autorisation-droits).",
    },
    {
      type: "h2",
      texte: "Que faire en cas de refus ?",
    },
    {
      type: "p",
      texte: "Si la préfecture ne répond pas pendant ==90 jours== après le dépôt d'une demande complète, c'est un refus, dit implicite. Ce délai était de 4 mois jusqu'au 29 octobre 2026 ; le [décret n° 2026-1001](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours) l'a raccourci. Vous avez alors 2 mois pour agir (F16053). Vous pouvez faire un recours gracieux : une demande au préfet de revoir sa décision. Vous pouvez aussi saisir le tribunal administratif, le juge qui contrôle les décisions de l'État.",
    },
    {
      type: "p",
      texte: "Un refus écrit est souvent accompagné d'une OQTF (obligation de quitter le territoire français). Les délais de recours sont alors très courts. Notre guide des [recours contre un refus de titre et une OQTF](/articles/refus-titre-sejour-oqtf-recours-2026-guide-etrangers-france) les explique.",
    },
    {
      type: "p",
      texte: "Après une première carte d'un an, la suite du parcours mène souvent à une carte pluriannuelle. Depuis le 1er janvier 2026, une première carte pluriannuelle demande la réussite à l'examen civique ([service-public, F39530](https://www.service-public.gouv.fr/particuliers/vosdroits/F39530)). Vérifiez en une minute si l'examen vous concernera avec le [simulateur d'éligibilité](/eligibilite-examen-civique).",
    },
    {
      type: "cta",
      texte: "Préparez dès maintenant l'examen civique de votre future carte pluriannuelle : testez-vous sur 10 questions.",
    },
    {
      type: "encadre",
      titre: "Le geste utile",
      texte: "Rassemblez vos bulletins de salaire et vos preuves de présence dès maintenant, qui servent dans les deux voies. Regardez ensuite sur le site de votre préfecture comment déposer. Pour votre cas précis, faites-vous aider gratuitement par une association comme La Cimade, ou par un avocat.",
      ton: "vert",
    },
  ],
  faq: [
    {
      question: "Est-ce que les métiers en tension vont s'arrêter ?",
      reponse: "La régularisation par un métier en tension (article L. 435-4 du CESEDA) a pris fin le 31 décembre 2026, selon Légifrance et service-public. Au 1er janvier 2027, aucun texte publié ne la prolonge. La liste des métiers en tension, elle, continue de servir pour les autorisations de travail demandées par les employeurs.",
    },
    {
      question: "Comment se faire régulariser par le travail ?",
      reponse: "Il faut déposer un dossier à la préfecture de votre lieu de résidence. Dans le cas général, la préfecture peut demander 7 ans de présence en France. La voie des métiers en tension demandait 3 ans de présence et 12 mois de travail sur 24 : elle a pris fin le 31 décembre 2026.",
    },
    {
      question: "Quelle est la liste des métiers en tension en 2026 ?",
      reponse: "C'est la liste de l'arrêté du 21 mai 2025, publiée au Journal officiel du 22 mai 2025. Elle change selon la région : en Île-de-France, on y trouve par exemple les aides-soignants, les cuisiniers et les couvreurs. Les régions d'outre-mer n'y figurent pas.",
    },
    {
      question: "Quel titre de séjour pour un métier en tension ?",
      reponse: "La préfecture délivre une carte de séjour temporaire. Avec un CDI, c'est une carte « salarié » valable 1 an et renouvelable. Avec un CDD, c'est une carte « travailleur temporaire » valable le temps du contrat. Au premier titre, le timbre fiscal coûte 350 € depuis le 1er mai 2026.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : décret n° 2026-1001 du 26 octobre 2026 (délai de réponse de la préfecture ramené à 90 jours, JORF n° 0253 du 29 octobre 2026)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055023061",
      type: "officiel",
      luLe: "2026-10-30",
    },
    {
      titre: "Sénat : rapport n° 117 (2026-2027) sur l'emploi des étrangers dans les secteurs en tension, commission des lois, 28/10/2026",
      url: "https://www.senat.fr/rap/l26-117/l26-117_mono.html",
      type: "officiel",
      luLe: "2026-12-30",
    },
    {
      titre: "Sénat : dossier de la proposition de loi n° 865, texte rejeté le 5 novembre 2026",
      url: "https://www.senat.fr/dossier-legislatif/ppl24-865.html",
      type: "officiel",
      luLe: "2026-12-30",
    },
    {
      titre: "Légifrance : CESEDA, article L. 435-4 (applicable jusqu'au 31 décembre 2026)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049044146",
      type: "officiel",
      luLe: "2027-01-01",
    },
    {
      titre: "Légifrance : arrêté du 21 mai 2025 fixant la liste des métiers et zones géographiques caractérisés par des difficultés de recrutement",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000051643488",
      type: "officiel",
      luLe: "2026-10-21",
    },
    {
      titre: "Service-public : qu'est-ce que la régularisation d'un étranger par le travail ? (F16053)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16053",
      type: "officiel",
      luLe: "2027-01-01",
    },
    {
      titre: "Service-public : titres de séjour, augmentation des taxes à compter du 1er mai 2026 (A18881)",
      url: "https://www.service-public.gouv.fr/particuliers/actualites/A18881",
      type: "officiel",
      luLe: "2026-12-30",
    },
    {
      titre: "Service-public : carte de séjour pluriannuelle et carte de résident, l'examen civique (F39530)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      type: "officiel",
      luLe: "2026-12-30",
    },
  ],
};

export default article;
