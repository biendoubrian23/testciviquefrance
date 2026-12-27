import type { ThemeExamen } from '@/lib/questions';
import type { Demarche } from './cerveau';
import { ajouter, ecart, enJours, estJour, jourMois } from './dates';

/**
 * Le planning de révision : tout se calcule ici, dans la page comme dans l'e-mail. Il suit les numéros du PDF
 * des questions officielles (`scripts/questions-pdf.mjs`), donc « questions 1 à 10 » veut dire la même chose partout.
 */
export type DonneesPlanning = { debut: string; demarche: Demarche; /** `null` : pas encore de date. */ examen: string | null; minutes: number };
export type BlocPlanning = { theme: ThemeExamen; de: number; a: number };
export type JourPlanning = {
  jour: string;
  /** `apprendre` : première lecture. `relire` : on refait. `reprendre` : le jour de la semaine sans nouveauté. */
  type: 'apprendre' | 'relire' | 'reprendre' | 'essai' | 'veille' | 'examen';
  blocs: BlocPlanning[];
  minutes: number;
};
export type Planning = {
  donnees: DonneesPlanning;
  jours: JourPlanning[];
  total: number;
  prevues: number;
  parJour: number;
  verdict: 'large' | 'juste' | 'court';
  /** Ce qu'il faudrait par jour pour tout voir, quand le temps manque. */
  minutesUtiles: number | null;
  /** Il reste plus de jours que le planning n'en montre. */
  ensuite: boolean;
};

export const MINUTES = [10, 20, 30, 45] as const;
/** Lire une question, cacher la réponse, la redire : deux minutes. */
const PAR_QUESTION = 2;
const LE_PLUS_LONG = 120;
/** Le poids de chaque thème le jour J, sur 40 questions (ministère de l'Intérieur). Les plus lourds d'abord. */
export const POIDS: Record<ThemeExamen, number> = { principes: 11, droits: 11, histoire: 8, institutions: 6, societe: 4 };
const ORDRE: ThemeExamen[] = ['principes', 'droits', 'histoire', 'institutions', 'societe'];
/** L'ordre du PDF, qui donne les numéros. */
const ORDRE_PDF: ThemeExamen[] = ['principes', 'institutions', 'droits', 'histoire', 'societe'];

/** Combien de questions par thème dans la liste d'une démarche, avec réponse. Contrôlé par `scripts/essai-contacts.mjs`. */
export const COMPTES: Record<Demarche, Record<ThemeExamen, number>> = {
  CSP: { principes: 37, institutions: 46, droits: 29, histoire: 47, societe: 30 },
  CR: { principes: 40, institutions: 50, droits: 38, histoire: 48, societe: 31 },
  NAT: { principes: 39, institutions: 56, droits: 36, histoire: 82, societe: 44 },
};

/** Relit ce qui vient du navigateur. `null` : illisible. */
export function lireDonnees(x: unknown, auj: string): DonneesPlanning | null {
  const d = (x ?? {}) as Partial<DonneesPlanning>;
  if (!d.demarche || !Object.hasOwn(COMPTES, d.demarche) || !MINUTES.includes(d.minutes as (typeof MINUTES)[number])) return null;
  const debut = estJour(d.debut) && Math.abs(ecart(d.debut, auj)) <= 1 ? d.debut : auj;
  if (d.examen !== null && !(estJour(d.examen) && ecart(debut, d.examen) >= 1 && ecart(debut, d.examen) <= 730)) return null;
  return { debut, demarche: d.demarche, examen: d.examen, minutes: d.minutes! };
}

/** Des questions de suite, dans l'ordre des thèmes les plus lourds, coupées en paquets. */
function* suite(demarche: Demarche): Generator<{ theme: ThemeExamen; no: number }> {
  const debuts = new Map<ThemeExamen, number>();
  ORDRE_PDF.reduce((n, t) => (debuts.set(t, n), n + COMPTES[demarche][t]), 1);
  for (const theme of ORDRE) for (let i = 0; i < COMPTES[demarche][theme]; i++) yield { theme, no: debuts.get(theme)! + i };
}
const enBlocs = (qs: { theme: ThemeExamen; no: number }[]) =>
  qs.reduce<BlocPlanning[]>((l, q) => {
    const b = l.at(-1);
    if (b && b.theme === q.theme && b.a === q.no - 1) b.a = q.no;
    else l.push({ theme: q.theme, de: q.no, a: q.no });
    return l;
  }, []);

