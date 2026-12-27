/**
 * Aucune page 404 pour une personne : une adresse qui n'existe pas mène à une vraie page (`cloudflare/absente.mjs`).
 *
 *   node --test scripts/absentes.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { absente, destination } from '../cloudflare/absente.mjs';

const RACINE = new URL('../', import.meta.url);
const lire = (f) => readFileSync(new URL(f, RACINE), 'utf8');
const { adresses, redirigees } = JSON.parse(lire('scripts/seo/anciennes-adresses.json'));
const fixes = [...lire('app/sitemap.ts').matchAll(/fixe\('([^']+)'/g)].map((m) => m[1]);
const rubriques = ['cadre-legal', 'thematiques', 'preparation', 'conseils', 'actualites'].map((r) => `/articles/rubrique/${r}`);
const pages = ['/', '/articles', '/auteurs/brian-biendou', ...rubriques, ...fixes, ...adresses, '/articles/devise-de-la-france', '/articles/anef-code-connexion'];
const existe = (p) => pages.includes(p) || p === '/' || existsSync(new URL(`app${p}/page.tsx`, RACINE));

const CAS = {
  // La page voulue : un mot proche, une faute de frappe, une autre année
  '/tarif': '/tarifs', '/pricing': '/tarifs', '/Tarifs.html': '/tarifs', '/tarfis': '/tarifs', '/connexion': '/login', '/inscription': '/signup', '/test': '/test-gratuit', '/test-gratuti': '/test-gratuit',
  '/blog': '/articles', '/blog/devise-de-la-france': '/articles/devise-de-la-france', '/devise-de-la-france': '/articles/devise-de-la-france', '/articles/anef-code-conexion': '/articles/anef-code-connexion',
  '/articles/oqtf-2025-droits-recours-expulsion-aide-juridictionnelle-test-civique': '/articles/oqtf-2026-droits-recours-expulsion-aide-juridictionnelle-test-civique',
  '/actualites': '/articles/rubrique/actualites', '/confidentialite': '/politique-confidentialite', '/%C3%A9ligibilit%C3%A9': '/eligibilite-examen-civique', '/planning-revision': '/planning-revision-examen-civique', '/accueil': '/',
  // La même famille
  '/articles/un-article-parti': '/articles', '/articles/rubrique/cuisine': '/articles', '/auteurs/quelqu-un': '/a-propos', '/question/9999': '/test-gratuit', '/tarifs/noel': '/tarifs',
  '/dashboard/examens/zzz/yyy': '/dashboard', '/dashboard/tarifs': '/dashboard', '/mon-espace': '/dashboard',
  // La page stratégique
  '/cette-page-n-existe-pas': '/', '/a/b/c/d': '/', '/%E0%A4%A': '/', '//evil.example/x': '/', '/wp-admin': '/',
};
const demande = (chemin, init) => new Request(`https://www.testciviquefrance.fr${chemin}`, init);
const plan = async () => new Response(pages.map((p) => `<url><loc>https://www.testciviquefrance.fr${p}</loc></url>`).join(''));
const perdue = (entetes) => new Response('absente', { status: 404, headers: entetes });

test('chaque adresse inconnue mène à la bonne page, et cette page existe', () => {
  assert.ok(fixes.length >= 12);
  for (const [de, vers] of Object.entries(CAS)) {
    assert.equal(destination(de, pages), vers, de);
    assert.ok(existe(vers), vers);
  }
});

test('jamais de boucle, même si la page d’arrivée disparaît ou si le plan du site ne se lit pas', () => {
  for (const liste of [pages, []]) {
    for (const depart of [...Object.keys(CAS), ...pages, ...Object.keys(redirigees)]) {
      const vus = new Set();
      for (let ici = depart; ici !== '/'; ici = destination(ici, liste)) {
        assert.ok(!vus.has(ici) && vus.size < 5, `${depart} tourne en rond : ${[...vus].join(' > ')}`);
        vus.add(ici);
      }
    }
  }
});

test('la redirection : provisoire, jamais gardée, avec la session et l’origine de la visite', async () => {
  const entetes = new Headers();
  entetes.append('set-cookie', 'a=1');
  entetes.append('set-cookie', 'b=2');
  const r = await absente(demande('/pricing?utm_source=tiktok&_rsc=abc', { headers: { rsc: '1' } }), perdue(entetes), plan);
  assert.deepEqual([r.status, r.headers.get('location'), r.headers.get('cache-control'), r.headers.get('x-page-absente')], [302, '/tarifs?utm_source=tiktok', 'no-store', '1']);
  assert.deepEqual(r.headers.getSetCookie(), ['a=1', 'b=2']);
  assert.equal((await absente(demande('/zzz', { method: 'HEAD' }), perdue(), plan)).status, 302);
});

test('ce qui garde son 404, et ce qui ne change pas', async () => {
  const gardees = ['/api/rien', '/_next/static/x', '/images/x.webp', '/ressources/x.pdf', '/flux.json', '/robots2.txt', '/plan.xml', '/wp-login.php', '/sw2.js', '/.well-known/security', '/.env'];
  for (const c of gardees) assert.equal((await absente(demande(c), perdue(), plan)).status, 404, c);
  assert.equal((await absente(demande('/zzz', { method: 'POST', body: 'x' }), perdue(), plan)).status, 404);
  assert.equal((await absente(demande('/'), perdue(), plan)).status, 404, 'l’accueil n’est jamais redirigé');
  assert.equal((await absente(demande('/tarifs'), new Response('panne', { status: 500 }), plan)).status, 500, 'une panne reste une panne');
  assert.equal((await absente(demande('/%E0%A4%A'), new Response('refus', { status: 500 }), plan)).headers.get('location'), '/', 'une adresse coupée n’est pas une panne');
  const bonne = new Response('ok');
  assert.equal(await absente(demande('/tarifs'), bonne, () => assert.fail('une visite normale ne lit pas le plan')), bonne);
});
