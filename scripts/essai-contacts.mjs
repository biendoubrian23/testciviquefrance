/**
 * Essaie la suite d'e-mails des contacts (`lib/contacts`) et les rappels ensemble, sans base et sans rien envoyer.
 *
 *   node scripts/essai-contacts.mjs                les règles, le planning, le défi, puis 200 personnes sur 120 jours
 *   node scripts/essai-contacts.mjs parcours       ce que reçoivent quatre personnes types, texte compris
 *   node scripts/essai-contacts.mjs html <dossier> chaque e-mail en page HTML, pour les regarder
 */
import { build } from 'esbuild';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sortie = path.join(racine, '.next', 'essai-contacts.mjs');
await build({
  stdin: {
    contents: ["export * from './lib/contacts/cerveau'", "export * from './lib/contacts/defi'", "export * from './lib/contacts/messages'", "export * as plan from './lib/contacts/planning'", "export * as dates from './lib/contacts/dates'",
      "export { RESSOURCES, comptePdf } from './lib/contacts/ressources'", "export { questionsDeLaListe } from './lib/questions/officielles'", "export { banqueDuDefi, questionsDesRappels, questionsDuNiveau, CATEGORIE_DU_THEME } from './lib/questions'",
      "export { prochainRappel, aParis } from './lib/rappels/decision'", "export { ecrire, enHtml, enTexte } from './lib/rappels/modeles'"].join(';'),
    resolveDir: racine, loader: 'ts',
  },
  bundle: true, platform: 'node', format: 'esm', outfile: sortie, alias: { '@': racine }, logLevel: 'error',
  banner: { js: "import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);" },
});
const m = await import(pathToFileURL(sortie));
const { prochainMessage, prochainRappel, aParis, rediger, questionDuJour, banqueDuDefi, enHtml, enTexte, lienDe, livrer, EQUIVALENT, VENTES, MOMENTS, plan, dates, situation, pointsFaibles } = m;
const banque = await banqueDuDefi();
const questionsRappels = await m.questionsDesRappels();

const HEURE = 3_600_000;
const DEBUT = new Date('2027-01-05T17:40:00Z'); // 18 h 40 à Paris
const plus = (j, h = 0) => new Date(DEBUT.getTime() + (j * 24 + h) * HEURE);
const jour = (j) => aParis(plus(j)).jour;
const SITE = 'https://www.testciviquefrance.fr';
const J = '00000000-0000-4000-8000-000000000002';

const contact = (p = {}) => ({
  id: 'c1', accordLe: DEBUT, arrete: false, rappels: false, compte: false, paye: false, prenom: null, demarche: 'CSP', examenLe: null, resultat: null, resultatLe: null,
  minutes: 20, faibles: [], test: null, series: 0, activite: null, dernierClic: null, defiDebut: jour(1), defi: [], envois: [livraison(DEBUT)], ...p,
});
const livraison = (le) => ({ modele: 'ressource_pdf', cle: `livraison_${+le}`, jour: aParis(le).jour, le: +le, clic: false, auto: false });
const envoi = (modele, le, cle = modele) => ({ modele, cle, jour: aParis(le).jour, le: +le, clic: false, auto: true });

/** Ce que la base fait autour du cerveau : elle range l'envoi, pose la question, et refuse deux e-mails automatiques le même jour. */
function ecrireA(p, choix, le) {
  const n = Number(/^defi_(\d)$/.exec(choix.modele)?.[1] ?? 0);
  const question = n ? questionDuJour(n, p, banque) : null;
  if (question) assert.ok(!p.defi.some((d) => d.question === question.question && d.jour !== n), 'une question du défi en double');
  if (question && !p.defi.some((d) => d.jour === n)) p.defi.push({ jour: n, ...question, choix: null, juste: null });
  const message = rediger(choix, p, le, banque, question);
  p.envois.push(envoi(choix.modele, le, choix.cle));
  return message;
}
const cliquer = (p, le) => { p.dernierClic = le; const e = p.envois.at(-1); if (e) e.clic = true; };
const repondre = (p, n, juste, le) => { const d = p.defi.find((x) => x.jour === n); if (d && d.choix === null) { d.choix = juste ? banque.get(d.question).bonne : (banque.get(d.question).bonne + 1) % 4; d.juste = juste; } cliquer(p, le); };

