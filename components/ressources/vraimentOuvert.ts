/**
 * Agit quand la page est vraiment sous les yeux de quelqu'un. Les robots des messageries ouvrent chaque lien d'un e-mail,
 * parfois avec un vrai navigateur : ils ne montrent la page à personne, et se déclarent pilotés. Rend de quoi annuler.
 */
export function vraimentOuvert(faire: () => void): () => void {
  if (navigator.webdriver) return () => {};
  let fait = false;
  const essayer = () => {
    if (fait || document.visibilityState !== 'visible') return;
    fait = true;
    faire();
  };
  // Une demi-seconde : le temps de voir la page, trop long pour un robot qui passe.
  const minuterie = setTimeout(essayer, 500);
  document.addEventListener('visibilitychange', essayer);
  return () => {
    fait = true;
    clearTimeout(minuterie);
    document.removeEventListener('visibilitychange', essayer);
  };
}
