/**
 * Construit le site pour Cloudflare Workers (Next puis OpenNext), dans le dossier courant.
 *
 *   npm run cf:build                       les variables NEXT_PUBLIC_* viennent de l'environnement (GitHub Actions)
 *   npm run cf:build -- --env <fichier>    ou d'un fichier .env : seules ses NEXT_PUBLIC_* sont lues
 *
 * Sert aux deux projets du dépôt (le site et `admin-dashboard/`). Ce qu'il ajoute à
 * `opennextjs-cloudflare build` :
 *
 * - il refuse de construire à côté d'un `.env` : OpenNext recopie en clair, dans le Worker,
 *   toutes les variables de ces fichiers, clés secrètes comprises. Les secrets se posent sur le
 *   Worker (`wrangler secret bulk`), jamais au build ;
 * - il construit à l'heure UTC, comme Vercel : `/feed.xml` calcule ses dates dans le fuseau local ;
 * - il écrit `_headers` à partir de `headers()` de next.config.js. Cloudflare sert les fichiers
 *   statiques sans réveiller le Worker, donc sans passer par Next : sans ce fichier, images,
 *   robots.txt et ads.txt perdraient leurs en-têtes. Une seule source : next.config.js.
 */
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const args = process.argv.slice(2);
const option = (nom) => (args.includes(nom) ? args[args.indexOf(nom) + 1] : undefined);
const racine = process.cwd();
const stop = (message) => {
  console.error(`\ncf:build : ${message}\n`);
  process.exit(1);
};

const envLocaux = readdirSync(racine).filter((f) => /^\.env(\..+)?$/.test(f) && f !== '.env.example');
if (envLocaux.length) stop(`${envLocaux.join(', ')} dans ${racine} : OpenNext mettrait ces clés en clair dans le Worker. Construire depuis un arbre de travail sans .env.`);

const env = { ...process.env, TZ: 'UTC', NEXT_TELEMETRY_DISABLED: '1' };
const fichier = option('--env');
if (fichier) {
  for (const ligne of readFileSync(fichier, 'utf8').split(/\r?\n/)) {
    const m = ligne.match(/^\s*(NEXT_PUBLIC_[A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^(["'])(.*)\1$/, '$2');
  }
}
const requises = (option('--requises') ?? '').split(',').filter(Boolean);
const manquantes = requises.filter((nom) => !env[nom]);
if (manquantes.length) stop(`variables de build absentes : ${manquantes.join(', ')}`);
// Lue au chargement de routes que Next ouvre pendant le build ; la vraie clé est un secret du Worker.
env.STRIPE_SECRET_KEY = 'sk_test_placeholder';

const build = spawnSync('npx', ['opennextjs-cloudflare', 'build'], { stdio: 'inherit', shell: true, env });
if (build.status !== 0) process.exit(build.status ?? 1);

/* ------------------------------------------------------------- _headers */
const config = createRequire(path.join(racine, 'package.json'))('./next.config.js');
const regles = [...((await config.headers?.()) ?? [])];
// Cloudflare additionne un en-tête posé par deux règles, alors que dans Next la dernière gagne. On suit donc,
// fichier par fichier, ce que `_headers` donne déjà, et on n'écrit une règle que pour ce qui manque.
const assets = path.join(racine, '.open-next', 'assets');
const fichiers = readdirSync(assets, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => `/${path.relative(assets, path.join(f.parentPath, f.name)).replaceAll('\\', '/')}`)
  .filter((f) => f !== '/_headers' && !f.startsWith('/cdn-cgi/'));
const poses = new Map(fichiers.map((f) => [f, {}]));
// Les adresses de test ne doivent pas être indexées. Un motif n'apparaît qu'une fois : ses en-têtes sont groupés.
const blocs = new Map([['https://:worker.:compte.workers.dev/*', ['X-Robots-Tag: noindex']]]);
// Cloudflare annonce les .txt sans jeu de caractères : les accents de llms.txt s'afficheraient mal.
regles.unshift({ source: '/:path*.txt', headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }] });
for (const { source, headers, has, missing } of regles) {
  if (has || missing) stop(`headers() de next.config.js : la règle ${source} porte une condition que _headers ne sait pas écrire.`);
  const motif = source.replace(/:[a-zA-Z]+\*/g, '*').replace(/\(\.\*\)/g, '*');
  if (/[:()]/.test(motif) || (motif.match(/\*/g) ?? []).length > 1) stop(`headers() de next.config.js : motif ${source} à traduire à la main pour _headers.`);
  const expression = new RegExp(`^${motif.split('*').map((m) => m.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`);
  const vises = fichiers.filter((f) => expression.test(f));
  for (const { key, value } of headers) {
    if (`${key}: ${value}`.length > 2000) stop(`${key} dépasse les 2 000 caractères de _headers.`);
    const nom = key.toLowerCase();
    const contraire = vises.find((f) => poses.get(f)[nom] !== undefined && poses.get(f)[nom] !== value);
    if (contraire) stop(`headers() de next.config.js : ${key} a deux valeurs pour ${contraire}, _headers les additionnerait.`);
    const manquants = vises.filter((f) => poses.get(f)[nom] === undefined);
    // Un motif entier s'il ne recouvre rien, sinon les seuls fichiers qui n'ont pas encore l'en-tête.
    for (const cible of vises.length && manquants.length === vises.length ? [motif] : manquants) blocs.set(cible, [...(blocs.get(cible) ?? []), `${key}: ${value}`]);
    for (const f of manquants) poses.get(f)[nom] = value;
  }
}
if (blocs.size > 100) stop(`_headers compte ${blocs.size} règles, Cloudflare en accepte 100.`);
const texte = [...blocs].map(([motif, entetes]) => [motif, ...entetes.map((e) => `  ${e}`)].join('\n')).join('\n\n');
writeFileSync(path.join(assets, '_headers'), `# Écrit par cloudflare/construire.mjs depuis headers() de next.config.js.\n${texte}\n`);
console.log(`_headers : ${blocs.size} règles, pour ${fichiers.length} fichiers`);
