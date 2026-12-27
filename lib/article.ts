import type { Article, Bloc } from "@/contenu/articles";
import { NOM_RUBRIQUE } from "@/contenu/rubriques";

/**
 * Ce qui se calcule sur un article, une fois pour toutes les sorties.
 *
 * La page, le JSON-LD, les flux, la liste et les vérificateurs lisent tous le
 * texte d'un article : tout passe par ici, pour qu'un bloc ajouté demain soit
 * lu partout de la même façon. Rien dans ce fichier ne touche au DOM ni à
 * React : les scripts du robot le jouent tel quel avec Node.
 *
 * Porté de Cosme Check (`CosmetWiki/lib/article.ts`), lui-même venu de
 * MemoryPilot et de RevealChat.
 */

/** Tous les textes d'un bloc, dans l'ordre. Un bloc sans texte rend une liste vide. */
export function textesDuBloc(b: Bloc): string[] {
  switch (b.type) {
    case "liste":
      return [...b.items];
    case "encadre":
      return [...(b.titre ? [b.titre] : []), b.texte];
    case "image":
      return b.legende ? [b.legende] : [];
    case "citation":
      return b.source ? [b.texte, b.source] : [b.texte];
    case "tableau":
      return [...b.entetes, ...b.lignes.flat(), ...(b.legende ? [b.legende] : [])];
    case "qcm":
      return [b.question, ...b.choix, b.explication];
    case "cta":
      return b.texte ? [b.texte] : [];
    case "etapes":
      return [...(b.titre ? [b.titre] : []), ...b.etapes.flatMap((e) => [e.titre, ...(e.texte ? [e.texte] : []), ...(e.quand ? [e.quand] : [])])];
    case "frise":
      return [...(b.titre ? [b.titre] : []), ...b.dates.flatMap((d) => [d.date, d.texte])];
    case "comparaison":
      return [...(b.titre ? [b.titre] : []), ...b.colonnes.flatMap((c) => [c.titre, ...c.items]), ...(b.legende ? [b.legende] : [])];
    case "chiffres":
      return [...(b.titre ? [b.titre] : []), ...b.chiffres.flatMap((c) => [c.valeur, c.libelle]), ...(b.source ? [b.source] : [])];
    case "vraiFaux":
      return [...(b.titre ? [b.titre] : []), ...b.affirmations.flatMap((x) => [x.texte, x.explication])];
    case "appli":
      return [b.titre, ...b.points];
    default:
      return [b.texte];
  }
}

/** Le texte entier d'un article (chapeau, blocs, FAQ) : ce qu'on compte et ce qu'on fouille. */
export function textesDeLArticle(a: Article): string[] {
  return [a.chapo, ...a.blocs.flatMap(textesDuBloc), ...(a.faq ?? []).flatMap((q) => [q.question, q.reponse])];
}

/** Le texte sans son balisage : `**gras**` perd ses étoiles, `[lien](cible)` garde son libellé. */
export function texteBrut(texte: string): string {
  return texte
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*|==|\+\+/g, "")
    .replace(/\*([^*]+)\*/g, "$1")
    .trim();
}

/** Le nombre de mots, pour `wordCount` et pour contrôler la durée annoncée. */
export function nombreDeMots(a: Article): number {
  return textesDeLArticle(a).map(texteBrut).join(" ").split(/\s+/).filter(Boolean).length;
}

/**
 * Les adresses externes citées par un article, une par domaine : ce que le
 * JSON-LD déclare en `citation`. Les sources déclarées passent d'abord.
 */
export function sourcesCitees(a: Article): string[] {
  const vues = new Map<string, string>();
  const ajouter = (url: string) => {
    try {
      const hote = new URL(url).hostname.replace(/^www\./, "");
      if (!vues.has(hote)) vues.set(hote, url);
    } catch {
      // Une adresse illisible n'entre pas dans le JSON-LD ; seo:verifier la signale.
    }
  };
  for (const s of a.sources ?? []) ajouter(s.url);
  for (const t of textesDeLArticle(a)) {
    for (const m of t.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) ajouter(m[1]);
  }
  return [...vues.values()];
}

/**
 * Les identifiants déjà pris sur la page, qu'un titre ne doit pas reprendre :
 * deux éléments de même `id`, et l'ancre mène au premier.
 */
const RESERVES = ["contenu", "cta-fin", "article", "sommaire", "sources", "videos", "a-lire-aussi", "meme-rubrique", "titre-meme-rubrique"];

/** L'ancre de la section « Questions fréquentes », quand l'article en a une. */
export const ANCRE_FAQ = "questions-frequentes";

