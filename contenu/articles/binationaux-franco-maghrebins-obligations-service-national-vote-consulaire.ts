import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026, puis réécrit en entier par le robot éditorial le
 * 07/12/2026 (`docs/seo/ROBOT.md`), au format court et visuel, même adresse.
 * Raison : page « Explorée, actuellement non indexée » malgré six demandes
 * d'indexation (du 05/11 au 06/12), environ 2 600 mots sans aucune source
 * officielle datée, un montant sans source, aucun lien interne. Retirés faute
 * de source officielle : la règle du service national algérien attribuée au
 * ministère algérien, les règles de vote consulaire, de succession et le
 * montant cité. Sources lues le 07/12/2026 : service-public F334, F870, F871 ;
 * diplomatie.gouv.fr (double nationalité ; recensement et JDC à l'étranger ;
 * rôle d'un consulat ; Tunisie, entrée et séjour) ; Légifrance (avenant
 * franco-tunisien, décret n° 2007-1092) ; impots.gouv.fr (résident de France,
 * conventions internationales) ; CLEISS (conventions avec l'Algérie, le Maroc
 * et la Tunisie).
 */
const article: Article = {
  slug: "binationaux-franco-maghrebins-obligations-service-national-vote-consulaire",
  titre: "Double nationalité Algérie, Maroc, Tunisie : ce qui change une fois Français",
  titreSeo: "Binationaux franco-maghrébins : vos obligations",
  resume: "Devenu Français en gardant votre nationalité algérienne, marocaine ou tunisienne : service national, JDC, impôts, retraite et voyages, règle par règle.",
  chapo: "Vous pouvez devenir Français ==sans renoncer== à votre nationalité algérienne, marocaine ou tunisienne. En France, vous avez alors tous les droits et toutes les obligations d'un Français. Dans votre autre pays, vous êtes en général traité comme l'un de ses citoyens : c'est là que se trouvent les pièges.",
  publieLe: "2026-04-01",
  modifieLe: "2026-12-07",
  minutes: 5,
  theme: "Les obligations des binationaux franco-algériens, franco-marocains et franco-tunisiens : double nationalité, service national, JDC, impôts, retraite, protection consulaire",
  motsCles: [
    "binationaux franco-maghrébins",
    "double nationalité franco-algérienne",
    "double nationalité franco-tunisienne",
    "double nationalité franco-marocaine",
    "service national double nationalité",
    "binational protection consulaire",
    "double nationalité impôts",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/binationaux-passeport-francais.webp",
    alt: "Couverture bordeaux d'un ancien passeport français, avec l'inscription « République française » et l'emblème doré",
    largeur: 1200,
    hauteur: 1583,
    credit: "DFMNE404, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:French_passport_EEC.jpg",
    position: "50% 40%",
  },
  blocs: [
    {
      type: "h2",
      texte: "Pouvez-vous garder votre nationalité d'origine ?",
    },
    {
      type: "p",
      texte: "Oui. La naturalisation, c'est la décision qui vous donne la nationalité française. Selon [service-public (F334)](https://www.service-public.gouv.fr/particuliers/vosdroits/F334), « la loi française n'exige pas qu'un étranger devenu Français renonce à sa nationalité d'origine ». Vous devenez binational : vous avez deux nationalités. Mais chaque pays vous voit d'abord comme l'un des siens.",
    },
    {
      type: "comparaison",
      titre: "Un binational, vu par chaque pays",
      colonnes: [
        { titre: "En France", ton: "bleu", items: ["Vous avez **tous les droits et obligations** d'un Français.", "Vous ne pouvez pas faire valoir votre autre nationalité."] },
        { titre: "Dans votre autre pays", ton: "ambre", items: ["Vous êtes en général traité comme **son seul ressortissant**.", "La France ne peut pas vous y protéger officiellement."] },
      ],
      legende: "Source : service-public, F334, vérifiée le 19/06/2025, lue le 07/12/2026.",
    },
    {
      type: "h2",
      texte: "Service national et JDC : quelles obligations ?",
    },
    {
      type: "p",
      texte: "Le service national, ce sont les obligations d'un jeune envers l'armée de son pays. Selon [diplomatie.gouv.fr](https://www.diplomatie.gouv.fr/fr/services-aux-francaises-et-aux-francais/vie-administrative-et-elections/documents-officiels-a-l-etranger/recensement-et-journee-defense-et-citoyennete), un binational y est en principe soumis ==dans les deux pays==. Une convention, c'est un accord signé entre deux États : elle peut le dispenser d'un des deux.",
    },
    {
      type: "comparaison",
      titre: "Les accords avec la France",
      colonnes: [
        { titre: "Algérie", ton: "vert", items: ["Accord du **11 octobre 1983**.", "Il dispense d'un des deux services nationaux."] },
        { titre: "Tunisie", ton: "vert", items: ["Convention de **1982**, avenant de 2003.", "Service dans le pays de **résidence habituelle**, sauf choix de l'autre avant 20 ans."] },
        { titre: "Maroc", ton: "gris", items: ["**Aucun accord** dans la liste officielle.", "Renseignez-vous auprès du consulat du Maroc."] },
      ],
      legende: "Sources : diplomatie.gouv.fr, mis à jour le 03/08/2026 ; Légifrance, décret n° 2007-1092 (avenant franco-tunisien, articles 2 et 4) ; lus le 07/12/2026.",
    },
    {
      type: "p",
      texte: "Côté français, il y a aussi la JDC, la journée défense et citoyenneté. Si vous devenez Français entre 16 et 25 ans, vous devez faire votre recensement citoyen, l'inscription à la mairie qui prépare cette journée ([F870](https://www.service-public.gouv.fr/particuliers/vosdroits/F870)) :",
    },
    {
      type: "etapes",
      titre: "Devenu Français entre 16 et 25 ans",
      etapes: [
        { titre: "Recensez-vous", texte: "À la mairie ou en ligne.", quand: "dans le mois qui suit, avant 25 ans" },
        { titre: "Attendez la convocation", texte: "Elle donne la date et le lieu de votre JDC.", quand: "3 à 9 mois après" },
        { titre: "Gardez le certificat", texte: "Il est demandé pour le permis de conduire et les examens avant 25 ans." },
      ],
    },
    {
      type: "h2",
      texte: "Impôts et retraite : où vous vivez compte plus que votre passeport",
    },
    {
      type: "p",
      texte: "Vos impôts dépendent de votre résidence fiscale, pas de vos nationalités. Selon [impots.gouv.fr](https://www.impots.gouv.fr/resident-de-france), vous êtes résident de France si votre foyer, votre activité principale ou le centre de vos intérêts économiques y est. La France a une [convention fiscale](https://www.impots.gouv.fr/les-conventions-internationales) avec chacun des trois pays, pour éviter de payer deux fois.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec deux nationalités, vous payez forcément vos impôts dans les deux pays.",
          vrai: false,
          explication: "C'est la résidence fiscale qui compte, et une convention fiscale existe avec l'Algérie, le Maroc et la Tunisie.",
        },
        {
          texte: "Vos années de travail en Algérie, au Maroc ou en Tunisie peuvent compter pour votre retraite.",
          vrai: true,
          explication: "Une convention de sécurité sociale lie la France à chacun des trois pays (CLEISS). Pour l'Algérie et la Tunisie, chaque pays paie les années travaillées chez lui.",
        },
      ],
    },
    {
      type: "p",
      texte: "Le CLEISS est l'organisme public qui explique ces conventions de sécurité sociale. Ses fiches pour l'[Algérie](https://www.cleiss.fr/docs/textes/conv_algerie.html), le [Maroc](https://www.cleiss.fr/docs/textes/conv_maroc.html) et la [Tunisie](https://www.cleiss.fr/docs/textes/conv_tunisie.html) disent ce qui est prévu pour la maladie, la famille et la retraite. Pour votre propre retraite, demandez votre relevé de carrière à votre caisse.",
    },
    {
      type: "appli",
      titre: "Vous préparez votre naturalisation ? L'examen civique vient avant le passeport",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
      ],
      lien: "cours",
    },
    {
      type: "h2",
      texte: "Voyager dans votre autre pays : les deux pièges",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Le consulat de France ne peut pas assurer officiellement votre protection dans le pays dont vous avez aussi la nationalité ([diplomatie.gouv.fr](https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/informations-pratiques/assistance-aux-francais/le-role-d-un-consulat/), mis à jour le 30/11/2026).",
        "En Tunisie, un Franco-Tunisien montre un passeport tunisien valide à l'entrée et à la sortie. Pour revenir en France, il lui faut aussi un document français valide ([diplomatie.gouv.fr](https://www.diplomatie.gouv.fr/fr/information-par-pays/tunisie/conseils-aux-voyageurs-entree-sejour), mis à jour le 01/12/2026).",
      ],
    },
    {
      type: "p",
      texte: "Avant de partir, vérifiez la validité de vos deux passeports. Une fois Français, pensez aussi à [vous inscrire sur les listes électorales](/articles/inscription-listes-electorales-naturalise). Pour la suite de votre dossier, lisez [comment trouver votre décret de naturalisation](/articles/decret-de-naturalisation-trouver-et-apres) et [les pays qui n'acceptent pas la double nationalité](/articles/double-nationalite-france-2026-pays-interdisent-risques-declaration).",
    },
  ],
  faq: [
    {
      question: "Peut-on avoir la double nationalité française et algérienne ?",
      reponse: "Oui. La loi française n'oblige pas un étranger devenu Français à renoncer à sa nationalité d'origine (service-public, F334). En France, vous êtes considéré comme Français ; en Algérie, vous êtes en général considéré comme Algérien. Pour la loi algérienne, renseignez-vous auprès du consulat d'Algérie.",
    },
    {
      question: "Un binational doit-il faire son service militaire dans les deux pays ?",
      reponse: "En principe, un binational est soumis au service national des deux pays. Des accords en dispensent d'un des deux : avec l'Algérie (1983) et avec la Tunisie (1982, avenant de 2003). Aucun accord avec le Maroc ne figure dans la liste de diplomatie.gouv.fr.",
    },
    {
      question: "Le consulat de France peut-il aider un binational au Maroc ?",
      reponse: "Le consulat ne peut pas assurer officiellement votre protection dans un pays dont vous avez aussi la nationalité, selon diplomatie.gouv.fr. Là-bas, vous êtes en général traité comme un ressortissant de ce pays. Voyagez avec des papiers valides des deux pays et gardez les numéros d'urgence.",
    },
  ],
  sources: [
    {
      titre: "Service-public : Peut-on avoir plusieurs nationalités en France ? (F334, vérifiée le 19/06/2025)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F334",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Service-public : Recensement citoyen (F870, vérifiée le 19/10/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F870",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Service-public : Journée défense et citoyenneté (F871, vérifiée le 14/04/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F871",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Diplomatie.gouv.fr : Recensement et journée défense et citoyenneté (doubles nationaux, accords avec l'Algérie et la Tunisie), mis à jour le 03/08/2026",
      url: "https://www.diplomatie.gouv.fr/fr/services-aux-francaises-et-aux-francais/vie-administrative-et-elections/documents-officiels-a-l-etranger/recensement-et-journee-defense-et-citoyennete",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Diplomatie.gouv.fr : En savoir plus sur la double nationalité, mis à jour le 29/05/2026",
      url: "https://www.diplomatie.gouv.fr/fr/services-aux-francaises-et-aux-francais/preparer-son-expatriation/vie-administrative-et-elections/nationalite-francaise/en-savoir-plus-sur-la-double-nationalite",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Diplomatie.gouv.fr : Le rôle d'un consulat, mis à jour le 30/11/2026",
      url: "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/informations-pratiques/assistance-aux-francais/le-role-d-un-consulat/",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Diplomatie.gouv.fr : Tunisie, entrée et séjour (binationaux), mis à jour le 01/12/2026",
      url: "https://www.diplomatie.gouv.fr/fr/information-par-pays/tunisie/conseils-aux-voyageurs-entree-sejour",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : décret n° 2007-1092 (avenant à la convention franco-tunisienne sur le service national, articles 2 et 4)",
      url: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000001499959",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Légifrance : décret n° 84-1087 du 5 décembre 1984 (publication de l'accord franco-algérien du 11 octobre 1983 sur le service national)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000516193",
      type: "juridique",
      luLe: "2026-12-07",
    },
    {
      titre: "Impots.gouv.fr : Résident de France (critères de la résidence fiscale)",
      url: "https://www.impots.gouv.fr/resident-de-france",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "Impots.gouv.fr : Les conventions internationales (Algérie, Maroc, Tunisie)",
      url: "https://www.impots.gouv.fr/les-conventions-internationales",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "CLEISS : Convention de sécurité sociale France-Algérie",
      url: "https://www.cleiss.fr/docs/textes/conv_algerie.html",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "CLEISS : Convention de sécurité sociale France-Maroc",
      url: "https://www.cleiss.fr/docs/textes/conv_maroc.html",
      type: "officiel",
      luLe: "2026-12-07",
    },
    {
      titre: "CLEISS : Convention de sécurité sociale France-Tunisie",
      url: "https://www.cleiss.fr/docs/textes/conv_tunisie.html",
      type: "officiel",
      luLe: "2026-12-07",
    },
  ],
};

export default article;
