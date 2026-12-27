import type { ThemeExamen } from '@/lib/questions';
import RAPPELS from '@/lib/questions/rappels';
import { estReussi } from '@/lib/progression';

/**
 * Quel e-mail envoyer à cette personne, maintenant ? (24/12/2026)
 *
 * Fonction pure : elle ne lit ni la base ni l'horloge, donc `scripts/essai-rappels.mjs` déroule des
 * mois de rappels en une seconde. Seuls y arrivent ceux qui ont dit oui et n'ont jamais payé
 * (`rappels_a_suivre`, supabase/migrations/20261224_rappels.sql) : un achat arrête tout.
 *
 * Le rythme suit l'examen : tous les jours la dernière semaine, tous les 2 jours le dernier mois,
 * moins souvent quand il est loin. Un e-mail par jour au plus, sans exception, à l'heure où la personne s'est
 * inscrite, jamais la nuit. Huit e-mails de suite sans aucun signe de vie : un dernier, puis silence.
 */
export type ModeleQuestion = `question-${number}`;
export type Modele =
  | ModeleQuestion
  | 'bienvenue'
  | 'paiement'
  | 'date'
  | 'essai'
  | 'echec'
  | 'faible'
  | 'mini-examen'
  | 'niveau'
  | 'examen-blanc'
  | 'sans-abonnement'
  | 'j7'
  | 'j3'
  | 'veille'
  | 'apres'
  | 'repasser'
  | 'dernier';

export type Envoi = { modele: string; le: Date; clic: Date | null };

export type Personne = {
  /** L'accord donné : le point de départ de tout le reste. */
  accepteLe: Date;
  prenom: string | null;
  echeance: string | null;
  demarche: string | null;
  /** « AAAA-MM-JJ », quand il connaît sa date. */
  examenLe: string | null;
  examenRate: boolean;
  paiementLe: Date | null;
  test: { score: number; total: number } | null;
  /** Ses thèmes ratés au test d'entrée, du plus raté au moins raté. */
  faibles: ThemeExamen[];
  /** Combien de thèmes ont leur niveau 1 réussi. */
  niveauxReussis: number;
  derniereActivite: Date | null;
  envois: Envoi[];
};

export const PREMIERE_HEURE = 9;
export const DERNIERE_HEURE = 20;
const SILENCE = 8;
const HEURE = 3600 * 1000;
const JOUR = 24 * HEURE;

/** La fin supposée quand il n'a donné qu'une période, avec quelques jours de marge. */
const FIN_SUPPOSEE: Record<string, number> = { urgent: 35, soon: 95 };

const FORMAT = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' });
/** Le jour « AAAA-MM-JJ » et l'heure qu'il est à Paris. */
export function aParis(date: Date): { jour: string; heure: number } {
  const [jour, heure] = FORMAT.format(date).split(' ');
  return { jour, heure: parseInt(heure, 10) };
}
export const joursEntre = (de: string, a: string) => Math.round((Date.parse(a) - Date.parse(de)) / JOUR);

/** Les jours qui restent avant son examen, s'il en a donné la date. */
export const joursAvantExamen = (p: Personne, maintenant: Date) => (p.examenLe ? joursEntre(aParis(maintenant).jour, p.examenLe) : null);

type Piece = Exclude<Modele, ModeleQuestion> | 'question';
/** Une question sur deux e-mails environ : ce qui fait ouvrir le suivant. */
const SUITE: Piece[] = [
  'question', 'essai', 'date', 'question', 'echec', 'question', 'faible', 'question', 'mini-examen', 'question',
  'niveau', 'question', 'examen-blanc', 'question', 'sans-abonnement', 'question', 'question', 'question',
];

function aSaPlace(piece: Piece, p: Personne): boolean {
  if (piece === 'date') return !p.examenLe && !p.examenRate && (p.echeance === 'urgent' || p.echeance === 'soon');
  if (piece === 'faible') return p.faibles.length > 0 && p.test !== null && !estReussi(p.test.score, p.test.total);
  if (piece === 'niveau') return p.niveauxReussis > 0;
  return true;
}

