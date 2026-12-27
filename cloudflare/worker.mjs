/**
 * L'entrée du Worker `testcivique` : le site construit par OpenNext, plus ce que Vercel faisait autour.
 */
import siteNext from '../.open-next/worker.js';
import { HEURES_ACTUALITES } from '../lib/article.ts';
import { absente } from './absente.mjs';
import { habiller } from './commun.mjs';

/**
 * `/sitemap-news.xml` est rendu au build et n'a droit qu'aux articles de moins de 48 heures. Un article
 * n'y entre qu'avec un déploiement ; entre deux, il suffit de retirer ceux qui ont vieilli.
 */
function sansArticlesPerimes(xml, maintenant = Date.now()) {
  return xml.replace(/ {2}<url>[\s\S]*?<\/url>\n?/g, (bloc) => {
    const date = bloc.match(/<news:publication_date>([^<]+)</)?.[1];
    return date && maintenant - Date.parse(date) >= HEURES_ACTUALITES * 3600000 ? '' : bloc;
  });
}

/**
 * `/_next/image` : l'image redimensionnée est gardée au plus près du visiteur, un an, comme l'annonce
 * `minimumCacheTTL`. Sans cela chaque visite la recalculerait. La version du Worker est dans la clé :
 * une image remplacée sous le même nom est donc recalculée au déploiement suivant.
 */
async function imageOptimisee(request, env, ctx) {
  const accepte = request.headers.get('accept') ?? '';
  const cle = new URL(request.url);
  cle.searchParams.set('format', accepte.includes('image/avif') ? 'avif' : accepte.includes('image/webp') ? 'webp' : 'origine');
  cle.searchParams.set('version', env.VERSION?.id ?? '');
  const enCache = await caches.default.match(cle.href);
  if (enCache) return enCache;
  const reponse = await siteNext.fetch(request, env, ctx);
  if (reponse.status !== 200) return reponse;
  const image = new Response(reponse.body, reponse);
  image.headers.set('cache-control', 'public, max-age=31536000, immutable');
  ctx.waitUntil(caches.default.put(cle.href, image.clone()));
  return image;
}

const CRON_INDEXNOW = '0 7 * * *';

async function passerLesRappels(env, ctx) {
  const reponse = await siteNext.fetch(
    new Request('https://www.testciviquefrance.fr/api/rappels/envoyer', { method: 'POST', headers: { authorization: `Bearer ${env.CRON_SECRET}` } }),
    env,
    ctx,
  );
  const texte = await reponse.text();
  if (!reponse.ok) throw new Error(`Rappels : HTTP ${reponse.status} ${texte.slice(0, 300)}`);
  console.log(`Rappels : ${texte.slice(0, 500)}`);
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/_next/image' && request.method === 'GET') return habiller(request, await imageOptimisee(request, env, ctx));

    const lirePlan = () => siteNext.fetch(new Request('https://www.testciviquefrance.fr/sitemap.xml'), env, ctx);
    let reponse = await absente(request, await siteNext.fetch(request, env, ctx), lirePlan);
    if (pathname === '/sitemap-news.xml' && reponse.status === 200 && request.method === 'GET') {
      const entetes = new Headers(reponse.headers);
      entetes.delete('etag');
      entetes.delete('content-length');
      reponse = new Response(sansArticlesPerimes(await reponse.text()), { status: 200, headers: entetes });
    }
    return habiller(request, reponse);
  },

  /**
   * Les rappels par e-mail, chaque heure (`lib/rappels/envoi.ts` : la route se tait la nuit).
   *
   * IndexNow, une fois par jour (`triggers.crons` de wrangler.jsonc). IndexNow refuse parfois les adresses de sortie
   * partagées de Cloudflare (429) : l'envoi sûr est celui du robot SEO, depuis le PC (`npm run indexnow`).
   */
  async scheduled(evenement, env, ctx) {
    if (evenement.cron !== CRON_INDEXNOW) return passerLesRappels(env, ctx);
    const reponse = await siteNext.fetch(
      new Request('https://www.testciviquefrance.fr/api/indexnow', { headers: { authorization: `Bearer ${env.CRON_SECRET}` } }),
      env,
      ctx,
    );
    const texte = await reponse.text();
    if (!reponse.ok) throw new Error(`IndexNow : HTTP ${reponse.status} ${texte.slice(0, 200)}`);
    console.log(`IndexNow : ${texte.slice(0, 500)}`);
  },
};
