/**
 * Le banc des questions : `node scripts/verifier-questions.mjs [fichier…]`
 * Lit `lib/questions/themes/*.ts`, `lib/questions/examens/*.ts`,
 * `lib/questions/test-gratuit.ts`, `extrait.ts` et `rappels.ts`, et refuse ce
 * qu'une relecture laisse passer : mauvais nombre de questions, réponses en
 * double, bonne réponse toujours la plus longue, phrases trop longues, tiret
 * cadratin, et tout intitulé présent deux fois sur le site : le site annonce
 * « plus de 1 000 questions », elles doivent donc être toutes différentes.
 */
import { readdirSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const R = new URL('../lib/questions/', import.meta.url);
const demandes = process.argv.slice(2).map((x) => x.replace(/^.*[\\/]/, '').replace(/\.ts$/, ''));
const lots = [
  ...['themes', 'examens'].flatMap((d) => (existsSync(new URL(d, R)) ? readdirSync(new URL(d, R)).filter((f) => f.endsWith('.ts')).map((f) => `${d}/${f}`) : [])),
  ...['test-gratuit.ts', 'extrait.ts', 'rappels.ts'].filter((f) => existsSync(new URL(f, R))),
].filter((f) => !demandes.length || demandes.includes(f.replace(/^.*\//, '').replace(/\.ts$/, '')));

const REPARTITION = { principes: 11, institutions: 6, droits: 11, histoire: 8, societe: 4 };
const norme = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
let fautes = 0;
const partout = new Map();
for (const f of lots) {
  const m = await import(pathToFileURL(new URL(f, R).pathname.replace(/^\/([A-Z]:)/, '$1')).href);
  const brut = m.default;
  const dit = (t) => { fautes++; console.log(`${f} : ${t}`); };
  const theme = f.startsWith('themes/');
  const groupes = theme ? brut : [brut];
  if (theme && brut.length !== 10) dit(`${brut.length} niveaux au lieu de 10`);
  const dans = new Map();
  let plusLongue = 0, total = 0;
  groupes.forEach((g, n) => {
    const ou = theme ? `niveau ${n + 1}` : 'lot';
    const attendu = f.startsWith('examens/') ? 40 : 10;
    if (g.length !== attendu) dit(`${ou} : ${g.length} questions au lieu de ${attendu}`);
    g.forEach((x, i) => {
      const la = `${ou}, question ${i + 1}`;
      total++;
      if (!x.q || !x.e || x.r?.length !== 4) return dit(`${la} : champ manquant`);
      if (new Set(x.r.map(norme)).size !== 4) dit(`${la} : deux réponses identiques`);
      if (x.q.length > (x.situation ? 230 : 130)) dit(`${la} : intitulé trop long (${x.q.length})`);
      if (x.r.some((r) => r.length > 90)) dit(`${la} : réponse trop longue`);
      if (x.e.length > 220) dit(`${la} : explication trop longue (${x.e.length})`);
      if (/[\u2013\u2014]/.test(x.q + x.r.join('') + x.e)) dit(`${la} : tiret long`);
      if (/\barticles? (L\.|R\.|\d)/i.test(x.q) && !/article (1er|1) de la Constitution/i.test(x.q)) dit(`${la} : numéro d'article dans l'intitulé`);
      if (x.r[0].length > 1.35 * Math.max(...x.r.slice(1).map((r) => r.length)) && x.r[0].length > 18) plusLongue++;
      const k = norme(x.q);
      if (dans.has(k)) dit(`${la} : intitulé déjà en ${dans.get(k)}`);
      dans.set(k, la);
      partout.set(k, [...(partout.get(k) ?? []), `${f} ${la}`]);
    });
  });
  if (plusLongue > total * 0.12) dit(`la bonne réponse est nettement la plus longue ${plusLongue} fois sur ${total} : on la devine`);
  if (f.startsWith('examens/')) {
    for (const [t, n] of Object.entries(REPARTITION)) { const v = brut.filter((x) => x.theme === t).length; if (v !== n) dit(`${v} questions « ${t} » au lieu de ${n}`); }
    for (const t of ['principes', 'droits']) { const v = brut.filter((x) => x.theme === t && x.situation).length; if (v !== 6) dit(`${v} mises en situation « ${t} » au lieu de 6`); }
  }
  console.log(`${f} : ${total} questions`);
}
const doubles = [...partout.values()].filter((l) => l.length > 1);
for (const l of doubles) { fautes++; console.log(`même intitulé : ${l.join(' | ')}`); }
if (!demandes.length) console.log(`${partout.size} questions différentes`);
console.log(fautes ? `${fautes} fautes` : 'tout est bon');
process.exit(fautes ? 1 : 0);
