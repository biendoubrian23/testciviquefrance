import type { IdRessource } from './ressources';

/**
 * Les mots exacts de l'accord : les mêmes sous le formulaire et dans la base, à côté de la date et de la page.
 * Deux boutons, un vrai choix, aucune case cochée d'avance. Changer une phrase ici ne change rien pour qui a
 * déjà dit oui : son texte à lui est gardé tel qu'il l'a lu.
 */
export function boutons(id: IdRessource): { tout: string; seul: string; phrase: string } {
  if (id === 'defi') {
    return {
      tout: 'Recevoir une question par jour',
      seul: 'Seulement les 7 questions, sans autre e-mail',
      phrase: 'Une question par jour pendant 7 jours, puis nos conseils et nos offres selon votre date d’examen. Un clic suffit pour arrêter.',
    };
  }
  const mon = id === 'pdf' ? 'mon PDF' : 'mon planning';
  return {
    tout: `Recevoir ${mon} et le défi 7 jours`,
    seul: `Seulement ${mon}`,
    phrase: 'Avec le défi : une question par jour pendant 7 jours, puis nos conseils et nos offres selon votre date d’examen. Un clic suffit pour arrêter.',
  };
}
export const texteLu = (id: IdRessource) => `${boutons(id).phrase} [${boutons(id).tout}]`;
