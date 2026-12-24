import type { SupabaseClient } from '@supabase/supabase-js';
import { EXAMEN } from '@/lib/offres';
import { estReussi } from '@/lib/progression';
import { estAncienneCopie, NB_EXAMENS, questionsDeLExamen, type QuestionPrete, type ThemeExamen } from '@/lib/questions';

/** Le temps d'un examen blanc et celui du mini examen, en secondes. */
export const DUREE_EXAMEN = EXAMEN.minutes * 60;
export const DUREE_MINI = 11 * 60;

/** Une réponse telle qu'elle est gardée dans `examens_blancs.current_answers`. */
export type ReponseGardee = { questionId: number; selectedIndex: number | null };

/** Une ligne de la table `examens_blancs`. */
export type SessionExamen = {
  id: string;
  exam_number: number | null;
  score: number;
  total_questions: number;
  temps_total: number | null;
  is_completed: boolean;
  completed_at: string | null;
  current_answers: ReponseGardee[] | null;
  current_question_index: number | null;
  time_remaining: number | null;
};

const COLONNES =
  'id, exam_number, score, total_questions, temps_total, is_completed, completed_at, current_answers, current_question_index, time_remaining';

/** Où en est une épreuve : ce qui s'affiche, et ce qui s'enregistre. */
export type EtatEpreuve = {
  /** Une case par question, dans l'ordre ; `null` : pas répondu. */
  reponses: (number | null)[];
  position: number;
  /** Secondes restantes. */
  restant: number;
};

export type Copie = EtatEpreuve & {
  id: string;
  questions: QuestionPrete[];
  /** Commencée sur les questions d'avant le 24/12/2026 : elle repart de zéro. */
  repartie: boolean;
};

export type EtatExamen = {
  numero: number;
  enCours: SessionExamen | null;
  /** Son meilleur résultat ; `id` mène à ses corrections. */
  meilleur: { id: string; score: number; total: number; reussi: boolean } | null;
};

/** Une copie qui a des réponses, mais sur des questions qui n'existent plus. Une copie vide vient d'être ouverte. */
export function surAnciennesQuestions(s: Pick<SessionExamen, 'current_answers'>): boolean {
  return Array.isArray(s.current_answers) && s.current_answers.length > 0 && estAncienneCopie(s.current_answers);
}

