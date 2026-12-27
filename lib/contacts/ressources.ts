import { questionsDeLaListe, LISTES } from '@/lib/questions/officielles';
import type { Demarche } from './cerveau';

/** Les trois ressources gratuites : leur page, leur nom, et les mots exacts de l'accord. */
export type IdRessource = 'pdf' | 'planning' | 'defi';
export const RESSOURCES: Record<IdRessource, { page: string; nom: string; /** « Je reçois … » */ mon: string }> = {
  pdf: { page: '/examen-civique-pdf', nom: 'Les questions officielles avec réponses', mon: 'mon PDF' },
  planning: { page: '/planning-revision-examen-civique', nom: 'Le planning de révision', mon: 'mon planning' },
  defi: { page: '/defi-7-jours', nom: 'Le défi 7 jours', mon: 'mon défi' },
};
export const estRessource = (x: unknown): x is IdRessource => typeof x === 'string' && Object.hasOwn(RESSOURCES, x);

/** Combien de questions dans le PDF d'une démarche. Calculé sur le serveur : le fichier des questions ne part pas au navigateur. */
export const comptePdf = (d: Demarche) => questionsDeLaListe(d).filter((q) => q.r).length;
export const nomDemarche = (d: Demarche) => LISTES[d].nom;
