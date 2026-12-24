/**
 * La page demandée avant de devoir se connecter : un lien d'e-mail vers un quiz mène à la connexion,
 * puis au quiz. Dans l'adresse pour le mot de passe, dans un cookie de 15 minutes pour l'aller-retour
 * chez Google.
 */
export const COOKIE_SUITE = 'tcf_suite';

/** Seulement une adresse du site : `//ailleurs.com` ou `@ailleurs.com` enverrait un membre connecté chez un autre. */
export function cheminLocal(chemin: string | null | undefined): string | null {
  return chemin && /^\/(?![/\\])/.test(chemin) ? chemin : null;
}

export const suiteDeLAdresse = () => cheminLocal(new URLSearchParams(window.location.search).get('suite'));

export function garderSuite(): void {
  const suite = suiteDeLAdresse();
  if (suite) document.cookie = `${COOKIE_SUITE}=${encodeURIComponent(suite)}; path=/auth; max-age=900; samesite=lax`;
}
