import type { ThemeExamen } from '@/lib/questions';
import { aParis, DERNIERE_HEURE, PREMIERE_HEURE } from '@/lib/rappels/decision';
import { ajouter, ecart } from './dates';

/**
 * La suite d'e-mails de qui a laissé son adresse contre une ressource gratuite (28/12/2026).
 *
 * Une fonction pure, comme `lib/rappels/decision.ts` : ni base, ni horloge, ni IA. Pour une personne et
 * une heure, le seul message utile, ou rien. `scripts/essai-contacts.mjs` essaie chaque règle et déroule
 * 120 jours pour 200 personnes. Les textes sont dans `messages.ts`, la liste dans `docs/COURRIELS.md`.
 *
 * Une seule voix : `rappels` (un compte qui a accepté les rappels, pas encore client) fait taire cette
 * suite, et tout e-mail déjà parti dans la journée, d'où qu'il vienne, repousse au lendemain.
 */
export type Demarche = 'CSP' | 'CR' | 'NAT';
export type ReponseDefi = { jour: number; question: string; theme: ThemeExamen; niveau: number; choix: number | null; juste: boolean | null };
/** `jour` : le jour de Paris. `auto` : `false` pour une ressource que la personne vient de demander. */
export type EnvoiFait = { modele: string; cle: string; jour: string; le: number; clic: boolean; auto: boolean };

export type Contact = {
  id: string;
  accordLe: Date | null;
  arrete: boolean;
  /** Un compte aux rappels acceptés, pas encore client : c'est `lib/rappels` qui écrit. */
  rappels: boolean;
  compte: boolean;
  /** Un achat, même un essai : plus rien à vendre. */
  paye: boolean;
  prenom: string | null;
  demarche: Demarche | null;
  examenLe: string | null;
  resultat: 'reussi' | 'rate' | null;
  resultatLe: Date | null;
  minutes: number | null;
  /** Les thèmes que la personne dit difficiles, puis ceux ratés au test du compte. */
  faibles: ThemeExamen[];
  test: { score: number; total: number } | null;
  /** Combien de séries d'entraînement finies dans l'espace. */
  series: number;
  activite: Date | null;
  dernierClic: Date | null;
  defiDebut: string | null;
  defi: ReponseDefi[];
  envois: EnvoiFait[];
};

export const JOURS_DEFI = 7;
export const VENTES = ['vente_prix', 'vente_faible', 'vente_situations', 'vente_blanc', 'vente_dix_minutes', 'vente_essai'] as const;
export const MOMENTS = ['mois', 'quinzaine', 'semaine', 'veille', 'lendemain'] as const;
export type Modele = (typeof VENTES)[number] | (typeof MOMENTS)[number] | `defi_${number}` | 'bilan' | 'date' | 'repasser' | 'conseil' | 'continuer';
/** `cle` : ce qui ne part qu'une fois. Un moment a sa date dans sa clé, un conseil son numéro. */
export type Choix = { modele: Modele; cle: string; rang: number };

/** Trois messages de suite sans un signe : silence, puis une seule question deux semaines plus tard. */
export const SILENCE = 3;
export const PAUSE = 14;
/** Entre deux messages de vente, et entre deux conseils. */
const ESPACE = 3;
const FOND = 14;
/** Hors défi et moments : trois messages en sept jours au plus. */
const PAR_SEMAINE = 3;
export const NB_CONSEILS = 12;

/**
 * Le même message existe des deux côtés : reçu d'un moteur, il ne repart pas de l'autre.
 * Lu ici par `enContact` ; la base fait l'autre sens (`rappels_a_suivre`, supabase/migrations/20261228_contacts.sql).
 */
export const EQUIVALENT: Record<string, string> = {
  vente_faible: 'faible', vente_prix: 'echec', vente_blanc: 'examen-blanc', vente_essai: 'essai', date: 'date', semaine: 'j7', veille: 'veille', lendemain: 'apres', repasser: 'repasser',
};

export type Situation = ReturnType<typeof situation>;
export function situation(p: Contact, maintenant: Date) {
  const { jour: auj, heure } = aParis(maintenant);
  const reste = p.examenLe ? ecart(auj, p.examenLe) : null;
  // L'activité du compte ne compte qu'après un premier clic : avant, rien ne prouve que la demande vienne bien d'elle.
  const signe = p.dernierClic ? Math.max(p.dernierClic.getTime(), p.activite?.getTime() ?? 0) : 0;
  const dernier = p.envois.map((e) => e.jour).sort().at(-1) ?? null;
  const envoyes = Math.max(0, ...p.defi.map((d) => d.jour), ...p.envois.map((e) => Number(/^defi_(\d)$/.exec(e.modele)?.[1] ?? 0)));
  const libre = p.envois.filter((e) => e.auto && !e.modele.startsWith('defi_') && !(MOMENTS as readonly string[]).includes(e.modele));
  return {
    auj, heure, reste, signe, dernier, envoyes,
    depuis: dernier ? ecart(dernier, auj) : Infinity,
    age: p.accordLe ? ecart(aParis(p.accordLe).jour, auj) : 0,
    muets: p.envois.filter((e) => e.le > signe).length,
    recents: libre.filter((e) => ecart(e.jour, auj) < 7).length,
    faites: p.defi.filter((d) => d.choix !== null).length,
    justes: p.defi.filter((d) => d.juste).length,
    deja: new Set(p.envois.map((e) => e.cle)),
    dernierDefi: p.envois.filter((e) => e.modele.startsWith('defi_')).map((e) => e.jour).sort().at(-1) ?? null,
  };
}

