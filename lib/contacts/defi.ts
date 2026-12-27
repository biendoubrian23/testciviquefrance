import type { QuestionDefi, ThemeExamen } from '@/lib/questions';
import { JOURS_DEFI, pointsFaibles, type Contact, type ReponseDefi } from './cerveau';

/** La question du jour 1, la même pour tous sur la page publique : une mise en situation, comme 12 questions sur 40 le jour J. */
export const QUESTION_PUBLIQUE = '10704';
export type Banque = Map<string, QuestionDefi>;
export type Choisie = Pick<ReponseDefi, 'question' | 'theme' | 'niveau'>;

const fiche = (q: QuestionDefi): Choisie => ({ question: String(q.id), theme: q.theme, niveau: q.niveau });
/** Un nombre stable tiré d'un texte : la même personne retrouve toujours la même question. */
const graine = (t: string) => [...t].reduce((n, c) => Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
/** Sans rien savoir : un thème par jour, puis on revient sur les plus lourds de l'examen (11 questions chacun). */
const TOUR: ThemeExamen[] = ['principes', 'droits', 'institutions', 'histoire', 'societe', 'droits', 'principes'];
/** Avec un point faible connu : un jour sur deux pour lui. */
const PLACES = [0, 1, 0, 2, 0, 3, 0];
/** Au programme, donc dans l'espace. Pas dans une boîte aux lettres un matin, sans prévenir. */
const GRAVE = /esclav|excision|viol|meurtre|tuer|gifle|suicide|frapp|agress|forcé/i;

/**
 * La question du jour. Une erreur ramène le même sujet deux jours plus tard ; une réussite passe au sujet suivant du thème.
 * Jamais deux fois la même question.
 */
export function questionDuJour(jour: number, p: Pick<Contact, 'id' | 'defi' | 'faibles'>, banque: Banque): Choisie {
  const deja = p.defi.find((d) => d.jour === jour);
  if (deja) return deja;
  if (jour === 1 && p.faibles.length === 0) return fiche(banque.get(QUESTION_PUBLIQUE)!);
  const avant = p.defi.filter((d) => d.jour < jour);
  const vues = new Set([QUESTION_PUBLIQUE, ...avant.map((d) => d.question)]);
  const erreur = avant.find((d) => d.jour === jour - 2 && d.juste === false);
  const rang = [...new Set([...p.faibles, ...TOUR])];
  const theme = erreur?.theme ?? (p.faibles.length > 0 ? rang[PLACES[jour - 1]] : TOUR[jour - 1]);
  const derniere = avant.filter((d) => d.theme === theme && d.juste !== null).at(-1);
  const niveau = erreur ? erreur.niveau : derniere ? (derniere.niveau % 9) + (derniere.juste ? 1 : 0) || 1 : 2 + (graine(p.id + theme) % 3);
  const possibles = [...banque.values()]
    .filter((q) => q.theme === theme && !vues.has(String(q.id)) && !GRAVE.test(q.question + q.options.join(' ')))
    .sort((a, b) => Math.abs(a.niveau - niveau) - Math.abs(b.niveau - niveau) || graine(p.id + a.id) - graine(p.id + b.id));
  return fiche(possibles[0]);
}

export const JOURS = Array.from({ length: JOURS_DEFI }, (_, i) => i + 1);
export type Case = 'juste' | 'faux' | 'ici' | 'vide' | 'avenir';
/** Les sept carrés, les mêmes dans l'e-mail et sur la page. `null` : le défi est fini. */
export const cases = (defi: ReponseDefi[], jour: number | null): Case[] =>
  JOURS.map((j) => {
    const d = defi.find((x) => x.jour === j);
    return d?.choix != null ? (d.juste ? 'juste' : 'faux') : j === jour ? 'ici' : jour === null || j < jour ? 'vide' : 'avenir';
  });

/** Les questions arrivent par e-mail à qui l'a demandé ; les autres avancent à leur rythme, sur la page. */
export const parCourriel = (p: Contact, auj: string) =>
  p.accordLe !== null && !p.arrete && !p.rappels && p.resultat !== 'reussi' && p.defiDebut !== null && !(p.examenLe && p.examenLe <= auj);

const repondu = (p: Contact, jour: number) => p.defi.find((d) => d.jour === jour)?.choix != null;
/** La question d'un jour s'ouvre quand elle est arrivée ou, à son rythme, quand les précédentes sont faites : elle se choisit d'après elles. */
export const ouverte = (p: Contact, jour: number, auj: string) =>
  p.defi.some((d) => d.jour === jour) || jour === 1 || (!parCourriel(p, auj) && JOURS.slice(0, jour - 1).every((j) => repondu(p, j)));

export type Rendu = {
  choix: number;
  juste: boolean;
  bonne: number;
  explication: string;
  cases: Case[];
  faites: number;
  justes: number;
  faible: ThemeExamen | null;
  suite: { quand: 'maintenant' | 'demain'; jour: number } | { quand: 'fini' };
};
/** La correction d'un jour, et où en est le défi. `null` : pas encore de réponse. */
export function rendu(p: Contact, jour: number, banque: Banque, auj: string): Rendu | null {
  const d = p.defi.find((x) => x.jour === jour);
  const q = d && banque.get(d.question);
  if (!d || !q || d.choix === null) return null;
  const faites = p.defi.filter((x) => x.choix !== null).length;
  const dernier = Math.max(...p.defi.map((x) => x.jour));
  const manque = JOURS.find((j) => !repondu(p, j) && ouverte(p, j, auj));
  const fini = faites === JOURS_DEFI;
  return {
    choix: d.choix, juste: d.juste === true, bonne: q.bonne, explication: q.explication,
    cases: cases(p.defi, fini ? null : dernier + 1), faites, justes: p.defi.filter((x) => x.juste).length,
    faible: pointsFaibles(p)[0] ?? null,
    suite: fini ? { quand: 'fini' } : manque ? { quand: 'maintenant', jour: manque } : { quand: 'demain', jour: Math.min(dernier + 1, JOURS_DEFI) },
  };
}
