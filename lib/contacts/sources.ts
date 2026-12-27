import { LISTES } from '@/lib/questions/officielles';

/** Les sources communes aux pages des ressources, relues le 27/12/2026. */
export const SOURCES_LISTES = (['CSP', 'CR', 'NAT'] as const).map((l) => ({ titre: `Ministère de l’Intérieur, questions de connaissance pour ${LISTES[l].nom}`, url: LISTES[l].url, date: LISTES[l].date }));
export const SOURCE_EXAMEN = {
  titre: 'Ministère de l’Intérieur, l’examen civique : thèmes, durée et seuil de réussite',
  url: 'https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/',
  date: 'relu le 27 décembre 2026',
};
