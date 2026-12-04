import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-2026-part2.ts` et
 * `lib/data/seo-articles.ts`, sans changer d'adresse.
 * Réécrit en entier par le robot éditorial le 04/12/2026 (liste « à
 * revérifier » de `docs/seo/MOTS-CLES.md`), au format court et visuel. La
 * version migrée conseillait « un examen blanc gratuit » (un compte gratuit
 * n'en a pas) et donnait sans source une durée (20 à 40 minutes), « les 30
 * questions les plus posées », un « rapport d'assimilation » et ses critères,
 * et un horaire d'arrivée : rien de cela ne figure dans les sources
 * officielles lues, tout est retiré.
 * Sources lues le 04/12/2026 : service-public F2213 (vérifiée le 16/07/2026),
 * F39426 (vérifiée le 16/07/2026), F11926 (vérifiée le 01/01/2026) ;
 * Légifrance, annexe du décret n° 2012-127 (charte des droits et devoirs du
 * citoyen français).
 */
const article: Article = {
  slug: "entretien-naturalisation-2026-preparation-assimilation-prefecture",
  titre: "Entretien de naturalisation en préfecture : ce qui est vraiment vérifié, et comment vous préparer",
  titreSeo: "Entretien de naturalisation : ce qui est vérifié",
  resume: "L'entretien de naturalisation vérifie votre adhésion aux valeurs de la République. Ce qu'en disent les textes, la charte à signer, et la préparation.",
  chapo: "L'entretien de naturalisation est un rendez-vous en préfecture, après le dépôt d'un dossier complet. Il sert à ==vérifier votre adhésion aux principes et aux valeurs de la République==. Il ne remplace pas l'examen civique : les deux sont exigés. À la fin, vous signez la charte des droits et devoirs du citoyen français.",
  publieLe: "2026-06-25",
  modifieLe: "2026-12-04",
  minutes: 4,
  theme: "L'entretien d'assimilation de la naturalisation par décret : son but, la différence avec l'examen civique, la charte, la préparation et la suite",
  motsCles: [
    "entretien naturalisation",
    "entretien assimilation préfecture",
    "questions entretien naturalisation",
    "entretien naturalisation déroulement",
    "charte des droits et devoirs du citoyen français",
    "entretien ou examen civique différence",
  ],
  rubrique: "preparation",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/entretien-naturalisation-prefecture.webp",
    alt: "La façade de la préfecture du Rhône à Lyon, avec son horloge et le drapeau français sur le toit",
    largeur: 1024,
    hauteur: 768,
    credit: "marsupilami92, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/41538865@N06/9511898610",
  },
  blocs: [
    {
      type: "encadre",
      titre: "Article corrigé le 4 décembre 2026",
      texte: "Une version précédente présentait à tort comme gratuit un examen d'entraînement payant. Elle donnait aussi, sans source, une durée d'entretien, une liste de « questions les plus posées » et des critères de notation. Rien de cela ne figure dans les textes officiels : ces passages sont retirés. Tout ce qui suit a été relu sur service-public le 4 décembre 2026.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Qu'est-ce que l'entretien de naturalisation ?",
    },
    {
      type: "p",
      texte: "La naturalisation par décret, c'est la demande de nationalité française que vous faites auprès de l'État. Pour l'accorder, l'administration vérifie votre assimilation à la communauté française. Selon la [fiche F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213), elle le fait de deux façons : l'examen civique et un entretien à la préfecture (le service de l'État dans votre département). Les deux ne mesurent pas la même chose :",
    },
    {
      type: "comparaison",
      titre: "Deux épreuves, deux rôles",
      colonnes: [
        { titre: "L'examen civique", ton: "bleu", items: ["Un QCM de **40 questions**, en 45 minutes au plus.", "32 bonnes réponses pour réussir.", "Il vérifie vos connaissances sur la France.", "À passer avant de déposer le dossier."] },
        { titre: "L'entretien en préfecture", ton: "violet", items: ["Un rendez-vous, si votre demande est recevable.", "Il vérifie votre adhésion aux **principes et valeurs** de la République.", "Il se termine par la signature de la charte."] },
      ],
      legende: "Sources : service-public F39426 et F2213, lues le 04/12/2026.",
    },
    {
      type: "h2",
      texte: "Que faut-il avoir réuni avant l'entretien ?",
    },
    {
      type: "p",
      texte: "L'entretien vient après le dépôt et l'examen du dossier. Vous y arrivez donc avec les conditions déjà prouvées, dont le niveau de français et l'examen civique. Voici les chiffres officiels à connaître :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "B2", libelle: "niveau de français exigé, à l'oral et à l'écrit" },
        { valeur: "32 / 40", libelle: "bonnes réponses pour réussir l'examen civique" },
        { valeur: "255 €", libelle: "de timbre fiscal pour la demande (127,50 € en Guyane)" },
        { valeur: "18 mois", libelle: "au plus pour la décision" },
      ],
      source: "service-public [F11926](https://www.service-public.gouv.fr/particuliers/vosdroits/F11926), [F39426](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426) et [F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213), lues le 04/12/2026",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Si vous réussissez l'examen civique, il n'y a pas d'entretien.",
          vrai: false,
          explication: "Les deux sont exigés : l'examen civique et un entretien en préfecture (F2213).",
        },
        {
          texte: "Ne pas venir à l'entretien peut faire classer votre demande sans suite.",
          vrai: true,
          explication: "Sans raison légitime, la demande peut être classée sans suite, c'est-à-dire arrêtée sans décision (F2213).",
        },
        {
          texte: "Le niveau B1 suffit pour la naturalisation.",
          vrai: false,
          explication: "Il faut le niveau B2, à l'oral et à l'écrit, prouvé par un diplôme ou un test (F11926).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment vous préparer à l'entretien ?",
    },
    {
      type: "p",
      texte: "Aucune liste officielle des questions de l'entretien n'est publiée. Le texte qui dit le mieux ce que l'on attend de vous, c'est la [charte des droits et devoirs du citoyen français](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000025263486). Elle rappelle les principes, les valeurs et les symboles de la République, et vous la signez à la fin de l'entretien. Préparez-vous en quatre temps :",
    },
    {
      type: "etapes",
      titre: "Votre préparation, dans l'ordre",
      etapes: [
        { titre: "Relisez votre dossier", texte: "Vos dates, votre parcours, vos pièces : l'agent les a sous les yeux.", quand: "dès la convocation" },
        { titre: "Lisez la charte", texte: "Liberté, égalité, fraternité, laïcité : comprenez chaque principe avec vos mots.", quand: "la semaine avant" },
        { titre: "Révisez les valeurs", texte: "Les fiches officielles « Principes et valeurs de la République ».", quand: "la semaine avant" },
        { titre: "Venez à l'heure", texte: "Avec votre convocation. À la fin, vous signez la charte.", quand: "le jour J" },
      ],
    },
    {
      type: "appli",
      titre: "Les valeurs de la République sont au cœur de l'entretien : révisez-les",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les principes et valeurs de la République.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
      ecran: {
        thematique: "Principes et valeurs de la République",
        question: "Quel principe garantit la neutralité de l'État envers les religions ?",
        choix: ["La laïcité", "La fraternité", "La souveraineté"],
        reponse: 0,
        explication: "La laïcité : l'État ne reconnaît ni ne favorise aucune religion, et garantit la liberté de croire ou de ne pas croire.",
      },
    },
    {
      type: "h2",
      texte: "Que se passe-t-il après l'entretien ?",
    },
    {
      type: "p",
      texte: "L'administration a 18 mois au plus pour répondre, à partir du récépissé (le papier qui prouve le dépôt du dossier complet). Ce délai tombe à 12 mois si vous résidez en France depuis au moins 10 ans, et peut être prolongé une fois de 3 mois. Vous êtes prévenu par mail après la publication du décret au Journal officiel (F2213).",
    },
    {
      type: "p",
      texte: "Pour la suite, lisez [comment trouver votre décret de naturalisation](/articles/decret-de-naturalisation-trouver-et-apres), [l'examen civique de la naturalisation](/articles/examen-civique-naturalisation) et [les niveaux de français A2, B1 et B2](/articles/niveau-francais-a2-b1-b2-2026-titre-sejour-naturalisation). En cas de refus, [voici les recours possibles](/articles/naturalisation-francaise-refusee-2026-raisons-cachees-contester-recours) ; pour votre cas, une association agréée ou un avocat vous conseillera.",
    },
  ],
  faq: [
    {
      question: "Comment se passe l'entretien de naturalisation ?",
      reponse: "C'est un rendez-vous à la préfecture, si votre demande est recevable. Il vérifie votre assimilation à la communauté française, notamment votre adhésion aux principes et aux valeurs de la République. À la fin, vous signez la charte des droits et devoirs du citoyen français (fiche F2213).",
    },
    {
      question: "Quelles questions sont posées à l'entretien de naturalisation ?",
      reponse: "Aucune liste officielle n'est publiée. L'entretien porte sur votre adhésion aux principes et valeurs de la République, que rappelle la charte des droits et devoirs du citoyen français. Les connaissances sur la France sont vérifiées à part, par l'examen civique de 40 questions.",
    },
    {
      question: "Combien de temps après l'entretien de naturalisation a-t-on la réponse ?",
      reponse: "Aucun délai n'est fixé à partir de l'entretien. L'administration a 18 mois au plus à partir du récépissé, ou 12 mois après 10 ans de résidence en France, prolongeables une fois de 3 mois. Vous êtes prévenu par mail après la publication du décret au Journal officiel.",
    },
  ],
  sources: [
    {
      titre: "Service-public F2213 : naturalisation française par décret (entretien, charte, timbre, délais ; vérifiée le 16/07/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Service-public F39426 : naturalisation française, comment passer l'examen civique ? (vérifiée le 16/07/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Service-public F11926 : nationalité française, comment justifier de son niveau en français ? (vérifiée le 01/01/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11926",
      type: "officiel",
      luLe: "2026-12-04",
    },
    {
      titre: "Légifrance : charte des droits et devoirs du citoyen français, annexe du décret n° 2012-127 du 30 janvier 2012",
      url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000025263486",
      type: "juridique",
      luLe: "2026-12-04",
    },
  ],
};

export default article;