export function planning(donnees: DonneesPlanning): Planning {
  const { debut, demarche, examen, minutes } = donnees;
  const questions = [...suite(demarche)];
  const total = questions.length;
  const quota = Math.floor(minutes / PAR_QUESTION);
  // Sans date : le temps de tout voir une fois, puis une semaine pour refaire.
  const sansDate = Math.ceil((Math.ceil(total / quota) * 7) / 6) + 7;
  const libres = examen ? Math.max(0, ecart(debut, examen) - 1) : sansDate;
  const n = Math.min(libres, LE_PLUS_LONG);
  // Les derniers jours servent à refaire, jamais à découvrir.
  const fin = n >= 14 ? 5 : n >= 7 ? 2 : n >= 3 ? 1 : 0;
  const repos = (i: number) => n >= 7 && i % 7 === 6 && i < n - fin;
  const nouveaux = Array.from({ length: n - fin }, (_, i) => i).filter((i) => !repos(i)).length;
  const parJour = Math.min(quota, Math.max(5, nouveaux ? Math.ceil(total / nouveaux) : quota));
  const prevues = Math.min(total, nouveaux * parJour);
  const vues = questions.slice(0, prevues);

  const jours: JourPlanning[] = [];
  let lu = 0;
  let relu = 0;
  for (let i = 0; i < n; i++) {
    const jour = ajouter(debut, i);
    if (repos(i)) jours.push({ jour, type: 'reprendre', blocs: [], minutes: Math.min(minutes, 20) });
    else if (i >= n - fin && (n - i) % 2 === 1) jours.push({ jour, type: 'essai', blocs: [], minutes: Math.min(minutes, 15) });
    else if (lu < prevues && i < n - fin) {
      const paquet = vues.slice(lu, (lu += parJour));
      jours.push({ jour, type: 'apprendre', blocs: enBlocs(paquet), minutes: paquet.length * PAR_QUESTION });
    } else {
      // Relire va deux fois plus vite qu'apprendre.
      if (relu >= prevues) relu = 0;
      const paquet = vues.slice(relu, (relu += parJour * 2));
      jours.push({ jour, type: 'relire', blocs: enBlocs(paquet), minutes: Math.max(5, paquet.length * (PAR_QUESTION / 2)) });
    }
  }
  if (examen && libres === n) {
    jours.push({ jour: ajouter(examen, -1), type: 'veille', blocs: [], minutes: 15 }, { jour: examen, type: 'examen', blocs: [], minutes: 45 });
  }
  const complet = prevues === total;
  return {
    donnees, jours, total, prevues, parJour,
    verdict: !complet ? 'court' : nouveaux * quota >= total * 1.3 ? 'large' : 'juste',
    minutesUtiles: complet || !nouveaux ? null : Math.ceil((Math.ceil(total / nouveaux) * PAR_QUESTION) / 5) * 5,
    ensuite: examen !== null && libres > n,
  };
}

/** Le verdict, sans adoucir. */
export function direVerdict(p: Planning): { titre: string; texte: string } {
  const { examen, minutes } = p.donnees;
  if (!examen) {
    return { titre: `Tout est vu en ${enJours(p.jours.length - 7)}.`, texte: `${p.total} questions, ${p.parJour} nouvelles par jour, puis une semaine pour les refaire. Prenez votre date quand vous serez prêt.` };
  }
  if (p.verdict === 'court') {
    const titre = p.minutesUtiles === null || p.minutesUtiles > 90 ? 'Cette date est trop proche pour tout voir.' : `Il faudrait ${p.minutesUtiles} minutes par jour.`;
    return { titre, texte: p.prevues === 0 ? 'Relisez les thèmes les plus lourds : Principes et valeurs, puis Droits et devoirs.' : `Avec ${minutes} minutes, vous verrez ${p.prevues} questions sur ${p.total}. Les thèmes les plus lourds passent d’abord.` };
  }
  const base = `Les ${p.total} questions sont vues, puis refaites avant le ${jourMois(examen)}.`;
  return p.verdict === 'large'
    ? { titre: 'Vous avez le temps.', texte: `${base} ${p.parJour} nouvelles par jour suffisent.` }
    : { titre: 'Ça tient, sans marge.', texte: `${base} Ne sautez pas deux jours de suite.` };
}