/** L'ancre d'un titre : sans accents, sans balisage, en minuscules et tirets. */
export function idTitre(texte: string): string {
  return (
    texteBrut(texte)
      .normalize("NFD")
      // Les accents séparés par `NFD`, écrits en points de code : ce sont des
      // caractères combinants, invisibles dans un éditeur qui les recollerait.
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80)
      .replace(/-+$/, "") || "section"
  );
}

/**
 * Une ancre par titre (`h2`, `h3`), alignée sur les blocs : `ancres[i]` est
 * celle du bloc `i`, `undefined` s'il n'est pas un titre. Un `h2` qui porte
 * un `id` le garde (les ancres des articles migrés ne changent pas). Deux
 * titres identiques reçoivent `-2`, `-3`. Un seul calcul, lu par le rendu
 * **et** par le sommaire, pour que les deux désignent les mêmes ancres.
 */
export function ancres(blocs: readonly Bloc[]): (string | undefined)[] {
  const prises = new Set<string>([...RESERVES, ANCRE_FAQ]);
  return blocs.map((b) => {
    if (b.type !== "h2" && b.type !== "h3") return undefined;
    const base = b.type === "h2" && b.id ? b.id : idTitre(b.texte);
    let id = base;
    for (let n = 2; prises.has(id); n += 1) id = `${base}-${n}`;
    prises.add(id);
    return id;
  });
}

/** Le sommaire : les titres de niveau 2, dans l'ordre, avec leur ancre. */
export function sommaire(blocs: readonly Bloc[]): { id: string; texte: string }[] {
  const ids = ancres(blocs);
  return blocs.flatMap((b, i) => (b.type === "h2" ? [{ id: ids[i] as string, texte: texteBrut(b.texte) }] : []));
}

/**
 * Où poser les deux appels qui vivent dans le texte.
 *
 * - **haut** : juste avant le premier `h2`, c'est-à-dire après le chapeau et
 *   l'introduction. Le lecteur sait de quoi on parle, et c'est là qu'il
 *   décide s'il reste.
 * - **milieu** : avant le `h2` qui tombe à la moitié des titres. Jamais avant
 *   le premier (le haut y est déjà), jamais au milieu d'une section.
 *
 * Un bloc `cta` écrit dans l'article remplace le milieu calculé, et un bloc
 * `appli` aussi (il porte son propre bouton, mesuré comme l'emplacement
 * `appli`) : un article court n'a pas besoin de deux appels au milieu. Les
 * indices rendus sont ceux du bloc **avant lequel** poser l'appel ; `null`
 * quand il n'y a pas de place.
 */
export function placesDesAppels(blocs: readonly Bloc[]): { haut: number | null; milieu: number | null } {
  const titres = blocs.flatMap((b, i) => (b.type === "h2" ? [i] : []));
  const haut = titres[0] ?? null;
  if (blocs.some((b) => b.type === "cta" || b.type === "appli")) return { haut, milieu: null };
  const rang = Math.floor(titres.length / 2);
  return { haut, milieu: rang > 0 ? titres[rang] : null };
}

/**
 * Où glisser la ressource gratuite de la rubrique (`components/ressources/BlocRessource.tsx`) : avant un `h2` de la
 * deuxième moitié, à plus de trois blocs d'un appel, d'un bloc `cta` ou d'un bloc `appli` : deux boutons ne se
 * suivent jamais. `null` : pas de place, la page la pose après l'article.
 */
export function placeRessource(blocs: readonly Bloc[]): number | null {
  const { haut, milieu } = placesDesAppels(blocs);
  const titres = blocs.flatMap((b, i) => (b.type === "h2" ? [i] : []));
  const pris = [haut, milieu, ...blocs.flatMap((b, i) => (b.type === "cta" || b.type === "appli" ? [i] : []))].filter((i): i is number => i !== null);
  const but = blocs.length * 0.6;
  const libres = titres.filter((t) => t >= blocs.length * 0.4 && pris.every((i) => Math.abs(i - t) > 3));
  return libres.sort((a, b) => Math.abs(a - but) - Math.abs(b - but))[0] ?? null;
}

/**
 * Les articles à proposer à côté d'un article : d'abord la même rubrique, puis
 * les autres, du plus récent au plus ancien.
 *
 * ⚠️ **La dernière place revient toujours à l'article le plus récent du
 * site.** Sans elle, un article publié ce matin n'apparaîtrait sous aucun
 * autre tant qu'il n'est pas le plus récent de sa rubrique ; avec elle, chaque
 * publication reçoit un lien depuis toutes les pages d'article le jour même,
 * ce qui fait explorer une page neuve. Règle reprise de RevealChat, de
 * MemoryPilot et de Cosme Check.
 */
