/**
 * Déroule les rappels par e-mail dans le temps, sans rien envoyer.
 *
 *   node scripts/essai-rappels.mjs            les règles ; échoue si l'une d'elles casse
 *   node scripts/essai-rappels.mjs urgent     le calendrier d'une personne (voir CAS)
 *   node scripts/essai-rappels.mjs html <dossier>   chaque e-mail en page HTML, pour les regarder
 */
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sortie = path.join(racine, '.next', 'essai-rappels.mjs');
await build({
  stdin: {
    contents: `export * from './lib/rappels/decision'; export * from './lib/rappels/modeles'; export { enPersonne } from './lib/rappels/envoi'; export { questionsDesRappels, CATEGORIE_DU_THEME } from './lib/questions';`,
    resolveDir: racine,
    loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, alias: { '@': racine }, logLevel: 'error',
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
});
const { prochainRappel, ecrire, enHtml, enTexte, destination, questionsDesRappels, CATEGORIE_DU_THEME, aParis } = await import(pathToFileURL(sortie));
const questions = await questionsDesRappels();

const HEURE = 3600 * 1000;
const debut = new Date('2027-01-05T17:40:00Z'); // 18 h 40 à Paris
const plus = (jours) => new Date(debut.getTime() + jours * 24 * HEURE);
const jour = (jours) => aParis(plus(jours)).jour;
const personne = (p = {}) => ({
  accepteLe: debut, prenom: 'Amina', echeance: 'urgent', demarche: 'naturalization', examenLe: null, examenRate: false, paiementLe: null,
  test: { score: 5, total: 10 }, faibles: ['institutions', 'histoire'], niveauxReussis: 0, derniereActivite: null, envois: [], ...p,
});

/** Passe toutes les heures pendant `jours` jours. `vie(jour, p)` : ce que fait la personne ce jour-là. */
function derouler(p, jours, vie = (j, x) => { x.derniereActivite = plus(j); }) {
  const recus = [];
  for (let h = 0; h < jours * 24; h++) {
    const maintenant = new Date(debut.getTime() + h * HEURE + 12 * 60000);
    if (h % 24 === 0) vie(h / 24, p);
    const modele = prochainRappel(p, maintenant);
    if (!modele) continue;
    p.envois.push({ modele, le: maintenant, clic: null });
    const { jour: le, heure } = aParis(maintenant);
    recus.push({ modele, le, heure, sujet: ecrire(modele, p, maintenant, questions).sujet });
  }
  return recus;
}

const CAS = {
  urgent: [() => personne(), 60],
  date: [() => personne({ examenLe: jour(24) }), 40],
  soon: [() => personne({ echeance: 'soon' }), 120],
  sansdate: [() => personne({ echeance: 'no_date' }), 150],
  curieux: [() => personne({ echeance: 'exploration', test: { score: 9, total: 10 }, faibles: [] }), 60],
  silence: [() => personne(), 60, () => {}],
  sanstest: [() => personne({ test: null, faibles: [], echeance: null }), 60],
};

const [cas, dossier] = process.argv.slice(2);
if (cas === 'html') {
  fs.mkdirSync(dossier, { recursive: true });
  const p = personne({ examenLe: jour(24), niveauxReussis: 2 });
  const variantes = { 'bienvenue-reussi': ['bienvenue', { test: { score: 9, total: 10 } }], 'bienvenue-sans-test': ['bienvenue', { test: null, prenom: null }], 'apres-suppose': ['apres', { examenLe: null }] };
  const modeles = ['bienvenue', 'question-1', 'essai', 'date', 'echec', 'faible', 'mini-examen', 'niveau', 'examen-blanc', 'sans-abonnement', 'paiement', 'j7', 'j3', 'veille', 'apres', 'repasser', 'dernier'];
  const quand = { j7: 17, j3: 21, veille: 23, apres: 25, 'apres-suppose': 36 };
  for (const [nom, [modele, ajout]] of [...modeles.map((m) => [m, [m, {}]]), ...Object.entries(variantes)]) {
    const m = ecrire(modele, { ...p, ...ajout }, plus(quand[nom] ?? 2), questions);
    const a = { id: '00000000-0000-4000-8000-000000000001', jeton: '00000000-0000-4000-8000-000000000002', prenom: ajout.prenom === null ? null : 'Amina' };
    fs.writeFileSync(path.join(dossier, `${nom}.html`), enHtml(m, a));
    fs.writeFileSync(path.join(dossier, `${nom}.txt`), `Objet : ${m.sujet}\nAperçu : ${m.apercu}\n\n${enTexte(m, a)}`);
  }
} else if (cas) {
  const [creer, jours, vie] = CAS[cas];
  for (const r of derouler(creer(), jours, vie)) console.log(r.le, `${r.heure} h`, r.modele.padEnd(16), r.sujet);
} else {
  const modeles = (l) => l.map((r) => r.modele);
  for (const [nom, [creer, jours, vie]] of Object.entries(CAS)) {
    const l = derouler(creer(), jours, vie);
    assert.equal(l[0].modele, 'bienvenue', nom);
    assert.equal(new Set(modeles(l)).size, l.length, `${nom} : un e-mail en double`);
    assert.equal(new Set(l.map((r) => r.le)).size, l.length, `${nom} : deux e-mails le même jour`);
    assert.ok(l.every((r) => r.heure >= 9 && r.heure <= 20), `${nom} : un e-mail la nuit`);
  }

  // Une date connue : tous les jours la dernière semaine, la veille, rien le jour même, puis « Alors ? » et plus rien.
  const daté = derouler(CAS.date[0](), CAS.date[1]);
  const avant = (n) => daté.filter((r) => r.le === jour(24 - n)).map((r) => r.modele)[0];
  assert.equal(avant(1), 'veille');
  assert.equal(avant(3), 'j3');
  assert.equal(avant(7), 'j7');
  assert.equal(avant(0), undefined);
  assert.equal(avant(-1), 'apres');
  assert.equal(modeles(daté).at(-1), 'apres');
  for (let n = 1; n <= 7; n++) assert.ok(avant(n), `rien à J-${n}`);

  // Personne ne répond : neuf e-mails, le dernier le dit, puis silence.
  const muet = derouler(CAS.silence[0](), CAS.silence[1], CAS.silence[2]);
  assert.equal(muet.length, 9);
  assert.equal(muet.at(-1).modele, 'dernier');
  assert.ok(derouler(CAS.curieux[0](), CAS.curieux[1]).length <= 5);

  // La page de paiement refermée : deux heures après, une seule fois, et plus au-delà de trois jours. Le lendemain si un e-mail est déjà parti ce jour-là.
  const payeur = personne({ envois: [{ modele: 'bienvenue', le: plus(-1), clic: null }], paiementLe: debut });
  assert.equal(prochainRappel({ ...payeur, paiementLe: plus(0) }, new Date(debut.getTime() + 1 * HEURE)) === 'paiement', false);
  assert.equal(prochainRappel(payeur, new Date(debut.getTime() + 2 * HEURE)), 'paiement');
  const dejaEcrit = personne({ envois: [{ modele: 'bienvenue', le: debut, clic: null }], paiementLe: debut });
  assert.equal(prochainRappel(dejaEcrit, new Date(debut.getTime() + 2 * HEURE)), null);
  assert.equal(prochainRappel(dejaEcrit, new Date(debut.getTime() + 16 * HEURE)), 'paiement');
  assert.notEqual(prochainRappel(payeur, plus(4)), 'paiement');

  // Raté : les révisions reprennent. Une nouvelle date après l'examen passé : le rythme repart.
  const rate = personne({ examenRate: true, envois: [{ modele: 'bienvenue', le: debut, clic: null }, { modele: 'apres', le: plus(36), clic: plus(36) }] });
  assert.equal(prochainRappel(rate, plus(39)), 'repasser');

  // Chaque bouton mène quelque part, et aucun texte n'a de tiret long.
  const tous = ['bienvenue', 'paiement', 'essai', 'date', 'echec', 'faible', 'mini-examen', 'niveau', 'examen-blanc', 'sans-abonnement', 'j7', 'j3', 'veille', 'apres', 'repasser', 'dernier', ...questions.map((_, i) => `question-${i + 1}`)];
  const j = '00000000-0000-4000-8000-000000000002';
  for (const p of [personne(), personne({ test: null, faibles: [], prenom: null, demarche: null }), personne({ examenLe: jour(9), test: { score: 7, total: 10 }, niveauxReussis: 1 })]) {
    for (const modele of tous) {
      const m = ecrire(modele, p, plus(2), questions);
      const html = enHtml(m, { id: j, jeton: j, prenom: p.prenom });
      const cibles = [...html.matchAll(/\/r\/[^/]+\/([^"?]+)/g)].map((x) => x[1]);
      assert.ok(cibles.length > 0, `${modele} : aucun bouton`);
      for (const c of cibles) assert.ok(destination(c, j, CATEGORIE_DU_THEME), `${modele} : ${c} ne mène nulle part`);
      assert.doesNotMatch(html + m.sujet + enTexte(m, { id: j, jeton: j, prenom: null }), /[–—]|undefined|NaN|\[object/, modele);
      assert.ok(m.sujet.length <= 90, `${modele} : objet trop long, ${m.sujet}`);
    }
  }
  console.log('Rappels : toutes les règles tiennent.');
}
fs.rmSync(sortie, { force: true });
