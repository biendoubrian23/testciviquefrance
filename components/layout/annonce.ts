/** La fermeture de la bande d'annonce, partagée entre la bande et le `<head>`. */
export const CLE_ANNONCE = 'announcement-banner-closed';

/**
 * Lancé dans le `<head>` : chez qui l'a fermée, la page s'affiche tout de suite
 * sans la bande, et rien ne saute.
 */
export const SCRIPT_ANNONCE = `try{if(localStorage.getItem('${CLE_ANNONCE}')==='true')document.documentElement.dataset.annonce='fermee'}catch(e){}`;
