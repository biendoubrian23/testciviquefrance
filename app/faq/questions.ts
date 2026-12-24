import type { QuestionReponse } from '@/components/landing/QuestionsReponses';
import { ESSAI, EXAMEN, FORMULES, GRATUIT, PRIX_PASSAGE } from '@/lib/offres';

const { premium, standard, examen } = FORMULES;

type Rubrique = {
  /** L'ancre de la rubrique : la page contact y renvoie. */
  id: string;
  titre: string;
  questions: readonly QuestionReponse[];
};

const QUESTIONS_ESSAI: readonly QuestionReponse[] = [
  {
    question: "Y a-t-il une période d'essai gratuite ?",
    reponse: `Oui : ${ESSAI} avec ${premium.nom} ou ${standard.nom}. Vous payez 0 € le premier jour. Ensuite, l'abonnement commence, au prix de ${premium.prix} ou ${standard.prix} ${standard.periode}. Si vous arrêtez avant la fin du jour gratuit, vous ne payez rien.`,
    lien: { href: '/tarifs', texte: 'Voir les formules' },
  },
  {
    question: 'Que peut-on faire sans payer ?',
    reponse: `Le test gratuit de 10 questions, sans compte. Avec un compte gratuit : vos corrections, le premier niveau des ${GRATUIT.themes} thèmes et un mini examen de 10 questions. Les articles sont en accès libre.`,
  },
  {
    question: 'Quelles sont les différentes formules ?',
    reponse: `${premium.nom} : ${premium.accroche}, ${premium.prix} ${premium.periode}. ${standard.nom} : ${standard.accroche}, ${standard.prix} ${standard.periode}. Les deux ouvrent tous les niveaux et les fiches de révision. ${examen.nom} : ${examen.accroche}, ${examen.prix}, ${examen.periode}.`,
  },
];

/** Aussi sur `/tarifs`, qui explique déjà le jour gratuit au-dessus. */
export const QUESTIONS_ABONNEMENT: readonly QuestionReponse[] = [
  {
    question: "Comment fonctionnent les examens blancs de l'abonnement ?",
    reponse: `Vous avez ${premium.accroche} avec ${premium.nom}, et ${standard.accroche} avec ${standard.nom}. Le compte repart à chaque renouvellement. Un examen non utilisé n'est pas reporté.`,
  },
  {
    question: "Que se passe-t-il si j'épuise mes examens blancs ?",
    reponse: `Vous pouvez attendre la semaine suivante, ou prendre le ${examen.nom} : 2 examens de plus pour ${examen.prix}. Il s'ajoute à votre abonnement.`,
  },
  {
    question: 'Le Pack Examen expire-t-il ?',
    reponse:
      "Non. Vous passez vos 2 examens blancs quand vous voulez. Ce pack n'ouvre pas les niveaux d'entraînement.",
  },
  {
    question: 'Les abonnements se renouvellent-ils automatiquement ?',
    reponse: "Oui, chaque semaine, au même prix, jusqu'à ce que vous l'arrêtiez. Le Pack Examen se paie une seule fois.",
  },
  {
    question: 'Comment arrêter mon abonnement ?',
    reponse:
      "Dans votre espace, ouvrez « Mon abonnement », puis « Gérer mon abonnement ». Vous gardez l'accès jusqu'à la fin de la semaine déjà payée. Rien d'autre n'est prélevé.",
  },
  {
    question: 'Puis-je passer de Standard à Premium ?',
    reponse:
      "Oui, à tout moment. Votre abonnement Standard s'arrête et Premium commence tout de suite. La semaine Standard déjà payée n'est pas remboursée. Pour passer de Premium à Standard, arrêtez d'abord Premium.",
  },
  {
    question: 'Puis-je obtenir un remboursement ?',
    reponse:
      "Une semaine commencée n'est pas remboursée. Si vous n'avez pas utilisé l'abonnement, ou si un problème technique vous a bloqué, écrivez-nous. Les règles complètes sont dans les conditions générales de vente.",
    lien: { href: '/cgv', texte: 'Lire les conditions générales de vente' },
  },
];

