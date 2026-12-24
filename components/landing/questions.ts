import type { QuestionReponse } from '@/components/landing/QuestionsReponses';

/**
 * Les questions de l'accueil. Chaque réponse vient d'un article du site, qui
 * cite sa source officielle (service-public F39530, arrêté du 10/10/2025,
 * réponse ministérielle n° 11488).
 */
export const QUESTIONS_ACCUEIL: readonly QuestionReponse[] = [
  {
    question: "Qu'est-ce que le test civique ?",
    reponse:
      "C'est l'examen civique : 40 questions à choix multiples, en français, en 45 minutes au plus. Il est obligatoire depuis le 1er janvier 2026 pour une première carte de séjour pluriannuelle, une première carte de résident ou la naturalisation française.",
    lien: { href: '/articles/tout-savoir-examen-civique-2026', texte: "Tout savoir sur l'examen civique" },
  },
  {
    question: 'Quels sont les thèmes du test civique ?',
    reponse:
      'Il y a 5 thèmes : principes et valeurs de la République (11 questions), institutions (6), droits et devoirs (11), histoire, géographie et culture (8), vivre dans la société française (4). 12 questions sur 40 décrivent une situation de la vie courante.',
    lien: { href: '/articles/examen-civique-2026-exemples-questions-corrigees', texte: 'Voir des exemples de questions corrigées' },
  },
  {
    question: 'Combien coûte le test civique ?',
    reponse:
      "De 60 à 80 € selon le centre, d'après le ministère de l'Intérieur. Vous payez à chaque passage, même après un échec.",
    lien: { href: '/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture', texte: "Le prix de l'examen en détail" },
  },
  {
    question: 'Où passer le test civique ?',
    reponse:
      "Dans un centre agréé par le ministère de l'Intérieur. Deux organismes les gèrent : la CCI Paris Île-de-France et France Éducation international.",
    lien: { href: '/articles/centres-agrees-examen-civique-2026', texte: 'Trouver un centre agréé' },
  },
  {
    question: "Peut-on repasser le test en cas d'échec ?",
    reponse:
      "Oui, autant de fois que nécessaire, avec 24 heures d'attente entre deux passages. Chaque passage se paie. Une fraude peut vous interdire l'examen pendant 2 ans.",
    lien: { href: '/articles/rater-examen-civique-2026-repasser-delai-cout-themes-echec', texte: 'Que faire après un échec' },
  },
  {
    question: "Combien de temps l'attestation de réussite est-elle valable ?",
    reponse:
      "Elle n'a pas de durée de validité. Vous la recevez en ligne après l'examen, au format PDF, et vous la joignez à votre dossier.",
    lien: { href: '/articles/resultat-examen-civique', texte: "Recevoir et lire son résultat" },
  },
];