export async function chargerSessions(supabase: SupabaseClient, userId: string): Promise<SessionExamen[]> {
  const { data, error } = await supabase
    .from('examens_blancs')
    .select(COLONNES)
    .eq('user_id', userId)
    .order('completed_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as SessionExamen[];
}

export function etatDesExamens(sessions: SessionExamen[]): EtatExamen[] {
  return Array.from({ length: NB_EXAMENS }, (_, i) => {
    const numero = i + 1;
    const siennes = sessions.filter((s) => (s.exam_number ?? 1) === numero);
    const finies = siennes.filter((s) => s.is_completed && s.total_questions > 0);
    const haut = finies.reduce<SessionExamen | null>((m, s) => (!m || s.score > m.score ? s : m), null);
    return {
      numero,
      enCours: siennes.find((s) => !s.is_completed) ?? null,
      meilleur: haut && { id: haut.id, score: haut.score, total: haut.total_questions, reussi: estReussi(haut.score, haut.total_questions) },
    };
  });
}

/** L'examen à proposer : le premier jamais fait, sinon celui où le score est le plus bas. */
export function examenConseille(etats: EtatExamen[], sauf?: number): number {
  const candidats = etats.filter((e) => e.numero !== sauf);
  const jamaisFait = candidats.find((e) => !e.meilleur);
  if (jamaisFait) return jamaisFait.numero;
  return candidats.reduce((m, e) => ((e.meilleur?.score ?? 0) < (m.meilleur?.score ?? 0) ? e : m)).numero;
}

/**
 * Ouvre un examen : le serveur crée la copie et compte l'examen, ou rend la
 * copie déjà en cours sans rien compter. Réessayer ne coûte donc jamais un
 * deuxième examen.
 */
export async function demarrerExamen(numero: number): Promise<{ id: string } | { erreur: string }> {
  try {
    const res = await fetch('/api/examens/consommer-credit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ numero }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.id) return { id: data.id };
    if (res.status === 402) return { erreur: 'Vous n’avez plus d’examen disponible.' };
  } catch {
    // Réseau coupé : même message que les autres échecs.
  }
  return { erreur: 'L’examen n’a pas démarré. Réessayez : il ne sera pas compté deux fois.' };
}

const versGardees = (questions: QuestionPrete[], reponses: (number | null)[]): ReponseGardee[] =>
  questions.map((q, i) => ({ questionId: q.id, selectedIndex: reponses[i] ?? null }));

export function lireReponses(questions: QuestionPrete[], gardees: ReponseGardee[] | null): (number | null)[] {
  const parId = new Map((Array.isArray(gardees) ? gardees : []).map((r) => [r.questionId, r.selectedIndex]));
  return questions.map((q) => parId.get(q.id) ?? null);
}

/** La copie en cours de cet examen, prête à être reprise ; `null` s'il n'y en a pas. */
export async function ouvrirCopie(supabase: SupabaseClient, userId: string, numero: number): Promise<Copie | null> {
  const [{ data, error }, questions] = await Promise.all([
    supabase.from('examens_blancs').select(COLONNES).eq('user_id', userId).eq('exam_number', numero).eq('is_completed', false).limit(1),
    questionsDeLExamen(numero),
  ]);
  if (error) throw error;
  const session = (data as SessionExamen[] | null)?.[0];
  if (!session) return null;
  if (!questions.length) throw new Error(`Examen ${numero} sans questions`);

  if (surAnciennesQuestions(session)) {
    const neuve: EtatEpreuve = { reponses: questions.map(() => null), position: 0, restant: DUREE_EXAMEN };
    if (!(await garderCopie(supabase, session.id, questions, neuve))) throw new Error('Copie non remise à zéro');
    return { id: session.id, questions, ...neuve, repartie: true };
  }
  return {
    id: session.id,
    questions,
    reponses: lireReponses(questions, session.current_answers),
    position: Math.min(session.current_question_index ?? 0, questions.length - 1),
    restant: session.time_remaining ?? DUREE_EXAMEN,
    repartie: false,
  };
}

/** Garde l'avancement. Ne touche jamais une copie déjà rendue. */
export async function garderCopie(supabase: SupabaseClient, id: string, questions: QuestionPrete[], etat: EtatEpreuve): Promise<boolean> {
  const { error } = await supabase
    .from('examens_blancs')
    .update({
      current_answers: versGardees(questions, etat.reponses),
      current_question_index: etat.position,
      time_remaining: etat.restant,
      last_saved_at: new Date().toISOString(),
    })
    .eq('id', id)
    .eq('is_completed', false);
  return !error;
}

/**
 * Rend la copie : le score est enregistré et l'examen est fini. La ligne modifiée
 * est relue : une session expirée n'écrit rien et ne renvoie pourtant aucune erreur.
 */
export async function rendreCopie(supabase: SupabaseClient, id: string, questions: QuestionPrete[], etat: EtatEpreuve): Promise<boolean> {
  const score = compterJustes(questions, etat.reponses);
  const { data, error } = await supabase
    .from('examens_blancs')
    .update({
      score,
      temps_total: DUREE_EXAMEN - etat.restant,
      passed: score >= EXAMEN.seuil,
      is_completed: true,
      completed_at: new Date().toISOString(),
      current_answers: versGardees(questions, etat.reponses),
      time_remaining: etat.restant,
    })
    .eq('id', id)
    .select('id');
  return !error && data?.length === 1;
}

export const compterJustes = (questions: QuestionPrete[], reponses: (number | null)[]) =>
  questions.filter((q, i) => reponses[i] === q.bonne).length;

export type ScoreTheme = { theme: ThemeExamen; justes: number; total: number };

/** Le score de chaque thème, du plus faible au plus fort. */
export function scoresParTheme(questions: QuestionPrete[], reponses: (number | null)[]): ScoreTheme[] {
  const scores = new Map<ThemeExamen, ScoreTheme>();
  questions.forEach((q, i) => {
    if (!q.theme) return;
    const s = scores.get(q.theme) ?? { theme: q.theme, justes: 0, total: 0 };
    s.total += 1;
    if (reponses[i] === q.bonne) s.justes += 1;
    scores.set(q.theme, s);
  });
  return [...scores.values()].sort((a, b) => a.justes / a.total - b.justes / b.total);
}

/** « 24 » pour 6 sur 10 : un score rapporté aux 40 questions du vrai examen. */
export const rapporteAuVrai = (score: number, total: number) => Math.round((score / total) * EXAMEN.questions);

/** « 32:05 » */
export const formaterChrono = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** « 32 minutes », « moins d'une minute » */
export function formaterDuree(secondes: number): string {
  const m = Math.round(secondes / 60);
  return m < 1 ? 'moins d’une minute' : `${m} minute${m > 1 ? 's' : ''}`;
}

const CLE_MINI = 'tcf_mini_examen_v1';
export type ScoreMini = { score: number; total: number };

/** Le dernier score du mini examen, gardé dans ce navigateur seulement. */
export function garderMini(r: ScoreMini): void {
  try {
    localStorage.setItem(CLE_MINI, JSON.stringify(r));
  } catch {
    // Stockage refusé : la page des examens proposera le mini examen comme neuf.
  }
}

export function lireMini(): ScoreMini | null {
  try {
    const r = JSON.parse(localStorage.getItem(CLE_MINI) ?? 'null') as ScoreMini | null;
    return r && typeof r.score === 'number' && r.total > 0 ? { score: r.score, total: r.total } : null;
  } catch {
    return null;
  }
}