/**
 * Les réponses sur l'examen viennent des articles du site, qui citent leurs
 * sources (service-public F39530, F11926, arrêté du 10/10/2025, réponse
 * ministérielle n° 11488). Celles sur les formules viennent de `lib/offres.ts`
 * et des CGV.
 */
export const RUBRIQUES_FAQ: readonly Rubrique[] = [
  {
    id: 'examen',
    titre: "L'examen civique",
    questions: [
      {
        question: "Qu'est-ce que l'examen civique français ?",
        reponse: `Un examen de ${EXAMEN.questions} questions à choix multiples, en français, en ${EXAMEN.minutes} minutes au plus. Il faut ${EXAMEN.seuil} bonnes réponses, soit 80 %.`,
        lien: { href: '/articles/tout-savoir-examen-civique-2026', texte: "Tout savoir sur l'examen civique" },
      },
      {
        question: "Qui est concerné par l'examen civique ?",
        reponse:
          'Les personnes qui demandent une première carte de séjour pluriannuelle, une première carte de résident ou la nationalité française.',
        lien: { href: '/eligibilite-examen-civique', texte: 'Vérifier votre situation' },
      },
      {
        question: "Depuis quand l'examen civique est-il obligatoire ?",
        reponse: 'Depuis le 1er janvier 2026, pour les titres de séjour concernés et pour la naturalisation.',
      },
      {
        question: "Quelles sont les 5 thématiques officielles de l'examen ?",
        reponse:
          'Principes et valeurs de la République (11 questions), institutions (6), droits et devoirs (11), histoire, géographie et culture (8), vivre dans la société française (4). Parmi ces 40 questions, 12 sont des mises en situation.',
        lien: { href: '/articles/examen-civique-2026-exemples-questions-corrigees', texte: 'Des exemples de questions corrigées' },
      },
      {
        question: "Comment se déroule l'examen civique ?",
        reponse:
          "Dans un centre agréé, sur ordinateur ou tablette, entre 8 heures et 20 heures. Un candidat en retard n'est pas admis. Une fraude peut vous interdire l'examen pendant 2 ans.",
        lien: { href: '/articles/documents-test-civique-2026-convocation-piece-identite', texte: "Les documents à apporter" },
      },
      {
        question: "Combien coûte l'examen civique ?",
        reponse: `De ${PRIX_PASSAGE} selon le centre. Ce prix se paie à chaque passage, même après un échec.`,
        lien: { href: '/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture', texte: "Le prix de l'examen en détail" },
      },
      {
        question: "Peut-on repasser l'examen civique ?",
        reponse: "Oui, autant de fois que nécessaire, avec 24 heures d'attente entre deux passages.",
        lien: { href: '/articles/rater-examen-civique-2026-repasser-delai-cout-themes-echec', texte: 'Que faire après un échec' },
      },
    ],
  },
  {
    id: 'titres',
    titre: 'Titres de séjour et naturalisation',
    questions: [
      {
        question: "Je demande une carte de séjour pluriannuelle, dois-je passer l'examen ?",
        reponse:
          "Oui, pour une première carte pluriannuelle, si vous avez signé un contrat d'intégration républicaine. Il faut aussi le niveau A2 en français. Le renouvellement n'est pas concerné.",
        lien: { href: '/articles/examen-civique-obligatoire-carte-sejour-pluriannuelle-2026', texte: "L'examen pour la carte pluriannuelle" },
      },
      {
        question: 'Je demande une carte de résident (10 ans), quelles sont les conditions ?',
        reponse:
          "Pour une première carte de résident, il faut réussir l'examen civique et avoir le niveau B1 en français. D'autres conditions existent selon votre situation.",
        lien: { href: '/articles/examen-civique-carte-de-resident', texte: "L'examen pour la carte de résident" },
      },
      {
        question: "Je souhaite me faire naturaliser, l'examen est-il le même ?",
        reponse:
          "Le format est le même : 40 questions, 32 bonnes réponses. Les questions sont adaptées à la naturalisation. Il faut aussi le niveau B2 en français, à l'oral et à l'écrit, et passer un entretien.",
        lien: { href: '/articles/examen-civique-naturalisation', texte: "L'examen pour la naturalisation" },
      },
      {
        question: "Y a-t-il des personnes dispensées de l'examen civique ?",
        reponse:
          "Oui. Pour un titre de séjour, les personnes de 65 ans et plus et les bénéficiaires d'une protection internationale sont dispensés. D'autres cas existent, par exemple pour raison de santé.",
        lien: { href: '/articles/dispense-examen-civique-2026-qui-est-exempte-age-refugie-accords', texte: 'Tous les cas de dispense' },
      },
    ],
  },
  {
    id: 'preparation',
    titre: 'Se préparer',
    questions: [
      {
        question: "Comment se préparer efficacement à l'examen civique ?",
        reponse:
          "Faites d'abord le test gratuit pour voir vos points faibles. Révisez ensuite thème par thème, puis passez des examens blancs de 40 questions en 45 minutes. Commencez par les valeurs et les droits et devoirs : 22 questions sur 40.",
        lien: { href: '/test-gratuit', texte: 'Faire le test gratuit' },
      },
      {
        question: 'Combien de temps faut-il pour se préparer ?',
        reponse: 'Aucun texte ne fixe de durée. Nous proposons un plan de 4 semaines, avec environ 30 minutes par jour.',
        lien: { href: '/articles/preparer-examen-civique', texte: 'Le plan en 4 semaines' },
      },
      {
        question: "Vos examens blancs ressemblent-ils à l'examen réel ?",
        reponse:
          "Ils suivent le même format : 40 questions, 4 réponses possibles, 45 minutes, les mêmes thèmes. Nous avons écrit plus de 1 000 questions d'après la liste officielle 2026. Le jour de l'examen, les vôtres peuvent être différentes.",
      },
      {
        question: 'Quels sont les sujets les plus importants à réviser ?',
        reponse:
          "La devise et les symboles, la laïcité, l'égalité entre les femmes et les hommes, le président et le Parlement, les grandes dates (1789, 1905, 1944, 1958), les droits et les devoirs.",
        lien: { href: '/articles/erreurs-frequentes-test-civique-2026-pieges-qcm', texte: 'Les pièges du QCM' },
      },
    ],
  },
  {
    id: 'formules',
    titre: 'Formules et abonnement',
    questions: [...QUESTIONS_ESSAI, ...QUESTIONS_ABONNEMENT],
  },
  {
    id: 'compte',
    titre: 'Compte et paiement',
    questions: [
      {
        question: 'Comment créer un compte ?',
        reponse: "Avec votre adresse e-mail et un mot de passe, ou avec Google. C'est gratuit, et aucune carte n'est demandée.",
        lien: { href: '/signup', texte: 'Créer un compte gratuit' },
      },
      {
        question: 'Quels moyens de paiement acceptez-vous ?',
        reponse: 'La carte bancaire, par Stripe. Votre numéro de carte ne passe jamais par notre site.',
      },
      {
        question: 'Comment modifier ma carte bancaire ?',
        reponse:
          'Dans votre espace, ouvrez « Mon abonnement », puis « Gérer mon abonnement ». Vous y changez votre carte et vous retrouvez vos factures.',
      },
      {
        question: "Puis-je m'entraîner depuis mon téléphone ?",
        reponse: "Oui, et aussi sur tablette et ordinateur. Le vrai examen, lui, se passe dans un centre agréé.",
      },
      {
        question: 'Test Civique France est-il un site officiel ?',
        reponse:
          "Non. C'est un site privé, sans lien avec l'État. Nous suivons le programme fixé par l'arrêté du 10 octobre 2025. Pour vos démarches, la référence est service-public.gouv.fr.",
        lien: { href: '/a-propos', texte: 'Qui sommes-nous' },
      },
      {
        question: 'Que faites-vous de mes données ?',
        reponse: 'Elles servent à faire marcher votre compte. La liste complète, et vos droits, sont dans notre politique de confidentialité.',
        lien: { href: '/politique-confidentialite', texte: 'Lire la politique de confidentialité' },
      },
    ],
  },
];