/** Une personne vue par `lib/rappels`, avec ce qu'elle a déjà reçu de la suite : ce que fait `rappels_a_suivre`. */
const enRappel = (p, r) => ({
  accepteLe: r.accepteLe, prenom: p.prenom, echeance: r.echeance, demarche: 'residence_permit', examenLe: p.examenLe, examenRate: p.resultat === 'rate', paiementLe: r.paiementLe ?? null,
  test: p.test, faibles: p.faibles, niveauxReussis: 0, derniereActivite: p.activite,
  envois: [...r.envois, ...p.envois.filter((e) => !e.modele.startsWith('rappel_')).map((e) => ({ modele: EQUIVALENT[e.modele] ?? `contact_${e.modele}`, le: new Date(e.le), clic: e.clic ? new Date(e.le) : null }))].sort((a, b) => a.le - b.le),
});
const DU_RAPPEL = Object.fromEntries(Object.entries(EQUIVALENT).map(([c, r]) => [r, c]));

/** Un passage par heure, comme le cron : les rappels d'abord, la suite ensuite. `vie(p, r, jour, maintenant)` : ce que la personne fait chaque matin. */
function derouler(p, jours, vie = () => {}, r = null) {
  const recus = [];
  for (let h = 0; h < jours * 24; h++) {
    const maintenant = new Date(DEBUT.getTime() + h * HEURE + 5 * 60_000);
    if (h % 24 === 13) r = vie(p, r, Math.floor(h / 24) + 1, maintenant) ?? r;
    const actif = r && !p.arrete && !p.paye && p.resultat !== 'reussi';
    p.rappels = Boolean(actif);
    if (actif) {
      const modele = prochainRappel(enRappel(p, r), maintenant);
      if (modele) {
        r.envois.push({ modele, le: maintenant, clic: null });
        const c = DU_RAPPEL[modele];
        p.envois.push(envoi(`rappel_${modele}`, maintenant, !c ? `rappel_${modele}` : ['semaine', 'veille', 'lendemain'].includes(c) ? `${c}_${p.examenLe}` : c));
        recus.push({ le: maintenant, moteur: 'rappels', modele, cle: `rappel_${modele}`, equivalent: c ?? modele, message: m.ecrire(modele, enRappel(p, r), maintenant, questionsRappels) });
      }
    }
    const choix = prochainMessage(p, maintenant);
    if (choix) recus.push({ le: maintenant, moteur: 'suite', modele: choix.modele, cle: choix.cle, equivalent: choix.modele, etat: { paye: p.paye, arrete: p.arrete }, message: ecrireA(p, choix, maintenant) });
  }
  return recus;
}
const modeles = (l) => l.map((x) => x.modele);
const leJour = (l, j) => l.filter((x) => aParis(x.le).jour === jour(j)).map((x) => x.modele);