/** La prochaine question : ses thèmes ratés d'abord, puis les autres. */
function prochaineQuestion(p: Personne, envoyes: Set<string>): ModeleQuestion | null {
  const rang = (theme: ThemeExamen) => (p.faibles.includes(theme) ? p.faibles.indexOf(theme) : 9);
  const [suivante] = RAPPELS.map((q, i) => ({ modele: `question-${i + 1}` as const, rang: rang(q.theme), i }))
    .filter((q) => !envoyes.has(q.modele))
    .sort((a, b) => a.rang - b.rang || a.i - b.i);
  return suivante?.modele ?? null;
}

function prochainePiece(p: Personne, envoyes: Set<string>): Modele | null {
  if (p.examenRate && !envoyes.has('repasser')) return 'repasser';
  let faites = [...envoyes].filter((m) => m.startsWith('question-')).length;
  for (const piece of SUITE) {
    if (piece === 'question') {
      if (faites-- <= 0) {
        const question = prochaineQuestion(p, envoyes);
        if (question) return question;
      }
    } else if (!envoyes.has(piece) && aSaPlace(piece, p)) return piece;
  }
  return null;
}

/** Combien de jours laisser entre deux e-mails. */
function intervalle(p: Personne, reste: number | null, age: number): number {
  if (p.envois.length <= 1) return 1;
  if (p.examenRate) return 3;
  if (reste !== null) return reste <= 7 ? 1 : reste <= 30 ? 2 : reste <= 90 ? 4 : 7;
  if (p.echeance === 'urgent') return 2;
  if (p.echeance === 'soon') return age > 60 ? 2 : 4;
  if (p.echeance === 'relaxed') return 7;
  if (p.echeance === 'exploration') return 4;
  return age <= 7 ? 2 : 7;
}

export function prochainRappel(p: Personne, maintenant: Date): Modele | null {
  const { jour, heure } = aParis(maintenant);
  if (heure < PREMIERE_HEURE || heure > DERNIERE_HEURE) return null;

  const envoyes = new Set(p.envois.map((e) => e.modele));
  const depuis = (date: Date) => (maintenant.getTime() - date.getTime()) / HEURE;
  const inscrit = aParis(p.accepteLe);
  const age = joursEntre(inscrit.jour, jour);
  const reste = joursAvantExamen(p, maintenant);

  // Une seule voix : un e-mail par jour en tout, la suite des ressources gratuites comprise (`lib/contacts`).
  if (p.envois.some((e) => aParis(e.le).jour === jour)) return null;

  if (!envoyes.has('bienvenue')) return depuis(p.accepteLe) >= 1 ? 'bienvenue' : null;
  // La page de paiement refermée : la réponse passe avant l'heure habituelle, le lendemain si un e-mail est déjà parti.
  if (p.paiementLe && !envoyes.has('paiement') && depuis(p.paiementLe) >= 2 && depuis(p.paiementLe) <= 72) return 'paiement';

  const dernier = p.envois.reduce((d, e) => (e.le > d ? e.le : d), p.envois[0].le);
  const ecart = joursEntre(aParis(dernier).jour, jour);
  if (ecart < 1 || heure < Math.min(Math.max(inscrit.heure, PREMIERE_HEURE), DERNIERE_HEURE)) return null;

  const signes = [p.accepteLe, p.derniereActivite, ...p.envois.map((e) => e.clic)].filter((d): d is Date => d !== null);
  const signe = Math.max(...signes.map((d) => d.getTime()));
  const muet = p.envois.filter((e) => e.le.getTime() > signe).length >= SILENCE;
  // On lui a écrit que c'était le dernier : ça l'est, sauf s'il revient.
  if (muet && envoyes.has('dernier')) return null;

  // L'examen est passé : on demande le résultat, puis on se tait.
  const passe = reste !== null ? reste < 0 : !p.examenRate && age > (FIN_SUPPOSEE[p.echeance ?? ''] ?? Infinity);
  if (passe) return envoyes.has('apres') ? null : 'apres';
  // Le jour même, il a mieux à faire que lire ses e-mails.
  if (reste === 0) return null;

  if (reste !== null && !muet) {
    if (reste === 1) return envoyes.has('veille') ? null : 'veille';
    if (reste <= 3 && !envoyes.has('j3')) return 'j3';
    if (reste <= 7 && reste >= 5 && !envoyes.has('j7')) return 'j7';
  }
  if (ecart < intervalle(p, reste, age)) return null;
  if (muet) return 'dernier';
  if (p.echeance === 'exploration' && reste === null && !p.examenRate && p.envois.length >= 5) return null;
  return prochainePiece(p, envoyes);
}