export function suggestions(article: Article, liste: readonly Article[], combien = 3): Article[] {
  const autres = liste.filter((a) => a.slug !== article.slug);
  const recent = autres[0];
  if (!recent) return [];
  const ordre = [...autres.filter((a) => a.rubrique === article.rubrique), ...autres];
  const vus = new Set<string>([recent.slug]);
  const choix: Article[] = [];
  for (const a of ordre) {
    if (choix.length >= combien - 1) break;
    if (vus.has(a.slug)) continue;
    vus.add(a.slug);
    choix.push(a);
  }
  return [...choix, recent];
}

/**
 * L'instant de publication d'un article, tel que le déclarent la page, le
 * JSON-LD et `sitemap-news.xml` : le jour de `publieLe`, 8 h, heure d'été de
 * Paris (la forme reprise de l'ancien site).
 */
export function instantDePublication(a: Article): string {
  return `${a.publieLe}T08:00:00+02:00`;
}

/** Les heures pendant lesquelles un article reste dans `sitemap-news.xml`. */
export const HEURES_ACTUALITES = 48;

/**
 * Un article entre dans `sitemap-news.xml` tant qu'il a été publié depuis
 * moins de 48 heures. Règle de Google, relue le 20/10/2026 : « Only include
 * recent URLs for articles that were created in the last two days »
 * (developers.google.com, Create a news sitemap), 1 000 balises au plus.
 */
export function recentPourActualites(a: Article, maintenant = Date.now()): boolean {
  const age = maintenant - Date.parse(instantDePublication(a));
  return age < HEURES_ACTUALITES * 3600000;
}

/**
 * Ce que les cartes lisent d'un article : tout, sauf son corps. Les noms sont
 * ceux de l'ancien site (`lib/data/articles.ts`), gardés pour que les cartes,
 * la liste et l'accueil n'aient pas eu à changer.
 */
export type CarteArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  /** JJ/MM/AAAA, comme l'affichait l'ancien site. */
  date: string;
  readTime: number;
  views: number;
  image: string;
  featured: boolean;
};

/**
 * Les cartes d'une liste d'articles, sans leur corps.
 *
 * La liste `/articles` et ses filtres sont des composants client : tout ce
 * qu'on leur passe voyage dans la page. Leur donner les articles entiers
 * enverrait chaque texte complet au navigateur pour afficher une carte (c'est
 * ce qui se passait avant le 20/10/2026 : 850 Ko de JavaScript sur l'accueil).
 */
export function cartesDe(articles: readonly Article[]): CarteArticle[] {
  return articles.map((a) => ({
    id: a.slug,
    slug: a.slug,
    title: a.titre,
    excerpt: a.resume,
    category: NOM_RUBRIQUE[a.rubrique],
    categorySlug: a.rubrique,
    author: a.auteur,
    date: dateCourte(a.publieLe),
    readTime: a.minutes,
    views: 0,
    image: a.couverture.src,
    featured: false,
  }));
}

/** La petite taille d'une image locale (700 px) : `<nom>-s.webp` à côté de `<nom>.webp`. Une image distante reste telle quelle. */
export function petiteImage(src: string): string {
  if (/^https:\/\/images\.unsplash\.com\//.test(src)) return src.replace(/([?&])w=\d+/, "$1w=700");
  return src.replace(/\.webp$/, "-s.webp");
}

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/**
 * « 2026-04-15 » devient « 15 avril 2026 ». Écrit à la main plutôt que par
 * `Intl` : le serveur de build et le navigateur rendent le même texte, et
 * l'hydratation ne voit jamais deux dates différentes.
 */
export function dateLongue(iso: string): string {
  const [a, m, j] = iso.split("-").map(Number);
  return `${j === 1 ? "1er" : j} ${MOIS[m - 1]} ${a}`;
}

/** « 2026-04-15 » devient « 15/04/2026 », la forme des cartes. */
export function dateCourte(iso: string): string {
  const [a, m, j] = iso.split("-");
  return `${j}/${m}/${a}`;
}

/**
 * Les espaces insécables du français, posées au rendu.
 *
 * Le français met une espace avant `:`, `;`, `!`, `?` et `»`, et après `«`.
 * Écrite ordinaire, elle laisse le navigateur couper la ligne juste avant le
 * signe : sur un téléphone, un titre commençait sa deuxième ligne par un
 * deux-points. Les articles s'écrivent avec des espaces ordinaires, et la page
 * les rend insécables.
 */
export function insecables(texte: string): string {
  return texte
    .replace(/ ([:;!?»%€])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");
}
