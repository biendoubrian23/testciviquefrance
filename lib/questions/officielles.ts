import type { ThemeExamen } from '@/lib/questions';
import donnees from './officielles.json';

/**
 * Les questions de connaissance que le ministère de l'Intérieur publie, avec notre réponse courte.
 *
 * Relevé du 27/12/2026 : les deux pages du portail de la formation civique (CSP et CR) et le PDF de la
 * naturalisation, dont l'empreinte est celle que data.gouv.fr annonce. Le ministère publie les questions,
 * jamais les réponses : elles sont écrites par nous, d'après les fiches de révision officielles, puis
 * relues à l'aveugle le même jour. `r` est `null` quand la question seule admet plusieurs réponses
 * (quatre questions) : elle ne va pas dans le PDF, et le PDF le dit.
 */
export type Liste = 'CSP' | 'CR' | 'NAT';

export interface QuestionOfficielle {
  n: number;
  theme: ThemeExamen;
  listes: Liste[];
  q: string;
  r: string | null;
  /** Le rang dans `SOURCES`. */
  s: number | null;
}

export const RELEVE = '2026-12-27';
export const OFFICIELLES = donnees.questions as QuestionOfficielle[];
export const SOURCES = donnees.sources as [titre: string, url: string][];
export const THEMES_OFFICIELS: readonly ThemeExamen[] = ['principes', 'institutions', 'droits', 'histoire', 'societe'];

export interface ListeOfficielle {
  liste: Liste;
  /** Le nom de la démarche dans une phrase. */
  nom: string;
  court: string;
  /** Le nombre de lignes de la liste publiée. Une question de la CSP et une de la naturalisation y sont deux fois. */
  publiees: number;
  /** La date, telle que la source permet de la dire. */
  date: string;
  url: string;
  pdf: string;
}

const PORTAIL = 'https://formation-civique.interieur.gouv.fr/examen-civique/liste-officielle-des-questions-de-connaissance';

export const LISTES: Record<Liste, ListeOfficielle> = {
  CSP: {
    liste: 'CSP', nom: 'la carte de séjour pluriannuelle', court: 'Carte pluriannuelle', publiees: 191,
    date: 'liste en ligne sur le site du ministère, relevée le 27 décembre 2026', url: `${PORTAIL}-csp/`,
    pdf: '/ressources/questions-examen-civique-carte-pluriannuelle.pdf',
  },
  CR: {
    liste: 'CR', nom: 'la carte de résident', court: 'Carte de résident', publiees: 209,
    date: 'liste en ligne sur le site du ministère, relevée le 27 décembre 2026', url: `${PORTAIL}-cr/`,
    pdf: '/ressources/questions-examen-civique-carte-resident.pdf',
  },
  NAT: {
    liste: 'NAT', nom: 'la naturalisation', court: 'Naturalisation', publiees: 259,
    date: 'liste du ministère datée du 12 décembre 2025, relevée le 27 décembre 2026',
    url: 'https://www.immigration.interieur.gouv.fr/sites/dgef/files/medias/documents/2026-01/examen-civique-naturalisation-questions-de-connaissance-20251212.pdf',
    pdf: '/ressources/questions-examen-civique-naturalisation.pdf',
  },
};

export const questionsDeLaListe = (liste: Liste) => OFFICIELLES.filter((q) => q.listes.includes(liste));