export const COURT_THEME: Record<ThemeExamen, string> = { principes: 'Principes et valeurs', institutions: 'Institutions', droits: 'Droits et devoirs', histoire: 'Histoire et géographie', societe: 'Vivre en France' };
const numeros = (b: BlocPlanning) => (b.de === b.a ? `question ${b.de}` : `questions ${b.de} à ${b.a}`);

/** Un jour, en deux lignes : les mêmes mots à l'écran, dans l'e-mail et dans l'agenda. */
export function direJour(j: JourPlanning): { titre: string; texte: string } {
  const blocs = j.blocs.map((b) => `${COURT_THEME[b.theme]}, ${numeros(b)}`).join(' ; ');
  switch (j.type) {
    case 'apprendre': return { titre: 'Apprendre', texte: blocs };
    case 'relire': return { titre: 'Refaire', texte: blocs };
    case 'reprendre': return { titre: 'Reprendre', texte: 'Les questions non cochées de la semaine' };
    case 'essai': return { titre: 'Se tester', texte: '10 questions, sans regarder les réponses' };
    case 'veille': return { titre: 'La veille', texte: 'Une lecture légère. Convocation, pièce d’identité et trajet prêts' };
    case 'examen': return { titre: 'Examen', texte: '40 questions, 45 minutes, 32 bonnes réponses' };
  }
}

export function semaines(jours: JourPlanning[]): JourPlanning[][] {
  return jours.reduce<JourPlanning[][]>((l, j, i) => (i % 7 === 0 ? l.push([j]) : l.at(-1)!.push(j), l), []);
}

const echapper = (t: string) => t.replace(/[\u00a0\u202f]/g, ' ').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
/** Une ligne d'agenda fait 75 octets au plus : au-delà, elle continue sur la suivante, après une espace. */
function plier(ligne: string): string {
  const taille = new TextEncoder();
  const morceaux: string[] = [];
  let ici = '';
  let octets = 0;
  for (const c of ligne) {
    const n = taille.encode(c).length;
    if (octets + n > 73) {
      morceaux.push(ici);
      ici = '';
      octets = 0;
    }
    ici += c;
    octets += n;
  }
  return [...morceaux, ici].join('\r\n ');
}

/** Le fichier d'agenda (.ics), lu par le téléphone, Google Agenda et Outlook. L'heure est celle du téléphone, sans fuseau. */
export function agenda(p: Planning, url: string, heure = '19:00', maintenant = new Date()): string {
  const plat = (j: string) => j.replaceAll('-', '');
  const marque = `${maintenant.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  const [h, m] = heure.split(':').map(Number);
  const a = (j: string, plus: number) => `${plat(j)}T${String(h + Math.floor((m + plus) / 60)).padStart(2, '0')}${String((m + plus) % 60).padStart(2, '0')}00`;
  const evenements = p.jours.flatMap((j) => {
    const journee = j.type === 'examen' || j.type === 'veille';
    const { titre, texte } = direJour(j);
    const nom = j.type === 'examen' ? 'Examen civique' : j.type === 'veille' ? 'Veille de l’examen civique' : `Examen civique : ${titre.toLowerCase()}`;
    return [
      'BEGIN:VEVENT', `UID:${plat(j.jour)}-${j.type}-${plat(p.donnees.debut)}@testciviquefrance.fr`, `DTSTAMP:${marque}`,
      ...(journee ? [`DTSTART;VALUE=DATE:${plat(j.jour)}`, `DTEND;VALUE=DATE:${plat(ajouter(j.jour, 1))}`] : [`DTSTART:${a(j.jour, 0)}`, `DTEND:${a(j.jour, j.minutes)}`]),
      `SUMMARY:${echapper(nom)}`, `DESCRIPTION:${echapper(`${texte}\n${url}`)}`, 'TRANSP:TRANSPARENT',
      ...(journee ? [] : ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${echapper(nom)}`, 'TRIGGER:PT0M', 'END:VALARM']), 'END:VEVENT',
    ];
  });
  return `${['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Test Civique France//Planning//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Examen civique', ...evenements, 'END:VCALENDAR'].map(plier).join('\r\n')}\r\n`;
}