/** Le défi court tant qu'il reste une question à envoyer. Tout le reste attend, sauf la dernière semaine avant l'examen. */
export const defiEnCours = (p: Contact, s: Situation) => p.defiDebut !== null && s.envoyes < JOURS_DEFI && (s.reste === null || s.reste > 0);

/** Ce que la date commande. Deux ou trois jours de battement : un passage manqué se rattrape. */
function moment(p: Contact, s: Situation): Choix | null {
  const { reste: r } = s;
  if (r === null) return null;
  const m = (modele: Modele, rang: number): Choix => ({ modele, rang, cle: `${modele}_${p.examenLe}` });
  if (r === 1) return m('veille', 0);
  if (r === 6 || r === 7) return m('semaine', 1);
  if ((r === -1 || r === -2) && p.resultat === null) return m('lendemain', 2);
  if (defiEnCours(p, s)) return null;
  if (r === 13 || r === 14) return m('quinzaine', 3);
  if (r >= 28 && r <= 30) return m('mois', 3);
  return null;
}

/** Ses points faibles, du plus fragile au plus solide : ses erreurs au défi, puis ce qu'elle a dit ou raté au test. */
export function pointsFaibles(p: Pick<Contact, 'defi' | 'faibles'>): ThemeExamen[] {
  const erreurs = new Map<ThemeExamen, number>();
  for (const d of p.defi) if (d.juste !== null) erreurs.set(d.theme, (erreurs.get(d.theme) ?? 0) + (d.juste ? -1 : 2));
  const rates = [...erreurs].filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([t]) => t);
  return [...new Set([...rates, ...p.faibles])];
}

export function prochainMessage(p: Contact, maintenant: Date): Choix | null {
  if (!p.accordLe || p.arrete || p.rappels || p.resultat === 'reussi') return null;
  const s = situation(p, maintenant);
  if (s.heure < PREMIERE_HEURE || s.heure > DERNIERE_HEURE) return null;
  // Un e-mail par jour, d'où qu'il vienne, à l'heure où la personne s'est inscrite. Rien le jour de l'examen.
  if (s.depuis < 1 || s.reste === 0) return null;
  if (s.heure < Math.min(Math.max(aParis(p.accordLe).heure, PREMIERE_HEURE), DERNIERE_HEURE)) return null;

  const neuf = (m: Choix | null) => (m && !s.deja.has(m.cle) ? m : null);
  const date = neuf(moment(p, s));

  if (s.muets >= SILENCE) {
    // Jamais un clic : l'adresse est peut-être celle de quelqu'un d'autre. Silence complet.
    if (s.signe === 0) return null;
    if (date && (date.modele === 'veille' || date.modele === 'semaine')) return date;
    const demande = p.envois.some((e) => e.modele === 'continuer' && e.le > s.signe);
    return !demande && s.depuis >= PAUSE && (s.reste === null || s.reste > 7) ? { modele: 'continuer', cle: `continuer_${s.dernier}`, rang: 9 } : null;
  }
  if (date) return date;
  // La date est passée : la personne a eu « Alors ? », on attend qu'elle réponde.
  if (s.reste !== null && s.reste < 0) return null;

  if (defiEnCours(p, s)) return p.defiDebut! <= s.auj ? neuf({ modele: `defi_${s.envoyes + 1}`, cle: `defi_${s.envoyes + 1}`, rang: 4 }) : null;
  if (s.envoyes >= JOURS_DEFI && s.dernierDefi && ecart(s.dernierDefi, s.auj) <= 10) {
    const bilan = neuf({ modele: 'bilan', cle: 'bilan', rang: 5 });
    if (bilan) return bilan;
  }

  if (s.depuis < ESPACE || s.recents >= PAR_SEMAINE) return null;
  if (p.resultat === 'rate') {
    const repasser = neuf({ modele: 'repasser', cle: `repasser_${p.resultatLe ? aParis(p.resultatLe).jour : 'date'}`, rang: 6 });
    if (repasser) return repasser;
  }
  if (s.reste === null && s.age >= 14) {
    const demande = neuf({ modele: 'date', cle: 'date', rang: 6 });
    if (demande) return demande;
  }
  if (!p.paye && (s.reste === null || s.reste > 2)) {
    const vente = VENTES.filter((v) => v !== 'vente_faible' || pointsFaibles(p).length > 0).find((v) => !s.deja.has(v));
    if (vente) return { modele: vente, cle: vente, rang: 7 };
  }
  if (s.depuis >= FOND && (s.reste === null || s.reste > 7)) {
    const n = Array.from({ length: NB_CONSEILS }, (_, i) => i + 1).find((i) => !s.deja.has(`conseil_${i}`));
    if (n) return { modele: 'conseil', cle: `conseil_${n}`, rang: 8 };
  }
  return null;
}

/** Quand la place manque : ce que la date commande, puis le défi, puis l'examen le plus proche. */
export const passerAvant = (a: { choix: Choix; reste: number | null }, b: { choix: Choix; reste: number | null }) =>
  a.choix.rang - b.choix.rang || (a.reste ?? 999) - (b.reste ?? 999);

export const premierMatin = (maintenant: Date) => ajouter(aParis(maintenant).jour, 1);
