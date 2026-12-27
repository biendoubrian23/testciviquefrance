/** Des jours « AAAA-MM-JJ », sans heure ni fuseau : le même calcul sur le serveur et dans le navigateur. */
const JOUR = 86_400_000;
export const ajouter = (jour: string, n: number) => new Date(Date.parse(jour) + n * JOUR).toISOString().slice(0, 10);
export const ecart = (de: string, a: string) => Math.round((Date.parse(a) - Date.parse(de)) / JOUR);
/** 0 : dimanche. */
export const jourSemaine = (jour: string) => new Date(jour).getUTCDay();
export const estJour = (v: unknown): v is string =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;

const ecrire = (jour: string, format: Intl.DateTimeFormatOptions) =>
  new Date(`${jour}T12:00:00Z`).toLocaleDateString('fr-FR', { ...format, timeZone: 'UTC' }).replace(/\b1 (?=\p{L})/u, '1er ');
/** « mardi 5 janvier » */
export const jourEntier = (jour: string) => ecrire(jour, { weekday: 'long', day: 'numeric', month: 'long' });
/** « 5 janvier » */
export const jourMois = (jour: string) => ecrire(jour, { day: 'numeric', month: 'long' });
/** « mar. 5 janv. » */
export const jourCourt = (jour: string) => ecrire(jour, { weekday: 'short', day: 'numeric', month: 'short' });
export const enJours = (n: number) => (n > 1 ? `${n} jours` : '1 jour');
