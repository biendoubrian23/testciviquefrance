import type { Article } from "@/contenu/articles";

/**
 * Écrit le 25/12/2026 à la demande de Brian, hors passage du robot, au format
 * court et visuel. Requêtes : « insertion professionnelle naturalisation »
 * (40 recherches par mois, difficulté 0) et « comment lire une fiche de paie »
 * (480, difficulté 0), DataForSEO du 25/12/2026, France, français.
 * Sources lues le 25/12/2026 : service-public F2213 (vérifiée le 16/07/2026),
 * F34746 (01/01/2026), F2300 (01/12/2026) et F559 (01/12/2026) ; Assemblée
 * nationale, avis sur la mission Immigration du budget 2026, page 25, et
 * réponse à la question n° 10366 ; Info droits étrangers, qui résume la
 * circulaire du 2 mai 2025. Le Smic de décembre 2026 est à revoir à chaque
 * hausse (F2300), au moins chaque 1er janvier.
 */
const article: Article = {
  slug: "ressources-naturalisation-fiche-de-paie",
  titre: "Naturalisation : quelles ressources la préfecture regarde, et comment lire votre fiche de paie ?",
  titreSeo: "Naturalisation : quels revenus, quelles preuves ?",
  resume: "Insertion professionnelle et naturalisation : les repères sur le CDI, le CDD et le Smic, les papiers à réunir et la bonne ligne à lire sur la fiche de paie.",
  chapo: "Pour devenir français par naturalisation, vous devez montrer des ==revenus stables et suffisants==. Aucun montant n'est écrit dans la loi, mais la préfecture suit des repères : la durée de votre contrat et le niveau du Smic. Voici lesquels, les papiers à réunir, et la ligne à lire sur votre fiche de paie.",
  publieLe: "2026-12-25",
  modifieLe: "2026-12-25",
  minutes: 5,
  theme: "Insertion professionnelle et naturalisation : ce que regarde la préfecture (CDI, CDD, Smic, foyer), les justificatifs d'un salarié, et la lecture de la fiche de paie",
  motsCles: [
    "insertion professionnelle naturalisation",
    "ressources naturalisation",
    "naturalisation CDD ou CDI",
    "justificatifs de revenus naturalisation",
    "comment lire une fiche de paie",
    "net imposable fiche de paie",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/ressources-naturalisation-fiche-de-paie.webp",
    alt: "Une personne note des chiffres sur un bloc de papier, devant son ordinateur portable",
    largeur: 1023,
    hauteur: 681,
    credit: "Ivan Radic, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/26344495@N05/47971740066",
  },
  blocs: [
    {
      type: "h2",
      texte: "Insertion professionnelle : que regarde la préfecture ?",
    },
    {
      type: "p",
      texte: "La préfecture, c'est le service de l'État qui reçoit votre demande. Elle vérifie votre « insertion professionnelle ». En clair : avoir des revenus stables et suffisants pour vous et votre foyer, selon [Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213). Le foyer, ce sont les personnes de votre déclaration de revenus.",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "5 ans", libelle: "de parcours professionnel pris en compte" },
        { valeur: "1 an", libelle: "de CDI au minimum, le jour où le dossier est examiné" },
        { valeur: "24 mois", libelle: "de CDD qui se suivent, si vous n'avez pas de CDI" },
        { valeur: "1 502 €", libelle: "le Smic net par mois pour 35 heures, arrondi à l'euro" },
      ],
      source: "[Assemblée nationale, avis sur le budget 2026, page 25](https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1090943/file/EAT%20avis%20budg%C3%A9taire%20Immigration,%20asile%20et%20int%C3%A9gration%20-%20PLF%202026.pdf) et [Service-Public, montant du Smic au 1er décembre 2026](https://www.service-public.gouv.fr/particuliers/vosdroits/F2300), lus le 25/12/2026",
    },
    {
      type: "p",
      texte: "Les durées viennent d'une circulaire du 2 mai 2025. Une circulaire, c'est une consigne du ministre aux préfectures. Le Smic, lui, est le salaire minimum légal. Il sert de point de comparaison, et ce repère monte avec la taille du foyer, d'après [Info droits étrangers](https://www.info-droits-etrangers.org/vivre-en-france/la-nationalite/les-conditions-dacces-a-la-nationalite-francaise/).",
    },
    {
      type: "comparaison",
      titre: "Ce qui entre dans le calcul, et ce qui n'y entre pas",
      colonnes: [
        {
          titre: "Compte",
          ton: "vert",
          items: [
            "Les salaires, en CDI ou en CDD.",
            "Les revenus d'indépendant ou de micro-entreprise.",
            "Les allocations liées à une maladie ou à un handicap.",
          ],
        },
        {
          titre: "Ne compte pas",
          ton: "rouge",
          items: [
            "Les autres aides sociales.",
            "Des revenus qui viennent surtout de l'étranger : ils peuvent même conduire à un refus.",
          ],
        },
      ],
      legende: "Sources : Info droits étrangers, et [réponse du ministre à la question n° 10366](https://questions.assemblee-nationale.fr/q17/17-10366QE.htm), lues le 25/12/2026.",
    },
    {
      type: "h2",
      texte: "Quels papiers réunir quand on est salarié ?",
    },
    {
      type: "p",
      texte: "La liste change selon votre situation : salarié, indépendant, étudiant, retraité. Voici celle d'un salarié, d'après [la fiche officielle des justificatifs](https://www.service-public.gouv.fr/particuliers/vosdroits/F34746) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Vos **3 derniers bulletins de salaire**.",
        "Ceux de **novembre et décembre** des 3 dernières années.",
        "Votre contrat en cours, avec le salaire et la date d'entrée.",
        "Vos certificats de travail, si possible sur 3 ans, ou un relevé de carrière.",
        "Vos avis d'impôt des 3 dernières années.",
        "Le bordereau P. 237, daté de **moins de 3 mois** : il montre où vous en êtes avec vos impôts.",
      ],
    },
    {
      type: "h2",
      texte: "Comment lire votre fiche de paie ?",
    },
    {
      type: "p",
      texte: "Une fiche de paie affiche plusieurs montants « nets ». Un seul se compare au Smic net. Quatre lignes suffisent :",
    },
    {
      type: "tableau",
      entetes: ["La ligne", "Ce qu'elle dit", "Son usage pour votre dossier"],
      lignes: [
        ["Salaire brut", "Votre salaire avant les cotisations", "Il doit correspondre à votre contrat"],
        ["Net à payer avant impôt", "Ce qu'il reste après les cotisations", "À comparer au Smic net"],
        ["Net imposable", "Le montant qui sert à calculer l'impôt", "Son cumul de décembre se compare à votre avis d'impôt"],
        ["Net payé", "Ce qui arrive sur votre compte", "Il doit se retrouver sur vos relevés"],
      ],
      legende: "D'après service-public, fiche F559 sur le bulletin de paie, vérifiée le 1er décembre 2026, lue le 25/12/2026.",
    },
    {
      type: "p",
      texte: "Vous ne connaissez que votre salaire brut ? Un autre de nos sites, Finanzed, propose un outil pour [passer du salaire brut au net](https://finanzed.com/fr/salaire-brut-net). Il refait le calcul avec les taux de cotisation 2026, et signale un écart avec votre fiche.",
    },
    {
      type: "h2",
      texte: "Que faire avant de déposer votre dossier ?",
    },
    {
      type: "etapes",
      titre: "Quatre vérifications avant le dépôt",
      etapes: [
        { titre: "Comptez vos mois", texte: "CDI depuis plus d'un an, ou 24 mois de CDD qui se suivent." },
        { titre: "Comparez au Smic net", texte: "Avec la ligne « net à payer avant impôt », sur plusieurs mois." },
        { titre: "Rapprochez paie et impôts", texte: "Un écart entre vos fiches et votre avis d'impôt se corrige avant le dépôt." },
        { titre: "Signalez les changements", texte: "Nouvel emploi ou perte d'emploi : dites-le dans votre espace en ligne.", quand: "après le dépôt" },
      ],
    },
    {
      type: "p",
      texte: "Si vos revenus semblent trop justes, la demande peut être ajournée, c'est-à-dire reportée. La décision fixe un délai, par exemple pour améliorer votre insertion professionnelle ([Service-Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213)). Chaque dossier est étudié à part. Pour votre cas, voyez avec la préfecture, un avocat ou une association.",
    },
    {
      type: "appli",
      titre: "Vos papiers se réunissent, votre examen civique se prépare",
      points: [
        "Faites le test gratuit : 10 questions, sans inscription, avec vos erreurs classées par thème.",
        "Entraînez-vous sur les droits et devoirs : le travail et l'impôt en font partie.",
        "Lisez l'explication de chaque réponse, juste après avoir répondu.",
      ],
      bouton: "Faire le test gratuit",
      lien: "cours",
      ecran: {
        thematique: "Vivre dans la société française",
        question: "En France, le Smic, c'est :",
        choix: ["Une aide de l'État", "Le salaire minimum légal", "Un impôt sur le salaire"],
        reponse: 1,
        explication: "Le Smic est le salaire minimum fixé par la loi. Un employeur ne peut pas payer moins.",
      },
    },
    {
      type: "h2",
      texte: "Pour aller plus loin",
    },
    {
      type: "p",
      texte: "Toutes les conditions sont dans notre page sur [la naturalisation, ses délais et ses pièges](/articles/naturalisation-francaise-2026-delais-conditions-pieges-dossier-complet). Si la réponse est négative, lisez [que faire après un refus ou un ajournement](/articles/naturalisation-francaise-refusee-2026-raisons-cachees-contester-recours). Et pour l'attestation à joindre au dossier, voyez [l'examen civique pour la naturalisation](/articles/examen-civique-naturalisation).",
    },
  ],
  faq: [
    {
      question: "Quel salaire faut-il pour la naturalisation française ?",
      reponse: "La loi ne fixe aucun montant. Vos revenus doivent être stables et suffisants pour vous et votre foyer. Ils sont comparés au Smic, soit 1 501,94 € net par mois pour 35 heures au 1er décembre 2026, avec un repère plus haut quand le foyer est plus grand.",
    },
    {
      question: "Peut-on demander la naturalisation avec un CDD ?",
      reponse: "Oui. La circulaire du 2 mai 2025 demande un CDI de plus d'un an, ou des CDD qui se suivent sur 24 mois. Cela se regarde à la date où votre dossier est examiné, pas seulement le jour du dépôt. Les indépendants peuvent aussi prouver leurs revenus.",
    },
    {
      question: "Quelle ligne de la fiche de paie regarder ?",
      reponse: "La ligne « net à payer avant impôt » : c'est votre salaire une fois les cotisations retirées, et c'est elle qui se compare au Smic net. Le net imposable, souvent un peu plus haut, sert à calculer l'impôt. Son cumul de décembre se compare à votre avis d'impôt.",
    },
  ],
  sources: [
    {
      titre: "Service-Public : naturalisation française par décret (F2213), vérifiée le 16 juillet 2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Service-Public : naturalisation, quels justificatifs de revenus et d'impôts ? (F34746), vérifiée le 1er janvier 2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34746",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Service-Public : montant du Smic (F2300), vérifiée le 1er décembre 2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2300",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Service-Public : fiche de paie (F559), vérifiée le 1er décembre 2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F559",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Assemblée nationale : avis sur la mission Immigration, asile et intégration, budget 2026 (page 25, circulaire du 2 mai 2025)",
      url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1090943/file/EAT%20avis%20budg%C3%A9taire%20Immigration,%20asile%20et%20int%C3%A9gration%20-%20PLF%202026.pdf",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Assemblée nationale : réponse du ministre de l'Intérieur à la question n° 10366 (origine des ressources)",
      url: "https://questions.assemblee-nationale.fr/q17/17-10366QE.htm",
      type: "officiel",
      luLe: "2026-12-25",
    },
    {
      titre: "Info droits étrangers : les conditions d'accès à la nationalité française",
      url: "https://www.info-droits-etrangers.org/vivre-en-france/la-nationalite/les-conditions-dacces-a-la-nationalite-francaise/",
      type: "article",
      luLe: "2026-12-25",
    },
  ],
};

export default article;
