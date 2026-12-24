/**
 * Contrôles légers avant l'envoi : la vraie vérification est chez Supabase.
 * L'ancienne règle refusait des adresses réelles (qq.com, ya.ru, wp.pl, bk.ru :
 * « domaine trop court »), donc une partie des étrangers à qui le site s'adresse.
 */
export const emailValide = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

export const REGLE_MOT_DE_PASSE = '8 caractères minimum, lettres et chiffres.';

/** Ce qui manque au mot de passe, à écrire sous le champ ; `null` s'il convient. */
export function manqueAuMotDePasse(motDePasse: string): string | null {
  if (!motDePasse) return 'Choisissez un mot de passe de 8 caractères minimum.';
  if (motDePasse.length < 8) return `Il faut 8 caractères minimum, il y en a ${motDePasse.length}.`;
  if (!/\p{L}/u.test(motDePasse)) return 'Ajoutez au moins une lettre.';
  if (!/\d/.test(motDePasse)) return 'Ajoutez au moins un chiffre.';
  return null;
}

/** L'adresse déjà tapée suit d'une page à l'autre, sans passer par l'URL (elle finirait dans la mesure d'audience). */
const CLE_EMAIL = 'tcf_email';

export function garderEmail(email: string): void {
  try {
    sessionStorage.setItem(CLE_EMAIL, email.trim());
  } catch {
    // Stockage refusé : l'adresse sera à retaper.
  }
}

export function lireEmail(): string {
  try {
    return sessionStorage.getItem(CLE_EMAIL) ?? '';
  } catch {
    return '';
  }
}
