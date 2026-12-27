import type { QuestionExamenSource, QuestionPrete, QuestionSource, ThemeExamen } from './types';
import { THEME_DE_CATEGORIE, type ThemeId } from './programme';
import {
  CATEGORIE_DROITS_DEVOIRS_ID,
  CATEGORIE_HISTOIRE_GEO_CULTURE_ID,
  CATEGORIE_INSTITUTIONS_ID,
  CATEGORIE_PRINCIPES_VALEURS_ID,
  CATEGORIE_VIVRE_SOCIETE_ID,
} from '@/lib/data/categories';

export type { QuestionPrete, ThemeExamen } from './types';

/** Chaque thème et chaque examen n'est téléchargé que lorsqu'on l'ouvre. */
const THEMES: Record<ThemeId, () => Promise<{ default: QuestionSource[][] }>> = {
  principes: () => import('./themes/principes'),
  symboles: () => import('./themes/symboles'),
  institutions: () => import('./themes/institutions'),
  droits: () => import('./themes/droits'),
  histoire: () => import('./themes/histoire'),
  societe: () => import('./themes/societe'),
};
const NUMERO: Record<ThemeId, number> = { principes: 1, symboles: 2, institutions: 3, droits: 4, histoire: 5, societe: 6 };

const EXAMENS: Record<number, () => Promise<{ default: QuestionExamenSource[] }>> = {
  1: () => import('./examens/examen1'),
  2: () => import('./examens/examen2'),
  3: () => import('./examens/examen3'),
  4: () => import('./examens/examen4'),
  5: () => import('./examens/examen5'),
  6: () => import('./examens/examen6'),
  7: () => import('./examens/examen7'),
  8: () => import('./examens/examen8'),
  9: () => import('./examens/examen9'),
  10: () => import('./examens/examen10'),
};
export const NB_EXAMENS = Object.keys(EXAMENS).length;

/** Le nom d'un thème de l'examen, à l'écran. */
export const NOM_THEME: Record<ThemeExamen, string> = {
  principes: 'Principes et valeurs',
  institutions: 'Institutions',
  droits: 'Droits et devoirs',
  histoire: 'Histoire et géographie',
  societe: 'Vivre en France',
};

/** Où s'entraîner sur un thème de l'examen. */
export const CATEGORIE_DU_THEME: Record<ThemeExamen, string> = {
  principes: CATEGORIE_PRINCIPES_VALEURS_ID,
  institutions: CATEGORIE_INSTITUTIONS_ID,
  droits: CATEGORIE_DROITS_DEVOIRS_ID,
  histoire: CATEGORIE_HISTOIRE_GEO_CULTURE_ID,
  societe: CATEGORIE_VIVRE_SOCIETE_ID,
};

function melanger<T>(liste: readonly T[], hasard: () => number): T[] {
  const l = [...liste];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(hasard() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}

/** Hasard reproductible : le même examen montre toujours ses réponses dans le même ordre, donc une copie enregistrée se relit. */
function hasardFixe(graine: number): () => number {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function preparer(x: QuestionSource & { theme?: ThemeExamen; situation?: true }, id: number, hasard: () => number): QuestionPrete {
  const ordre = melanger([0, 1, 2, 3], hasard);
  return {
    id,
    question: x.q,
    options: ordre.map((i) => x.r[i]),
    bonne: ordre.indexOf(0),
    explication: x.e,
    theme: x.theme,
    situation: x.situation === true,
  };
}

const lotFixe = (lot: QuestionExamenSource[], base: number) => lot.map((x, i) => preparer(x, base + i + 1, hasardFixe(base + i + 1)));

/** Les questions d'un niveau, dans un ordre nouveau à chaque fois. */
export async function questionsDuNiveau(categorieId: string, niveau: number): Promise<QuestionPrete[]> {
  const theme = THEME_DE_CATEGORIE[categorieId];
  if (!theme) return [];
  const lot = (await THEMES[theme]()).default[niveau - 1] ?? [];
  const base = NUMERO[theme] * 10000 + niveau * 100;
  return melanger(lot.map((x, i) => preparer(x, base + i + 1, Math.random)), Math.random);
}

/**
 * Un examen blanc de 40 questions. Les identifiants commencent à 100101 : une
 * copie dont les questions vont de 1 à 40 date d'avant le 24/12/2026, sur
 * d'autres questions, et ne se relit plus question par question.
 */
export async function questionsDeLExamen(numero: number): Promise<QuestionPrete[]> {
  const lot = EXAMENS[numero];
  return lot ? lotFixe((await lot()).default, 100000 + numero * 100) : [];
}
export const estAncienneCopie = (reponses: { questionId: number }[] | null | undefined) => !reponses?.length || reponses[0].questionId < 1000;

/** Le mini examen de 10 questions offert aux inscrits. */
export async function questionsDeLExtrait(): Promise<QuestionPrete[]> {
  return lotFixe((await import('./extrait')).default, 200000);
}

/** Le test de 10 questions fait avant l'inscription. */
export async function questionsDuTestGratuit(): Promise<QuestionPrete[]> {
  return lotFixe((await import('./test-gratuit')).default, 300000);
}

/** Les 10 questions des rappels par e-mail, corrigées sur `/question/<numéro>`. */
export async function questionsDesRappels(): Promise<QuestionPrete[]> {
  return lotFixe((await import('./rappels')).default, 400000);
}

/** Une question du défi 7 jours : son thème, et le niveau dont elle vient (un sujet, voir `TITRES_NIVEAUX`). */
export type QuestionDefi = QuestionPrete & { theme: ThemeExamen; niveau: number };

/** Le stock du défi 7 jours : les niveaux des cinq thèmes, dans un ordre fixe. Les numéros sont ceux de l'entraînement. */
export async function banqueDuDefi(): Promise<Map<string, QuestionDefi>> {
  const themes: ThemeExamen[] = ['principes', 'institutions', 'droits', 'histoire', 'societe'];
  const lots = await Promise.all(themes.map(async (theme) => (await THEMES[theme]()).default.flatMap((lot, n) =>
    lot.map((x, i) => {
      const id = NUMERO[theme] * 10000 + (n + 1) * 100 + i + 1;
      return { ...preparer({ ...x, theme }, id, hasardFixe(id)), theme, niveau: n + 1 };
    }))));
  return new Map(lots.flat().map((q) => [String(q.id), q]));
}
