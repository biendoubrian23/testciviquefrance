import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 29/11/2026 (`docs/seo/ROBOT.md`).
 * Requête visée : « abolition de l'esclavage » (10 k à 100 k recherches par
 * mois, + 900 % sur trois mois ; Planificateur de mots clés, France, toutes
 * langues, mesuré les 22/11 et 29/11/2026). Famille culture civique et
 * examen : le référentiel officiel cite « la constitution de l'empire
 * colonial français et l'abolition de l'esclavage (1re moitié du XIXe
 * siècle) », et la liste officielle CSP demande « En quelle année
 * l'esclavage a-t-il été aboli définitivement en France ? ». Angle outre-mer :
 * les dates de commémoration par territoire.
 * Sources lues le 29/11/2026 : Légifrance (décret du 27 avril 1848 ; loi
 * n° 83-550 du 30 juin 1983, article unique en vigueur depuis le 14/11/2019 ;
 * décret n° 83-1003 du 23 novembre 1983, art. 1 modifié par le décret
 * n° 2012-553 ; loi n° 2001-434 du 21 mai 2001) ; formation-civique.
 * interieur.gouv.fr (fiche « Le territoire français dans le temps (2) »,
 * listes officielles CSP et CR) ; paris-pantheon.fr (grandes figures).
 * Non écrit faute de source primaire lue : le texte de 1794 et celui de 1802
 * (la fiche officielle de la formation civique donne seulement les années),
 * l'année d'entrée de Schœlcher au Panthéon, la loi qui a créé la journée
 * du 23 mai.
 */
