/** Espaces insécables à la française : jamais un « ? » ou un « € » seul au début d'une ligne. */
export const insecable = (texte: string) => texte.replace(/ (?=[?!:;€%»])/g, '\u00a0').replace(/« /g, '«\u00a0');
