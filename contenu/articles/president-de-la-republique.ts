import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 02/01/2027 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0001 du 01/01 :
 * aucun texte sur nos sujets). Famille examen civique et révision (1 sur les
 * dix dernières publications), thématique officielle « Système institutionnel
 * et politique ». Requêtes visées : « président de la république » (1 k à 10 k
 * recherches par mois), « rôle du président de la république », « pouvoirs du
 * président de la république », « qui nomme le premier ministre », « durée
 * mandat président » (100 à 1 k chacune ; Planificateur, France, 02/01/2027).
 * L'angle : onze questions des listes officielles CSP et CR portent sur le
 * président, et l'élection a lieu en avril 2027.
 * Sources lues le 02/01/2027 : Constitution en vigueur (articles 5 à 21, 24,
 * 67 et 68), Élysée « Le rôle du Président », fiches de formation-civique,
 * service-public F1939 et F34240 (vérifiées le 23/12/2026), info.gouv.fr.
 * Les listes officielles ne donnent pas les réponses : elles sont écrites ici
 * d'après la Constitution et les fiches. Aucun nom de candidat ni de
 * président en fonction : neutralité, et la page doit durer.
 */
const article: Article = {
  slug: "president-de-la-republique",
  titre: "Le président de la République peut-il tout décider ? Son rôle, et 11 questions de l'examen civique corrigées",
  titreSeo: "Président de la République : rôle et pouvoirs",
  resume: "Le président de la République en mots simples : son rôle, ses pouvoirs, ses limites, son élection en avril 2027, et 11 questions des listes officielles.",
  chapo: "Non, le président de la République ne peut pas tout décider. Il est le chef de l'État et des armées, et il nomme le Premier ministre. Mais ==il ne vote pas les lois et il ne juge personne==. Il est élu pour 5 ans par les citoyens. La prochaine élection est annoncée pour les 11 et 25 avril 2027.",
  publieLe: "2027-01-02",
  modifieLe: "2027-01-02",
  minutes: 6,
  theme: "Le président de la République : son rôle, ses pouvoirs, ses limites, son élection, et les questions des listes officielles de l'examen civique qui portent sur lui",
  motsCles: [
    "président de la république",
    "rôle du président de la république",
    "pouvoirs du président de la république",
    "durée mandat président",
    "qui nomme le premier ministre",
    "président de la république examen civique",
  ],
  rubrique: "thematiques",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/president-republique-elysee-grille.webp",
    alt: "La grande grille noire et dorée du jardin du palais de l'Élysée, à Paris, surmontée d'un coq, sans personne devant",
    largeur: 1200,
    hauteur: 800,
    credit: "Diego Delso, via Wikimedia Commons",
    licence: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Palacio_de_Eliseo-Paris320.jpg",
    position: "50% 30%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Quel est le rôle du président de la République ?",
    },
    {
      type: "p",
      texte: "Le président est le chef de l'État. Il veille au respect de la Constitution, le texte qui fixe les règles les plus importantes du pays ([article 5](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)). Il est aussi le chef des armées (article 15). Il décide parfois seul, parfois avec le Gouvernement. Et certaines choses lui échappent :",
    },
    {
      type: "comparaison",
      titre: "Ce que le président peut faire, ou pas",
      colonnes: [
        {
          titre: "Il signe seul",
          ton: "vert",
          items: [
            "Nommer le Premier ministre (article 8).",
            "Dissoudre l'Assemblée nationale : mettre fin au mandat des députés avant la date prévue (article 12).",
            "Lancer un référendum qu'on lui propose (article 11).",
          ],
        },
        {
          titre: "Il signe avec le Gouvernement",
          ton: "bleu",
          items: [
            "Nommer les ministres (article 8).",
            "Promulguer une loi votée, c'est-à-dire la rendre officielle (article 10).",
            "Accorder une grâce à une personne condamnée (article 17).",
          ],
        },
        {
          titre: "Il ne peut pas",
          ton: "rouge",
          items: [
            "Voter la loi : c'est le Parlement (article 24).",
            "Juger quelqu'un : ce sont les juges.",
            "Rester au pouvoir sans être réélu (article 6).",
          ],
        },
      ],
      legende: "Sources : Constitution du 4 octobre 1958 et page « Le rôle du Président » de l'Élysée, lues le 02/01/2027.",
    },
    {
      type: "appli",
      titre: "Le président revient souvent dans les listes officielles : testez-vous",
      points: [
        "Faites le test gratuit : 10 questions, sans inscription, avec votre score par thème.",
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les institutions.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      bouton: "Me tester gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Système institutionnel et politique",
        question: "Qui nomme le Premier ministre ?",
        choix: ["Les députés", "Le président de la République", "Les maires"],
        reponse: 1,
        explication: "Le président de la République nomme le Premier ministre (article 8 de la Constitution).",
      },
    },
    {
      type: "h2",
      texte: "Président ou Premier ministre : qui fait quoi ?",
    },
    {
      type: "p",
      texte: "Le président et le Gouvernement forment le pouvoir exécutif : ils font appliquer les lois. Le Premier ministre est le chef du Gouvernement. Il « dirige l'action du Gouvernement » (article 21). Le président habite au palais de l'Élysée, et le Premier ministre à l'hôtel de Matignon, selon la [fiche officielle](https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/etat-de-droit-et-separation-des-pouvoirs/etat-de-droit-et-separation-des-pouvoirs-presentation-des-3-pouvoirs-1/).",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Les Français élisent le Premier ministre.",
          vrai: false,
          explication: "Le président le **nomme** (article 8). Les électeurs choisissent le président et les députés.",
        },
        {
          texte: "Le président peut dissoudre le Sénat.",
          vrai: false,
          explication: "L'article 12 ne parle que de l'**Assemblée nationale**. Le Sénat ne peut pas être dissous.",
        },
        {
          texte: "Le président peut faire plus de deux mandats de suite.",
          vrai: false,
          explication: "« Nul ne peut exercer plus de deux mandats consécutifs » (article 6).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment le président est-il élu en 2027 ?",
    },
    {
      type: "p",
      texte: "Il est élu au suffrage universel direct : chaque citoyen majeur vote lui-même. Pour gagner au premier tour, il faut plus de la moitié des voix. Sinon, les deux premiers vont au second tour, 14 jours après (article 7). Voici les dates annoncées :",
    },
    {
      type: "frise",
      titre: "L'élection présidentielle de 2027",
      dates: [
        { date: "5 mars 2027", texte: "Dernier jour pour s'inscrire sur la liste électorale, sauf cas particuliers.", fort: true },
        { date: "11 avril 2027", texte: "Premier tour." },
        { date: "25 avril 2027", texte: "Second tour." },
      ],
    },
    {
      type: "p",
      texte: "Ces dates viennent de service-public ([F1939](https://www.service-public.gouv.fr/particuliers/vosdroits/F1939) et [F34240](https://www.service-public.gouv.fr/particuliers/vosdroits/F34240)), à jour du 23 décembre 2026. Le décret qui appelle les électeurs à voter n'est pas encore publié ([info.gouv.fr](https://www.info.gouv.fr/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote)). Dans sept territoires d'outre-mer, dont la Guadeloupe, la Martinique et la Guyane, on vote la veille.",
    },
    {
      type: "encadre",
      titre: "Et les étrangers ?",
      texte: "Seuls les Français votent à l'élection présidentielle. Une naturalisation (devenir français par décision de l'État) ouvre ce droit. Vérifiez alors [votre inscription sur la liste électorale](/articles/inscription-listes-electorales-naturalise).",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "11 questions de l'examen civique sur le président",
    },
    {
      type: "p",
      texte: "Le ministère publie [une liste pour la carte de séjour pluriannuelle](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/) (CSP, une carte de plusieurs années). Il en publie [une autre pour la carte de résident](https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/) (CR, une carte de 10 ans). Elles ne donnent pas les réponses. Voici les nôtres, d'après la Constitution et les fiches officielles :",
    },
    {
      type: "tableau",
      entetes: ["Question de la liste", "Réponse courte", "Liste"],
      lignes: [
        ["Quel est le rôle du président de la République ?", "Chef de l'État et des armées, il veille au respect de la Constitution", "CR"],
        ["Est-ce que le président de la République a tous les pouvoirs ?", "Non : les pouvoirs sont séparés", "CSP, CR"],
        ["Qui nomme le Premier ministre ?", "Le président de la République", "CSP, CR"],
        ["Qui possède le pouvoir exécutif ?", "Le président et le Gouvernement", "CSP"],
        ["Qui réside au palais de l'Élysée ?", "Le président de la République", "CSP"],
        ["Qui est élu lors des élections présidentielles ?", "Le président de la République", "CSP"],
        ["Pour combien de temps est élu le président de la République française ?", "5 ans", "CSP"],
        ["À la fin de son mandat, le président de la République peut-il décider de rester au pouvoir ?", "Non : il faut une nouvelle élection, et deux mandats de suite au plus", "CR"],
        ["Le président de la République a commis un crime. Quelle proposition est correcte ?", "Pas de poursuites en France pendant le mandat ; elles peuvent commencer un mois après sa fin (article 67)", "CR"],
        ["Depuis quand les Français élisent-ils le président de la République au suffrage universel direct ?", "Depuis la réforme de 1962", "CR"],
        ["Qui a été le premier Président élu sous la Ve République ?", "Charles de Gaulle", "CSP"],
      ],
    },
    {
      type: "qcm",
      thematique: "Système institutionnel et politique",
      question: "Qui vote les lois en France ?",
      choix: ["Le président de la République", "Le Parlement", "Le Conseil constitutionnel"],
      reponse: 1,
      explication: "« Le Parlement vote la loi » (article 24). Le président la promulgue ensuite : il la rend officielle.",
    },
    {
      type: "p",
      texte: "Pour continuer, lisez nos pages sur [la séparation des pouvoirs](/articles/separation-des-pouvoirs), [le Parlement](/articles/parlement), [le suffrage universel](/articles/suffrage-universel) et [Charles de Gaulle](/articles/charles-de-gaulle).",
    },
  ],
  faq: [
    {
      question: "Le président de la République peut-il faire 3 mandats ?",
      reponse: "Pas trois de suite. L'article 6 de la Constitution dit que nul ne peut exercer plus de deux mandats consécutifs, c'est-à-dire l'un après l'autre. Chaque mandat dure cinq ans. Le texte limite seulement les mandats qui se suivent.",
    },
    {
      question: "Le président de la République peut-il être destitué ?",
      reponse: "Oui, mais c'est très encadré. L'article 68 de la Constitution vise un manquement à ses devoirs « manifestement incompatible avec l'exercice de son mandat ». Le Parlement, réuni en Haute Cour, décide alors à la majorité des deux tiers.",
    },
    {
      question: "Qui remplace le président de la République s'il ne peut plus exercer ?",
      reponse: "Le président du Sénat, de façon provisoire, selon l'article 7 de la Constitution. Il ne peut alors ni lancer un référendum, ni dissoudre l'Assemblée nationale. Une élection a lieu 20 à 35 jours après, sauf cas de force majeure.",
    },
  ],
  sources: [
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 en vigueur (articles 5 à 21, 24, 67 et 68)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Élysée : le rôle du Président (pouvoirs propres et pouvoirs partagés)",
      url: "https://www.elysee.fr/la-presidence/le-role-du-president",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « Présentation des 3 pouvoirs (1/2) »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/systeme-institutionnel-et-politique/etat-de-droit-et-separation-des-pouvoirs/etat-de-droit-et-separation-des-pouvoirs-presentation-des-3-pouvoirs-1/",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Ministère de l'Intérieur, formation civique : fiche « La Vème République »",
      url: "https://formation-civique.interieur.gouv.fr/fiches-par-thematiques/histoire-geographie-et-culture/les-regimes-politiques-depuis-1789/la-cinquieme-republique/",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Élysée : Charles de Gaulle (1959-1969), biographie et dates (référendum du 28 octobre 1962)",
      url: "https://www.elysee.fr/charles-de-gaulle",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Service-public : quelles sont les dates des prochaines élections ? (F1939, vérifiée le 23/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1939",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Service-public : date limite d'inscription pour l'élection présidentielle de 2027 (F34240, vérifiée le 23/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34240",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "info.gouv.fr : Présidentielle, comment voter ? (dates modifiées le 23/12/2026, décret encore à publier)",
      url: "https://www.info.gouv.fr/grand-dossier/chacun-pour-tous/election-presidentielle-2027-comment-participer-au-vote",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de séjour pluriannuelle)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-csp/",
      type: "officiel",
      luLe: "2027-01-02",
    },
    {
      titre: "Ministère de l'Intérieur : liste officielle des questions de connaissance (carte de résident)",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance-cr/",
      type: "officiel",
      luLe: "2027-01-02",
    },
  ],
};

export default article;