const article: Article = {
  slug: "abolition-de-l-esclavage",
  titre: "Abolition de l'esclavage en France : 1794 ou 1848 ? Les dates à retenir pour l'examen civique",
  titreSeo: "Abolition de l'esclavage : 1794 ou 1848 ?",
  resume: "L'esclavage aboli en 1794, rétabli en 1802, aboli pour de bon en 1848 : les dates, la loi de 2001, les jours de mémoire en outre-mer et l'examen civique.",
  chapo: "En France, l'esclavage a été ==aboli définitivement le 27 avril 1848==, par un décret (une décision écrite du gouvernement). Une première abolition, en 1794, avait été annulée en 1802. Voici les dates à retenir, ce que disent les textes officiels, pourquoi chaque territoire d'outre-mer a son propre jour de mémoire, et ce que l'examen civique vous demande.",
  publieLe: "2026-11-29",
  modifieLe: "2026-11-29",
  minutes: 7,
  theme: "L'abolition de l'esclavage à l'examen civique",
  motsCles: [
    "abolition de l'esclavage",
    "abolition de l'esclavage en france",
    "abolition de l'esclavage 1848",
    "date abolition esclavage",
    "décret du 27 avril 1848",
    "loi taubira",
    "10 mai esclavage",
    "abolition esclavage examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/abolition-esclavage-memorial-acte.webp",
    alt: "Le Mémorial ACTe à Pointe-à-Pitre, en Guadeloupe : un long bâtiment couvert d'une résille argentée, au bord de la mer, sous un ciel bleu",
    largeur: 1200,
    hauteur: 800,
    credit: "Filo gèn', via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Pointe-%C3%A0-pitre_ACTe_Memorial.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quand l'esclavage a-t-il été aboli en France ?",
    },
    {
      type: "p",
      texte: "L'esclavage a été aboli ==définitivement en 1848==. L'esclavage, c'est le fait qu'une personne en possède une autre, comme un objet : elle la fait travailler sans salaire et peut la vendre. Pendant des siècles, la France l'a pratiqué dans ses colonies. Une colonie, c'est un territoire lointain conquis et dirigé par un autre pays.",
    },
    {
      type: "p",
      texte: "L'histoire tient en trois dates. La [fiche officielle de la formation civique](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/zoom-sur/le-territoire-francais-dans-le-temps-2/) les résume ainsi : « L'esclavage est aboli une première fois en 1794, puis est rétabli par Napoléon en 1802. » Il est ensuite « définitivement aboli en 1848 ».",
    },
    {
      type: "tableau",
      entetes: ["Année", "Ce qui se passe"],
      lignes: [
        ["1794", "Première abolition, pendant la Révolution française"],
        ["1802", "Napoléon rétablit l'esclavage"],
        ["1815", "La traite des Noirs est abolie, selon la fiche officielle (la traite, c'est le commerce des personnes réduites en esclavage)"],
        ["1848", "Décret du 27 avril : abolition définitive dans toutes les colonies"],
        ["2001", "La loi du 21 mai reconnaît la traite et l'esclavage comme un crime contre l'humanité"],
      ],
      legende: "Sources : fiche « Le territoire français dans le temps (2) », formation-civique.interieur.gouv.fr ; Légifrance (décret du 27 avril 1848, loi n° 2001-434). Lues le 29/11/2026.",
    },
    {
      type: "encadre",
      titre: "Le piège à éviter",
      texte: "1794 est une vraie date d'abolition, mais elle n'a pas duré. Si une question demande l'abolition ==définitive==, la bonne réponse est ==1848==.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Que dit le décret du 27 avril 1848 ?",
    },
    {
      type: "p",
      texte: "En avril 1848, la France vient de redevenir une république, et un gouvernement provisoire dirige le pays en attendant une nouvelle Constitution. Le 27 avril, il signe le [décret relatif à l'abolition de l'esclavage](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000295898), toujours publié sur Légifrance. Son préambule commence par une phrase forte : « l'esclavage est un attentat contre la dignité humaine ».",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Article 1** : l'esclavage « sera entièrement aboli dans toutes les colonies et possessions françaises », deux mois après l'arrivée du décret dans chacune d'elles ;",
        "**article 3** : il nomme les territoires concernés, dont la Martinique, la Guadeloupe, La Réunion, la Guyane, Mayotte et le Sénégal ;",
        "**article 5** : il prévoit une indemnité pour les colons, c'est-à-dire de l'argent versé aux anciens propriétaires, pas aux personnes libérées ;",
        "**article 8** : une personne qui ne respecte pas le décret perd la qualité de citoyen français.",
      ],
    },
    {
      type: "p",
      texte: "Légifrance appelle aussi ce texte le « décret Schœlcher », du nom de Victor Schœlcher, l'homme politique qui a porté ce combat. Il repose aujourd'hui au Panthéon, à Paris, avec son père, selon le [site du Panthéon](https://www.paris-pantheon.fr/decouvrir/quelles-sont-les-grandes-figures-du-pantheon). Le Panthéon est le monument où la France honore des personnes qui ont marqué son histoire.",
    },
    {
      type: "h2",
      texte: "Que dit la loi Taubira de 2001 ?",
    },
    {
      type: "p",
      texte: "La [loi n° 2001-434 du 21 mai 2001](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000405369) est souvent appelée « loi Taubira », du nom de Christiane Taubira, qui en a porté le texte. Son article 1 dit que la traite négrière et l'esclavage « constituent un crime contre l'humanité ». Un crime contre l'humanité, c'est le plus grave des crimes en droit : une attaque massive contre des populations entières.",
    },
    {
      type: "p",
      texte: "L'article 2 demande aussi à l'école de leur donner « la place conséquente qu'ils méritent » dans les programmes d'histoire. C'est une des raisons pour lesquelles le sujet figure dans le référentiel de l'examen civique.",
    },
    {
      type: "h2",
      texte: "Pourquoi chaque territoire d'outre-mer a-t-il sa date ?",
    },
    {
      type: "p",
      texte: "Le décret de 1848 ne s'appliquait que deux mois après son arrivée dans chaque colonie (article 1), et il n'y est pas arrivé le même jour. Chaque territoire commémore donc l'abolition à sa propre date, fixée par le [décret n° 83-1003 du 23 novembre 1983](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000336997/). Commémorer, c'est se souvenir ensemble d'un événement, par une cérémonie ou un jour de repos.",
    },
    {
      type: "tableau",
      entetes: ["Territoire", "Date de la commémoration", "Jour férié selon la loi de 1983"],
      lignes: [
        ["Mayotte", "27 avril", "Oui"],
        ["Martinique", "22 mai", "Oui"],
        ["Guadeloupe", "27 mai", "Oui"],
        ["Saint-Martin", "27 mai", "Non cité par la loi"],
        ["Guyane", "10 juin", "Oui"],
        ["Saint-Barthélemy", "9 octobre", "Non cité par la loi"],
        ["La Réunion", "20 décembre", "Oui"],
      ],
      legende: "Dates : décret n° 83-1003, article 1, en vigueur depuis le 26/04/2012. Jours fériés : loi n° 83-550 du 30 juin 1983, article unique, en vigueur depuis le 14/11/2019. Lus sur Légifrance le 29/11/2026.",
    },
    {
      type: "p",
      texte: "Un jour férié est un jour de fête officielle, en principe non travaillé. La [loi du 30 juin 1983](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000039372978) le prévoit en Guadeloupe, en Guyane, en Martinique, à La Réunion et à Mayotte. Ces territoires sont aujourd'hui les 5 départements et régions d'outre-mer (DROM), que le référentiel vous demande aussi de connaître. Notre article sur [la géographie de la France](/articles/geographie-france-regions-departements-villes) les présente.",
    },
    {
      type: "h2",
      texte: "Le 10 mai et le 23 mai, deux journées nationales",
    },
    {
      type: "p",
      texte: "La même loi de 1983 crée deux journées pour toute la France. Le ==10 mai== est la « journée nationale des mémoires de la traite, de l'esclavage et de leurs abolitions ». C'est la date à laquelle le Sénat a adopté la loi Taubira, le 10 mai 2001, d'après les travaux préparatoires publiés sur Légifrance. Le ==23 mai== est la journée nationale en hommage aux victimes de l'esclavage.",
    },
    {
      type: "h2",
      texte: "Que vous demande l'examen civique ?",
    },
    {
      type: "p",
      texte: "Le [référentiel de l'examen](https://formation-civique.interieur.gouv.fr/) cite parmi les repères historiques « la constitution de l'empire colonial français et l'abolition de l'esclavage (1re moitié du XIXe siècle) ». La [liste officielle des questions de connaissance](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) de la carte de séjour pluriannuelle demande : « En quelle année l'esclavage a-t-il été aboli définitivement en France ? ». La liste de la carte de résident, elle, pose des questions sur la colonisation et la France d'outre-mer.",
    },
    {
      type: "p",
      texte: "Retenez donc trois choses. ==1848==, c'est l'abolition définitive. ==2001==, c'est la loi qui en fait un crime contre l'humanité. Et dans les ==5 DROM==, l'abolition est un jour férié. Les autres repères proches sont la Révolution, Napoléon et le Code civil. Les confondre fait perdre des points, comme nous l'expliquons dans [les erreurs fréquentes à l'examen](/articles/erreurs-frequentes-test-civique-2026-pieges-qcm).",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "En quelle année l'esclavage a-t-il été aboli définitivement en France ?",
      choix: ["1789", "1794", "1848", "1905"],
      reponse: 2,
      explication: "Le décret du 27 avril 1848 abolit l'esclavage dans toutes les colonies. La première abolition de 1794 a été annulée en 1802. 1789 est le début de la Révolution, et 1905 l'année de la loi de séparation des Églises et de l'État. Ceci est une question type, écrite par nous, pas une question de l'examen officiel.",
    },
    {
      type: "qcm",
      thematique: "Histoire, géographie et culture",
      question: "Que reconnaît la loi du 21 mai 2001, dite loi Taubira ?",
      choix: [
        "Le droit de vote des femmes",
        "La traite et l'esclavage comme un crime contre l'humanité",
        "La fin de la peine de mort",
        "La création des départements d'outre-mer",
      ],
      reponse: 1,
      explication: "L'article 1 de la loi n° 2001-434 dit que la traite et l'esclavage constituent un crime contre l'humanité. Le droit de vote des femmes date de 1944 et l'abolition de la peine de mort de 1981. Ceci est une question type, écrite par nous, pas une question de l'examen officiel.",
    },
    {
      type: "cta",
      texte: "L'histoire compte pour une part des 40 questions, et les dates proches se mélangent vite le jour de l'examen. Sur Test Civique France, les cours des 5 thématiques sont gratuits, et les examens blancs vous donnent votre score et la correction de chaque question. L'inscription est gratuite.",
    },
    {
      type: "p",
      texte: "Pour réviser les autres grands textes, lisez nos articles sur [la Déclaration de 1789](/articles/ddhc-declaration-droits-homme-citoyen), sur [La Marseillaise](/articles/la-marseillaise) et sur [la séparation des pouvoirs](/articles/separation-des-pouvoirs). Et si vous ne savez pas encore si l'examen vous concerne, [vérifiez-le en une minute](/eligibilite-examen-civique).",
    },
  ],
  faq: [
    {
      question: "Quand a été aboli l'esclavage en France ?",
      reponse: "L'esclavage a été aboli définitivement par le décret du 27 avril 1848, dans toutes les colonies françaises. Une première abolition avait eu lieu en 1794, pendant la Révolution, mais Napoléon l'a rétabli en 1802. À l'examen civique, la date de l'abolition définitive à retenir est donc 1848.",
    },
    {
      question: "Qui a aboli l'esclavage en France en 1848 ?",
      reponse: "C'est le gouvernement provisoire de la IIe République qui a signé le décret du 27 avril 1848. Légifrance l'appelle aussi « décret Schœlcher », du nom de Victor Schœlcher, l'homme politique qui a porté ce combat. Il repose aujourd'hui au Panthéon, à Paris, avec son père.",
    },
    {
      question: "Pourquoi le 10 mai est-il la journée de l'esclavage ?",
      reponse: "Le 10 mai 2001, le Sénat a adopté la loi Taubira, qui reconnaît la traite et l'esclavage comme un crime contre l'humanité. La loi du 30 juin 1983 fait de ce jour la journée nationale des mémoires de la traite, de l'esclavage et de leurs abolitions, pour toute la France.",
    },
    {
      question: "Quelle est la date de l'abolition de l'esclavage en Martinique ?",
      reponse: "En Martinique, l'abolition se commémore le 22 mai, selon le décret du 23 novembre 1983. C'est un jour férié. Ailleurs, c'est le 27 avril à Mayotte, le 27 mai en Guadeloupe et à Saint-Martin, et le 10 juin en Guyane. C'est le 9 octobre à Saint-Barthélemy et le 20 décembre à La Réunion.",
    },
  ],
  sources: [
    {
      titre: "Légifrance : décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000295898",
      type: "juridique",
      luLe: "2026-11-29",
    },
    {
      titre: "Légifrance : loi n° 2001-434 du 21 mai 2001 tendant à la reconnaissance de la traite et de l'esclavage en tant que crime contre l'humanité",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000405369",
      type: "juridique",
      luLe: "2026-11-29",
    },
    {
      titre: "Légifrance : loi n° 83-550 du 30 juin 1983 relative à la commémoration de l'abolition de l'esclavage, article unique (en vigueur depuis le 14/11/2019)",
      url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000039372978",
      type: "juridique",
      luLe: "2026-11-29",
    },
    {
      titre: "Légifrance : décret n° 83-1003 du 23 novembre 1983 relatif à la commémoration de l'abolition de l'esclavage (article 1, en vigueur depuis le 26/04/2012)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000336997/",
      type: "juridique",
      luLe: "2026-11-29",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : fiche « Le territoire français dans le temps (2) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/zoom-sur/le-territoire-francais-dans-le-temps-2/",
      type: "officiel",
      luLe: "2026-11-29",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de séjour pluriannuelle",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2026-11-29",
    },
    {
      titre: "Formation civique (ministère de l'Intérieur) : liste officielle des questions de connaissance, carte de résident",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2026-11-29",
    },
    {
      titre: "Panthéon (Centre des monuments nationaux) : les grandes figures du Panthéon",
      url: "https://www.paris-pantheon.fr/decouvrir/quelles-sont-les-grandes-figures-du-pantheon",
      type: "officiel",
      luLe: "2026-11-29",
    },
  ],
};

export default article;