function controlerTexte(message, vers, nom) {
  const a = { id: J, jeton: J, prenom: 'Amina', autre: { vers, raison: 'Raison.', arret: `${SITE}/mes-emails/${J}`, arreter: 'Arrêter ces e-mails', changer: `${SITE}/mes-emails/${J}?etat=date` } };
  const html = enHtml(message, a);
  const tout = html + message.sujet + message.apercu + enTexte(message, a);
  assert.doesNotMatch(tout, /[–—]|undefined|NaN|\[object|null\b/, nom);
  assert.doesNotMatch(tout, /satisfait ou|illimité|dernière chance|réussite garantie|cadeau|offert/i, nom);
  assert.ok(message.sujet.length <= 90, `${nom} : objet trop long, ${message.sujet}`);
  assert.ok([...html.matchAll(/href="([^"]+)"/g)].length >= 3, `${nom} : aucun bouton`);
}
const vers = lienDe(SITE, { jeton: J, envoi: J, modele: 'vente_prix', livraison: J, defi: 3 });

function regles() {
  // Le rythme du défi : demain, puis chaque jour, puis le bilan.
  const assidu = (p, r, j, le) => { const d = p.defi.at(-1); if (d) repondre(p, d.jour, j % 3 !== 0, le); else cliquer(p, le); };
  const l = derouler(contact(), 120, assidu);
  assert.deepEqual(leJour(l, 0), [], 'rien le jour de la ressource');
  for (let n = 1; n <= 7; n++) assert.deepEqual(leJour(l, n), [`defi_${n}`]);
  assert.deepEqual(leJour(l, 8), ['bilan']);
  const ventes = l.filter((x) => VENTES.includes(x.modele));
  assert.deepEqual(modeles(ventes), [...VENTES], 'six ventes au plus, un angle chacune, dans l’ordre');
  for (let i = 1; i < ventes.length; i++) assert.ok(ventes[i].le - ventes[i - 1].le >= 3 * 24 * HEURE - 2 * HEURE);
  const conseils = l.filter((x) => x.modele === 'conseil');
  assert.ok(conseils.length >= 5, 'des conseils ensuite');
  for (let i = 1; i < conseils.length; i++) assert.ok(conseils[i].le - conseils[i - 1].le >= 13.9 * 24 * HEURE, 'un conseil toutes les deux semaines');
  assert.equal(new Set(conseils.map((x) => JSON.stringify(x.message.blocs))).size, conseils.length, 'deux conseils identiques');

  // Seulement la ressource : plus rien. Un arrêt, des rappels en cours, un examen réussi : plus rien non plus.
  for (const p of [{ accordLe: null }, { arrete: true }, { rappels: true }, { resultat: 'reussi' }]) {
    for (let h = 0; h < 40 * 24; h++) assert.equal(prochainMessage(contact(p), plus(0, h)), null);
  }
  // Trois envois sans un clic. Adresse jamais confirmée : silence complet.
  assert.deepEqual(modeles(derouler(contact(), 90)), ['defi_1', 'defi_2']);
  // Confirmée puis muette : trois messages, deux semaines de silence, une question, puis silence.
  const muette = derouler(contact(), 120, (p, r, j, le) => { if (j === 1) cliquer(p, le); });
  assert.deepEqual(modeles(muette).slice(-1), ['continuer']);
  assert.equal(modeles(muette).filter((x) => x === 'continuer').length, 1);
  assert.equal(muette.length, 4, modeles(muette).join());
  // Après la pause, un clic fait repartir la suite.
  const revient = derouler(contact(), 120, (p, r, j, le) => { if (j === 1 || j >= 25) cliquer(p, le); });
  assert.ok(revient.length > 10);

  // Une date : les moments, rien le jour même, et rien après « Alors ? » tant qu'elle ne répond pas.
  const date = derouler(contact({ examenLe: jour(45) }), 80, assidu);
  assert.deepEqual(leJour(date, 45 - 30), ['mois']);
  assert.deepEqual(leJour(date, 45 - 14), ['quinzaine']);
  assert.deepEqual(leJour(date, 45 - 7), ['semaine']);
  assert.deepEqual(leJour(date, 44), ['veille']);
  assert.deepEqual(leJour(date, 45), []);
  assert.deepEqual(leJour(date, 46), ['lendemain']);
  assert.equal(date.at(-1).modele, 'lendemain');
  assert.ok(!modeles(date).includes('date'), 'on ne demande pas une date déjà donnée');
  // Pas de vente les deux derniers jours.
  assert.ok(date.filter((x) => VENTES.includes(x.modele)).every((x) => dates.ecart(aParis(x.le).jour, jour(45)) > 2));
  // Le défi laisse passer la dernière semaine et la veille.
  const presse = derouler(contact({ examenLe: jour(7) }), 20, assidu);
  assert.deepEqual(leJour(presse, 1), ['semaine']);
  assert.deepEqual(leJour(presse, 6), ['veille']);
  // Raté : avant de repasser, puis on redemande une date.
  const rate = derouler(contact({ examenLe: jour(20) }), 60, (p, r, j, le) => { assidu(p, r, j, le); if (j === 22) Object.assign(p, { resultat: 'rate', resultatLe: le, examenLe: null }); });
  assert.ok(modeles(rate).includes('repasser') && modeles(rate).includes('date'));

  // Un achat arrête la vente, pas le reste.
  const cliente = derouler(contact(), 120, (p, r, j, le) => { assidu(p, r, j, le); if (j === 12) { p.compte = true; p.paye = true; } });
  assert.ok(cliente.filter((x) => x.le > plus(12)).every((x) => !VENTES.includes(x.modele)));
  assert.ok(modeles(cliente).includes('conseil'));

  // Le passage aux rappels : une seule voix, et jamais deux fois le même message.
  const passe = derouler(contact(), 90, (p, r, j, le) => { assidu(p, r, j, le); if (j === 14) { p.compte = true; return { accepteLe: le, echeance: 'soon', envois: [] }; } });
  assert.ok(passe.filter((x) => x.le > plus(14)).every((x) => x.moteur === 'rappels'));
  assert.equal(new Set(passe.map((x) => x.equivalent)).size, passe.length, 'le même message des deux moteurs');
}

function planning() {
  for (const d of Object.keys(plan.COMPTES)) {
    for (const [t, n] of Object.entries(plan.COMPTES[d])) assert.equal(m.questionsDeLaListe(d).filter((q) => q.theme === t && q.r).length, n, `COMPTES ${d} ${t} : recopier le bon nombre dans lib/contacts/planning.ts`);
    assert.equal(Object.values(plan.COMPTES[d]).reduce((a, b) => a + b), m.comptePdf(d));
    for (const minutes of plan.MINUTES) {
      for (const n of [null, 1, 2, 3, 5, 7, 8, 14, 21, 30, 45, 90, 119, 122, 200, 700]) {
        const p = plan.planning({ debut: '2027-01-05', demarche: d, examen: n && dates.ajouter('2027-01-05', n), minutes });
        const nom = `${d} ${minutes} min, ${n} jours`;
        const vues = p.jours.filter((j) => j.type === 'apprendre').flatMap((j) => j.blocs.flatMap((b) => Array.from({ length: b.a - b.de + 1 }, (_, i) => b.de + i)));
        assert.equal(new Set(vues).size, vues.length, `${nom} : une question apprise deux fois`);
        assert.equal(vues.length, p.prevues, nom);
        assert.ok(vues.every((x) => x >= 1 && x <= p.total), nom);
        if (p.verdict !== 'court') assert.equal(vues.length, p.total, nom);
        assert.ok(p.jours.every((j) => j.minutes <= Math.max(minutes, j.type === 'examen' ? 45 : 15)), `${nom} : trop long`);
        assert.ok(p.jours.every((j, i) => i === 0 || dates.ecart(p.jours[i - 1].jour, j.jour) >= 1), `${nom} : les jours se suivent`);
        if (n && !p.ensuite) assert.deepEqual(p.jours.slice(-2).map((j) => j.type), ['veille', 'examen'], nom);
        assert.doesNotMatch(JSON.stringify([plan.direVerdict(p), p.jours.map(plan.direJour)]), /undefined|NaN|null|[–—]/, nom);
        const ics = plan.agenda(p, SITE);
        assert.equal(ics.split('BEGIN:VEVENT').length - 1, p.jours.length);
        assert.ok(ics.split('\r\n').every((x) => Buffer.byteLength(x) <= 75), 'ligne d’agenda trop longue');
      }
    }
  }
}

function defi() {
  for (let i = 0; i < 300; i++) {
    const p = contact({ id: `p${i}`, faibles: i % 2 ? ['histoire', 'institutions'] : [] });
    for (let n = 1; n <= 7; n++) {
      const q = questionDuJour(n, p, banque);
      assert.ok(!p.defi.some((d) => d.question === q.question));
      const avant = p.defi.find((d) => d.jour === n - 2);
      if (avant?.juste === false) assert.deepEqual([q.theme, q.niveau], [avant.theme, avant.niveau], 'une erreur ramène le même sujet deux jours plus tard');
      p.defi.push({ jour: n, ...q, choix: 0, juste: (i * 7 + n * 3) % 5 > 1 });
    }
    if (!(i % 2)) assert.ok(new Set(p.defi.map((d) => d.theme)).size >= 3);
  }
  assert.equal(questionDuJour(1, contact(), banque).question, m.QUESTION_PUBLIQUE);
}

/** 200 personnes, 120 jours, au hasard reproductible : clics, réponses, dates, comptes, rappels, achats, arrêts, résultats. */
function simulation() {
  let graine = 7;
  const hasard = () => { graine = (graine * 1664525 + 1013904223) >>> 0; return graine / 2 ** 32; };
  const compte = { personnes: 200, envois: 0, rappels: 0, comptes: 0, achats: 0, arrets: 0, rates: 0, reussis: 0 };
  for (let i = 0; i < compte.personnes; i++) {
    const vif = hasard();
    const examen = hasard() < 0.6 ? 3 + Math.floor(hasard() * 110) : null;
    const debut = { id: `s${i}`, accordLe: hasard() < 0.9 ? DEBUT : null, examenLe: examen && jour(examen), faibles: hasard() < 0.4 ? ['droits', 'histoire'] : [], demarche: ['CSP', 'CR', 'NAT', null][i % 4] };
    const [quandCompte, quandAchat, quandArret] = [0.5, 0.45, 0.15].map((part) => (hasard() < part ? 1 + Math.floor(hasard() * 100) : 999));
    const veutRappels = hasard() < 0.7;
    let arret = null, achat = null, reussi = null;
    const p = contact(debut);
    const recus = derouler(p, 120, (x, r, j, le) => {
      if (hasard() < vif * 0.7) { cliquer(x, le); const d = x.defi.find((y) => y.choix === null); if (d) repondre(x, d.jour, hasard() < 0.6, le); }
      if (hasard() < 0.03 && !x.examenLe && x.resultat !== 'reussi') { x.examenLe = jour(Math.min(119, j + 2 + Math.floor(hasard() * 60))); x.resultat = null; }
      if (x.examenLe && j === dates.ecart(jour(0), x.examenLe) + 2 && hasard() < 0.6) {
        if (hasard() < 0.7) { x.resultat = 'reussi'; reussi = le; compte.reussis++; } else { Object.assign(x, { resultat: 'rate', resultatLe: le, examenLe: null }); compte.rates++; }
      }
      if (j === quandArret) { x.arrete = true; arret = le; compte.arrets++; }
      if (j === Math.max(quandCompte, 1) && !x.compte) { x.compte = true; x.activite = le; compte.comptes++; if (veutRappels && !x.arrete) return { accepteLe: le, echeance: ['urgent', 'soon', 'relaxed', null][j % 4], envois: [], paiementLe: hasard() < 0.3 ? le : null }; }
      if (j === quandAchat && x.compte) { x.paye = true; achat = le; compte.achats++; }
    });
    const nom = `personne ${i} : ${modeles(recus).join(' ')}`;
    const jours = recus.map((x) => aParis(x.le).jour);
    assert.equal(new Set(jours).size, jours.length, `deux e-mails le même jour, ${nom}`);
    assert.ok(!jours.includes(jour(0)), `un message automatique le jour de la ressource, ${nom}`);
    assert.equal(new Set(recus.map((x) => x.cle)).size, recus.length, `deux fois le même, ${nom}`);
    const uniques = recus.filter((x) => !['conseil', 'continuer', 'repasser', ...MOMENTS].includes(x.equivalent)).map((x) => x.equivalent);
    assert.equal(new Set(uniques).size, uniques.length, `le même message par les deux moteurs, ${nom}`);
    assert.ok(recus.every((x) => { const { heure } = aParis(x.le); return heure >= 9 && heure <= 20; }), `la nuit, ${nom}`);
    if (!debut.accordLe) assert.ok(recus.every((x) => x.moteur === 'rappels'), `sans accord, ${nom}`);
    if (arret) assert.ok(recus.every((x) => x.le <= arret), `après l'arrêt, ${nom}`);
    if (reussi) assert.ok(recus.every((x) => x.le <= reussi), `après la réussite, ${nom}`);
    if (achat) assert.ok(recus.every((x) => x.le <= achat || (x.moteur === 'suite' && !VENTES.includes(x.modele))), `une vente après l'achat, ${nom}`);
    assert.ok(recus.filter((x) => VENTES.includes(x.modele)).length <= 6);
    for (const x of recus) controlerTexte(x.message, x.moteur === 'suite' ? vers : (c) => `${SITE}/r/${J}/${c}`, x.modele);
    compte.envois += recus.length;
    compte.rappels += recus.filter((x) => x.moteur === 'rappels').length;
  }
  assert.ok(compte.achats > 10 && compte.arrets > 10 && compte.rappels > 100, JSON.stringify(compte));
  return compte;
}

function textes() {
  const p = contact({ examenLe: jour(30), faibles: ['histoire'], compte: false });
  for (const etat of [p, { ...p, compte: true }, { ...p, compte: true, paye: true }, contact({ demarche: null })]) {
    for (const modele of [...VENTES, ...MOMENTS, 'bilan', 'date', 'repasser', 'continuer']) controlerTexte(rediger({ modele, cle: modele, rang: 0 }, etat, plus(1), banque, null), vers, modele);
    for (let i = 1; i <= 12; i++) controlerTexte(rediger({ modele: 'conseil', cle: `conseil_${i}`, rang: 0 }, etat, plus(1), banque, null), vers, `conseil ${i}`);
  }
  for (const ressource of Object.keys(m.RESSOURCES)) for (const demarche of ['CSP', 'CR', 'NAT']) for (const accord of [true, false]) for (const confirmer of [true, false]) for (const suite of ['demain', 'rappels', null]) {
    controlerTexte(livrer({ ressource, donnees: { debut: jour(0), demarche, examen: jour(30), minutes: 20 }, accord, confirmer, suite }), vers, ressource);
  }
}

/* ---------- Quatre personnes types ---------- */
const QUATRE = {
  'Amina, sans date, répond au défi, n’ouvre pas de compte': () => [contact({ demarche: 'CSP' }), 75, (p, r, j, le) => { const d = p.defi.at(-1); if (d && d.choix === null) repondre(p, d.jour, ![2, 5].includes(d.jour), le); else if (j % 5 === 0) cliquer(p, le); }],
  'Karim, naturalisation, examen dans 40 jours, ouvre un compte au jour 9, achète au jour 20': () => [contact({ demarche: 'NAT', examenLe: jour(40), faibles: ['histoire'] }), 45, (p, r, j, le) => { const d = p.defi.at(-1); if (d && d.choix === null) repondre(p, d.jour, d.jour > 2, le); else if (j % 3 === 0) cliquer(p, le); if (j === 9) p.compte = true; if (j === 20) p.paye = true; }],
  'Lena, clique une fois puis ne donne plus signe': () => [contact({ demarche: 'CR' }), 60, (p, r, j, le) => { if (j === 1) cliquer(p, le); }],
  'Yusuf, ouvre un compte au jour 3 et accepte les rappels, arrête au jour 30': () => [contact({ demarche: 'CSP' }), 60, (p, r, j, le) => { if (j < 12) { const d = p.defi.at(-1); if (d) repondre(p, d.jour, true, le); else cliquer(p, le); } if (j === 30) p.arrete = true; if (j === 3) { p.compte = true; p.activite = le; p.test = { score: 5, total: 10 }; return { accepteLe: le, echeance: 'soon', envois: [] }; } }],
};

const [mode, dossier] = process.argv.slice(2);
if (mode === 'parcours') {
  for (const [nom, creer] of Object.entries(QUATRE)) {
    console.log(`\n================ ${nom}`);
    for (const x of derouler(...creer())) {
      const t = enTexte(x.message, { id: J, jeton: J, prenom: null, autre: { vers: x.moteur === 'suite' ? (c) => vers(c).replace(SITE, '').replace(/\?.*/, '').replaceAll(J, '…') : (c) => `/r/…/${c}`, raison: '', arret: '', arreter: '', changer: null } });
      console.log(`\n--- J+${dates.ecart(jour(0), aParis(x.le).jour)}, ${aParis(x.le).heure} h, ${x.moteur}, ${x.modele}\nObjet : ${x.message.sujet}\nAperçu : ${x.message.apercu}\n${t.split('\n\n').slice(1, -1).join('\n')}`);
    }
  }
} else if (mode === 'html') {
  fs.mkdirSync(dossier, { recursive: true });
  const p = contact({ examenLe: jour(30), faibles: ['histoire'] });
  for (let n = 1; n <= 4; n++) { p.defi.push({ jour: n, ...questionDuJour(n, p, banque), choix: 0, juste: n !== 2 }); }
  const autre = { vers, raison: 'Vous recevez cet e-mail parce que vous avez demandé le défi 7 jours et nos conseils.', arret: '#', arreter: 'Arrêter ces e-mails', changer: '#' };
  const garder = (nom, message) => fs.writeFileSync(path.join(dossier, `${nom}.html`), enHtml(message, { id: J, jeton: J, prenom: null, autre }));
  for (const modele of [...VENTES, ...MOMENTS, 'bilan', 'date', 'repasser', 'continuer']) garder(modele, rediger({ modele, cle: modele, rang: 0 }, p, plus(1), banque, null));
  garder('conseil', rediger({ modele: 'conseil', cle: 'conseil_1', rang: 0 }, p, plus(1), banque, null));
  garder('defi_5', rediger({ modele: 'defi_5', cle: 'defi_5', rang: 0 }, p, plus(5), banque, questionDuJour(5, p, banque)));
  for (const ressource of Object.keys(m.RESSOURCES)) garder(`ressource_${ressource}`, livrer({ ressource, donnees: { debut: jour(0), demarche: 'CR', examen: jour(30), minutes: 20 }, accord: true, confirmer: false, suite: 'demain' }));
} else {
  regles();
  planning();
  defi();
  textes();
  const s = simulation();
  console.log(`Contacts : toutes les règles tiennent. ${s.personnes} personnes, 120 jours, ${s.envois} e-mails dont ${s.rappels} rappels ; ${s.comptes} comptes, ${s.achats} achats, ${s.arrets} arrêts, ${s.reussis} réussites, ${s.rates} échecs.`);
}
fs.rmSync(sortie, { force: true });
