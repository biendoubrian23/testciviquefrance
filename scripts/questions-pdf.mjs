/**
 * Les questions officielles avec leurs réponses, en PDF à imprimer : un PDF par démarche dans public/ressources/.
 *
 *   node scripts/questions-pdf.mjs            les trois
 *   node scripts/questions-pdf.mjs html       garde aussi les pages HTML dans .next/questions-pdf, pour les regarder
 *
 * Aucune dépendance de plus : c'est Chrome qui écrit le PDF. À relancer quand lib/questions/officielles.json change.
 */
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dossier = path.join(racine, '.next', 'questions-pdf');
fs.mkdirSync(dossier, { recursive: true });
fs.mkdirSync(path.join(racine, 'public', 'ressources'), { recursive: true });
const paquet = path.join(dossier, 'donnees.mjs');
await build({
  stdin: {
    contents: `export * from './lib/questions/officielles'; export { CATEGORIE_DU_THEME } from './lib/questions'; export { trouverCategorie } from './lib/data/categories'; export { insecable } from './lib/utils/typo';`,
    resolveDir: racine, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: paquet, alias: { '@': racine }, logLevel: 'error',
});
const { LISTES, SOURCES, THEMES_OFFICIELS, questionsDeLaListe, CATEGORIE_DU_THEME, trouverCategorie, insecable } = await import(pathToFileURL(paquet));

const CHROME = [
  process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((c) => c && fs.existsSync(c));
if (!CHROME) throw new Error('Chrome est introuvable : donnez son chemin dans la variable CHROME.');

const t = (s) => insecable(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"([^"]*)"/g, '«\u00a0$1\u00a0»').replace(/(\d+)(re|er|ère|e) /g, '$1<sup>$2</sup> ');
const logo = `data:image/png;base64,${fs.readFileSync(path.join(racine, 'public', 'logo.png')).toString('base64')}`;

const CSS = `
@page { size: A4; margin: 14mm 13mm 15mm; @bottom-left { content: "www.testciviquefrance.fr"; font: 600 8pt Montserrat, Arial, sans-serif; color: #4b5563 } @bottom-right { content: counter(page) " / " counter(pages); font: 600 8pt Montserrat, Arial, sans-serif; color: #4b5563 } }
@page :first { margin: 0; @bottom-left { content: none } @bottom-right { content: none } }
* { box-sizing: border-box; margin: 0 }
body { font: 10pt/1.38 Montserrat, Arial, sans-serif; color: #111827; -webkit-print-color-adjust: exact; print-color-adjust: exact }
sup { font-size: .65em; line-height: 0 }
.une { height: 297mm; display: flex; flex-direction: column; break-after: page }
.bleu { flex: 1; background: #2563eb; color: #fff; padding: 20mm 18mm; display: flex; flex-direction: column; justify-content: space-between }
.nom { font-size: 13pt; font-weight: 700 }
.nombre { font-size: 120pt; line-height: 1; font-weight: 800; letter-spacing: -4pt }
h1 { font-size: 27pt; line-height: 1.15; font-weight: 800; max-width: 160mm }
.carres { display: grid; grid-template-columns: repeat(5, 1fr) }
.carres div { height: 38mm; padding: 5mm 4mm; display: flex; flex-direction: column; justify-content: space-between; font-weight: 700; font-size: 9.5pt; line-height: 1.2 }
.carres b { font-size: 24pt; line-height: 1 }
.mode { padding: 11mm 18mm 13mm }
.mode ol { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 7mm; font-weight: 600; font-size: 10.5pt }
.mode ol b { display: block; font-size: 22pt; line-height: 1.1; color: #2563eb }
.mode p { margin-top: 8mm; font-size: 8pt; color: #4b5563 }
table { width: 100%; border-collapse: collapse }
thead { display: table-header-group }
th.theme { text-align: left; padding: 3.2mm 4mm; font-size: 13pt; font-weight: 800 }
th.theme span { float: right; font-size: 10pt; font-weight: 600; padding-top: .8mm }
.espace td { height: 7mm; border: 0 }
td { border-bottom: .3mm solid #d1d5db; padding: 1.9mm 2.5mm; vertical-align: top }
tr { break-inside: avoid }
.case { width: 8mm; padding-left: 0 }
.case i { display: block; width: 4.4mm; height: 4.4mm; border: .4mm solid #111827; border-radius: .6mm; margin-top: .3mm }
.no { width: 10mm; color: #4b5563; font-weight: 600; font-size: 8.5pt; padding-left: 0; padding-top: 2.2mm }
.q { width: 45% }
.r { font-weight: 700 }
.r small { font-weight: 500; color: #6b7280; font-size: 7pt; white-space: nowrap }
.fin { break-before: page }
.fin h2 { font-size: 17pt; font-weight: 800; margin-bottom: 4mm }
.fin h2:not(:first-child) { margin-top: 9mm }
.fin p { margin-bottom: 2.5mm }
.fin ul { padding-left: 5mm; margin-bottom: 2.5mm }
.sources { columns: 2; column-gap: 8mm; padding: 0; list-style: none; font-size: 7.2pt; line-height: 1.3 }
.sources li { break-inside: avoid; margin-bottom: 1.3mm; padding-left: 7mm; position: relative }
.sources b { position: absolute; left: 0 }
.sources a { color: #111827; text-decoration: none }
`;

function page(liste) {
  const { nom, publiees, date, url } = LISTES[liste];
  const toutes = questionsDeLaListe(liste);
  const avec = toutes.filter((q) => q.r);
  const sans = toutes.filter((q) => !q.r);
  // Les sources sont renumérotées dans l'ordre où cette liste les cite.
  const citees = [];
  const rang = (s) => { if (!citees.includes(s)) citees.push(s); return citees.indexOf(s) + 1; };
  const parTheme = THEMES_OFFICIELS.map((theme) => ({ c: trouverCategorie(CATEGORIE_DU_THEME[theme]), qs: avec.filter((q) => q.theme === theme) }));
  let no = 0;
  const tables = parTheme.map(({ c, qs }) => `<table><thead><tr><th class="theme" colspan="4" style="background:${c.couleur};color:${c.encre}">${t(c.nom)}<span>${qs.length} questions</span></th></tr></thead><tbody>
${qs.map((q) => `<tr><td class="case"><i></i></td><td class="no">${++no}</td><td class="q">${t(q.q)}</td><td class="r">${t(q.r)} <small>[${rang(q.s)}]</small></td></tr>`).join('\n')}
<tr class="espace"><td colspan="4"></td></tr></tbody></table>`).join('\n');
  const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${avec.length} questions de l'examen civique avec réponses : ${nom}</title><style>${CSS}</style></head><body>
<section class="une">
  <div class="bleu"><p class="nom">Test Civique France</p><div><p class="nombre">${avec.length}</p><h1>questions de l’examen civique, avec leurs réponses</h1><p style="font-size:15pt;font-weight:600;margin-top:5mm">Pour ${nom}</p></div></div>
  <div class="carres">${parTheme.map(({ c, qs }) => `<div style="background:${c.couleur};color:${c.encre}"><b>${qs.length}</b>${t(c.court)}</div>`).join('')}</div>
  <div class="mode"><ol><li><b>1</b>Cachez la colonne de droite avec une feuille.</li><li><b>2</b>Répondez à voix haute, puis regardez.</li><li><b>3</b>Cochez ce que vous savez. Demain, refaites les autres.</li></ol>
  <p>Questions : ministère de l’Intérieur, ${date}. Réponses : écrites par Test Civique France d’après les sources officielles citées à la fin, relues le 27 décembre 2026. Test Civique France est un site privé. Ce n’est pas un service de l’État.</p></div>
</section>
${tables}
<section class="fin">
  <h2>À savoir avant l’examen</h2>
  <ul><li>L’examen a 40 questions : 28 de connaissance et 12 mises en situation.</li><li>Il faut 32 bonnes réponses sur 40, en 45 minutes au plus.</li><li>Le ministère publie les questions de connaissance. Il ne publie ni les choix de réponse, ni les mises en situation.</li><li>Le jour de l’examen, les quatre choix peuvent avoir d’autres mots que nos réponses. Apprenez l’idée, pas la phrase.</li></ul>
  ${sans.length ? `<h2>${sans.length === 1 ? 'La question laissée de côté' : `Les ${sans.length} questions laissées de côté`}</h2><p>Sans les choix de réponse, ${sans.length === 1 ? 'elle a' : 'elles ont'} plusieurs réponses possibles. Nous ne devinons pas.</p><ul>${sans.map((q) => `<li>${t(q.q)}</li>`).join('')}</ul>` : ''}
  ${publiees !== toutes.length ? `<p>La liste du ministère a ${publiees} lignes : une question y est écrite deux fois.</p>` : ''}
  <h2>Pour continuer</h2><p>Un test gratuit de 10 questions, corrigé tout de suite : <b>www.testciviquefrance.fr/test-gratuit</b></p>
  <h2>Les sources</h2><p>Liste des questions : ${url.replace(/&/g, '&amp;')}</p>
  <ol class="sources">${citees.map((s, i) => `<li><b>${i + 1}</b><a href="${SOURCES[s][1]}">${t(SOURCES[s][0])}</a></li>`).join('')}</ol>
</section></body></html>`;
  return { html, compte: avec.length };
}

for (const liste of Object.keys(LISTES)) {
  const { html, compte } = page(liste);
  const fichier = path.join(dossier, `${liste}.html`);
  fs.writeFileSync(fichier, html);
  const sortie = path.join(racine, 'public', LISTES[liste].pdf);
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'questions-pdf-'));
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--no-first-run', `--user-data-dir=${profil}`, '--no-pdf-header-footer', `--print-to-pdf=${sortie}`, pathToFileURL(fichier).href], { stdio: 'ignore' });
  fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  console.log(`${liste} : ${compte} questions, ${(fs.statSync(sortie).size / 1024).toFixed(0)} Ko, ${LISTES[liste].pdf}`);
  if (process.argv[2] !== 'html') fs.rmSync(fichier);
}
