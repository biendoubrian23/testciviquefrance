/**
 * Ce que Vercel faisait autour de Next et que Cloudflare ne fait pas seul. Partagé par les deux
 * Workers du dépôt (le site et `admin-dashboard/`).
 */

/** Ce que Vercel envoyait au navigateur pour une page rendue au build : toujours revalider. */
const CACHE_PAGE = 'public, max-age=0, must-revalidate';

const sansFaible = (etag) => etag.trim().replace(/^W\//, '');

export async function habiller(request, reponse) {
  const entetes = new Headers(reponse.headers);

  // Les adresses de test ne doivent pas être indexées.
  if (new URL(request.url).hostname.endsWith('.workers.dev')) entetes.set('X-Robots-Tag', 'noindex');
  if (/^s-maxage=\d+, stale-while-revalidate/.test(entetes.get('cache-control') ?? '')) entetes.set('cache-control', CACHE_PAGE);

  // Les redirections du middleware ne passent pas par headers() de next.config.js.
  if (!entetes.has('strict-transport-security')) entetes.set('strict-transport-security', 'max-age=63072000; includeSubDomains; preload');

  // Un robot ou un navigateur qui a déjà la page reçoit 304.
  const etag = entetes.get('etag');
  const connus = request.headers.get('if-none-match');
  if (etag && connus && reponse.status === 200 && connus.split(',').some((e) => sansFaible(e) === sansFaible(etag))) {
    await reponse.body?.cancel();
    entetes.delete('content-length');
    return new Response(null, { status: 304, headers: entetes });
  }
  return new Response(reponse.body, { status: reponse.status, statusText: reponse.statusText, headers: entetes });
}
