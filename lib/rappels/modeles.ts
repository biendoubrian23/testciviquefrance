import { conditions, ESSAI, ESSAI_BOUTON, EXAMEN, FORMULES, PRIX_PASSAGE } from '@/lib/offres';
import { NOM_THEME, type QuestionPrete, type ThemeExamen } from '@/lib/questions';
import { estReussi } from '@/lib/progression';
import { insecable } from '@/lib/utils/typo';
import { joursAvantExamen, type Modele, type Personne } from './decision';

/**
 * Les textes des rappels. Une idée par e-mail, un seul bouton, et seulement des faits vrais : son
 * score, sa date, le prix d'un passage, le taux de réussite du ministère. Jamais de prix barré, de
 * « dernière chance » ni de date que la personne n'a pas donnée elle-même.
 */
export type Bloc =
  | { type: 'texte'; texte: string }
  | { type: 'score'; score: number; total: number }
  | { type: 'liste'; lignes: string[]; numeros?: true }
  | { type: 'reponses'; numero: number; theme: string; question: string; options: string[] }
  | { type: 'choix'; choix: { texte: string; cible: string }[] }
  | { type: 'bouton'; texte: string; cible: string; dessous?: string }
  | { type: 'lien'; texte: string; cible: string }
  /** Les sept carrés du défi (suite des ressources gratuites, `lib/contacts`). */
  | { type: 'cases'; cases: ('juste' | 'faux' | 'ici' | 'vide' | 'avenir')[] }
  | { type: 'questions'; questions: { q: string; r: string }[] }
  | { type: 'jours'; jours: { jour: string; titre: string; texte: string }[] };

export type Message = { sujet: string; apercu: string; titre: string; blocs: Bloc[] };

const SEUIL_10 = EXAMEN.ratio * 10;
const SEUIL = `${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}`;
const DOSSIER: Record<string, string | undefined> = {
  naturalization: 'votre dossier de naturalisation',
  residence_permit: 'votre dossier de carte de séjour',
  resident_card: 'votre dossier de carte de résident',
};

const essai = (texte: string = ESSAI_BOUTON): Bloc => ({ type: 'bouton', texte, cible: 'essai', dessous: conditions('premium') });
const texte = (t: string): Bloc => ({ type: 'texte', texte: t });

const jourEcrit = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Paris' });
const jours = (n: number) => (n > 1 ? `${n} jours` : '1 jour');

export function ecrire(modele: Modele, p: Personne, maintenant: Date, questions: QuestionPrete[]): Message {
  if (modele.startsWith('question-')) return question(Number(modele.slice(9)), questions, p, maintenant);
  return MESSAGES[modele as keyof typeof MESSAGES](p, maintenant);
}

function question(numero: number, questions: QuestionPrete[], p: Personne, maintenant: Date): Message {
  const q = questions[numero - 1];
  const reste = joursAvantExamen(p, maintenant);
  return {
    sujet: q.question,
    apercu: 'Touchez votre réponse, la correction s’affiche tout de suite.',
    titre: 'La question du jour',
    blocs: [
      { type: 'reponses', numero, theme: q.theme ? NOM_THEME[q.theme] : '', question: q.question, options: q.options },
      texte('Touchez votre réponse : la correction s’affiche tout de suite, sans vous connecter.'),
      ...(reste !== null && reste > 0 ? [texte(`Votre examen est dans ${jours(reste)}. Il faudra ${SEUIL}.`)] : []),
      { type: 'lien', texte: `Voir tout le programme, ${ESSAI}`, cible: 'essai' },
    ],
  };
}

const faible = (p: Personne): ThemeExamen => p.faibles[0] ?? 'principes';

const MESSAGES: Record<Exclude<Modele, `question-${number}`>, (p: Personne, maintenant: Date) => Message> = {
  bienvenue: (p) => {
    const { test } = p;
    const suite = texte('Ensuite, nous vous enverrons une question d’examen de temps en temps, et plus souvent quand la date approche.');
    if (!test) {
      return {
        sujet: `Auriez-vous ${SEUIL_10} sur 10 à l’examen civique ?`,
        apercu: 'Dix questions, deux minutes, et vous le savez.',
        titre: `Auriez-vous ${SEUIL_10} sur 10 ?`,
        blocs: [
          texte(`Le jour de l’examen, il faut ${SEUIL}, soit ${SEUIL_10} sur 10. Le plus simple est de vérifier où vous en êtes.`),
          { type: 'bouton', texte: 'Faire le test de 10 questions', cible: 'test', dessous: 'Gratuit, environ deux minutes.' },
          suite,
        ],
      };
    }
    if (estReussi(test.score, test.total)) {
      return {
        sujet: `${test.score} sur ${test.total} : gardez ce niveau jusqu’à l’examen`,
        apercu: `Le jour J, il y a ${EXAMEN.questions} questions, pas ${test.total}.`,
        titre: 'Vous avez le niveau demandé',
        blocs: [
          { type: 'score', ...test },
          texte(`Le jour de l’examen, il y a ${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes. Il faut tenir ce score jusqu’au bout.`),
          { type: 'bouton', texte: 'Passer le mini examen', cible: 'mini', dessous: 'Gratuit, 10 autres questions.' },
          suite,
        ],
      };
    }
    const manque = Math.ceil(test.total * EXAMEN.ratio) - test.score;
    return {
      sujet: manque > 1 ? `Il vous manque ${manque} bonnes réponses` : 'Il vous manque une bonne réponse',
      apercu: `Vous avez eu ${test.score} sur ${test.total}. Voici par où commencer.`,
      titre: manque > 1 ? `Il vous manque ${manque} bonnes réponses` : 'Il vous manque une bonne réponse',
      blocs: [
        { type: 'score', ...test },
        texte(`Le jour de l’examen, il faut ${SEUIL}. Ces questions s’apprennent : commencez par le thème qui vous a fait perdre des points.`),
        { type: 'bouton', texte: `Réviser : ${NOM_THEME[faible(p)]}`, cible: `theme-${faible(p)}`, dessous: 'Gratuit, 10 questions expliquées.' },
        suite,
      ],
    };
  },

  paiement: () => ({
    sujet: 'Votre essai gratuit vous attend',
    apercu: 'Vous avez refermé la page de paiement. Rien n’a été prélevé.',
    titre: 'Vous étiez à une étape de commencer',
    blocs: [
      texte('Vous avez ouvert la page de paiement, puis vous l’avez refermée. Rien n’a été prélevé.'),
      texte('Si c’est la carte bancaire qui vous a arrêté : le premier jour coûte 0 €. Vous pouvez arrêter avant la fin de ce jour, depuis votre compte, et vous ne payez rien.'),
      essai('Reprendre mon essai gratuit'),
      texte('Un problème, une question ? Répondez à cet e-mail.'),
    ],
  }),

  essai: () => ({
    sujet: 'Tout le programme aujourd’hui, pour 0 €',
    apercu: 'Les 6 thèmes, les examens blancs et les fiches, pendant un jour.',
    titre: `Ouvrez tout le programme : ${ESSAI}`,
    blocs: [
      texte('Aujourd’hui, vous avez le niveau 1 de chaque thème. L’essai ouvre tout le reste :'),
      {
        type: 'liste',
        lignes: [
          'Les 10 niveaux de chaque thème, 600 questions expliquées',
          `Des examens blancs comme le vrai : ${EXAMEN.questions} questions, ${EXAMEN.minutes} minutes`,
          'Toutes les fiches de révision',
        ],
      },
      essai(),
      texte('Si vous arrêtez avant la fin du jour gratuit, vous ne payez rien.'),
    ],
  }),

  date: () => ({
    sujet: 'Quel jour passez-vous l’examen ?',
    apercu: 'Donnez-nous la date : les bons rappels arriveront au bon moment.',
    titre: 'Quel jour passez-vous l’examen ?',
    blocs: [
      texte('Donnez-nous la date, et vos révisions suivront : plus d’exercices la dernière semaine, et la liste de ce qu’il faut apporter la veille.'),
      { type: 'bouton', texte: 'Indiquer ma date d’examen', cible: 'date', dessous: 'Dix secondes, sans vous connecter.' },
      texte('Pas encore de date ? Ne changez rien.'),
    ],
  }),

  echec: (p) => ({
    sujet: `Un échec, c’est ${PRIX_PASSAGE} à repayer`,
    apercu: 'Près d’un candidat sur cinq échoue.',
    titre: 'Près d’un candidat sur cinq échoue',
    blocs: [
      texte(`81 % de réussite au 26 mai 2026, selon le ministère de l’Intérieur. Les autres doivent reprendre une date et repayer un passage : ${PRIX_PASSAGE} selon le centre.`),
      ...(p.demarche && DOSSIER[p.demarche] ? [texte(`Pendant ce temps, ${DOSSIER[p.demarche]} attend.`)] : []),
      texte(`Avant de payer un passage, vérifiez que vous avez le niveau : un examen blanc complet, ${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes.`),
      essai('Passer un examen blanc'),
    ],
  }),

  faible: (p) => ({
    sujet: `Votre point faible : ${NOM_THEME[faible(p)]}`,
    apercu: 'Dix questions pour rattraper les points perdus.',
    titre: `Votre point faible : ${NOM_THEME[faible(p)]}`,
    blocs: [
      texte(`C’est un des thèmes qui vous a fait perdre des points au test. Les cinq thèmes comptent dans le score : un thème oublié, et les ${EXAMEN.seuil} bonnes réponses deviennent difficiles.`),
      { type: 'bouton', texte: 'Travailler ce thème', cible: `theme-${faible(p)}`, dessous: 'Le niveau 1 est gratuit.' },
      { type: 'lien', texte: `Ouvrir les 10 niveaux, ${ESSAI}`, cible: 'essai' },
    ],
  }),

  'mini-examen': () => ({
    sujet: '10 questions pour savoir si vous êtes prêt',
    apercu: `Il faut ${SEUIL_10} bonnes réponses. C’est gratuit.`,
    titre: 'Êtes-vous prêt ?',
    blocs: [
      texte(`Le mini examen mélange les cinq thèmes, comme le vrai. Avec ${SEUIL_10} bonnes réponses sur 10, vous êtes au niveau demandé.`),
      { type: 'bouton', texte: 'Passer le mini examen', cible: 'mini', dessous: 'Gratuit, 10 questions corrigées.' },
    ],
  }),

  niveau: (p) => ({
    sujet: 'Niveau 1 réussi. Et le niveau 2 ?',
    apercu: 'Les questions deviennent plus proches de l’examen.',
    titre: 'Le niveau 1 est derrière vous',
    blocs: [
      texte(`Vous avez réussi le niveau 1 ${p.niveauxReussis > 1 ? `de ${p.niveauxReussis} thèmes` : 'd’un thème'}. Il en reste 9 dans chacun, et les questions deviennent plus difficiles.`),
      essai('Continuer au niveau 2'),
    ],
  }),

  'examen-blanc': () => ({
    sujet: `${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes : avez-vous essayé ?`,
    apercu: 'À peine plus d’une minute par question.',
    titre: 'À peine plus d’une minute par question',
    blocs: [
      texte(`Le jour J, vous aurez ${EXAMEN.minutes} minutes pour ${EXAMEN.questions} questions, tous les thèmes mélangés. Mieux vaut l’avoir fait une fois avant, au calme, chez vous.`),
      texte('Nos examens blancs ont le même format. Chaque erreur est expliquée à la fin.'),
      essai('Passer un examen blanc'),
    ],
  }),

  'sans-abonnement': () => ({
    sujet: `Deux examens blancs pour ${FORMULES.examen.prix}, sans abonnement`,
    apercu: 'Vous payez une seule fois.',
    titre: 'Vous préférez sans abonnement ?',
    blocs: [
      texte('Le Pack Examen se paie une seule fois. Vous passez deux examens blancs complets, quand vous voulez, avec la correction de chaque question.'),
      { type: 'bouton', texte: 'Prendre le Pack Examen', cible: 'essai', dessous: conditions('examen') },
    ],
  }),

  j7: (p, maintenant) => {
    const reste = joursAvantExamen(p, maintenant) ?? 7;
    return {
      sujet: `Votre examen est dans ${jours(reste)}`,
      apercu: 'Voici comment utiliser cette dernière semaine.',
      titre: `Plus que ${jours(reste)}`,
      blocs: [
        texte(`Votre examen est ${jourDit(p)}. Une dernière semaine bien utilisée peut suffire à gagner les points qui manquent :`),
        {
          type: 'liste',
          lignes: ['Aujourd’hui, un examen blanc complet pour voir où vous en êtes', 'Ensuite, un thème raté par jour', 'La veille, une dernière lecture des fiches'],
          numeros: true,
        },
        essai('Commencer par un examen blanc'),
      ],
    };
  },

  j3: (p, maintenant) => {
    const reste = joursAvantExamen(p, maintenant) ?? 3;
    return {
      sujet: `Dans ${jours(reste)}, auriez-vous ${EXAMEN.seuil} sur ${EXAMEN.questions} ?`,
      apercu: 'Il est encore temps de le vérifier.',
      titre: `Dans ${jours(reste)}, auriez-vous ${EXAMEN.seuil} sur ${EXAMEN.questions} ?`,
      blocs: [
        texte(`Il est encore temps de le vérifier, et de corriger ce qui bloque. Avec ${EXAMEN.seuil - 1} bonnes réponses, l’examen est raté.`),
        essai('Passer un examen blanc'),
        { type: 'lien', texte: 'Ou faire le mini examen gratuit', cible: 'mini' },
      ],
    };
  },

  veille: () => ({
    sujet: 'C’est demain : ce qu’il faut préparer ce soir',
    apercu: 'Convocation, pièce d’identité, trajet.',
    titre: 'Votre examen est demain',
    blocs: [
      texte('Avant de dormir, préparez :'),
      {
        type: 'liste',
        lignes: ['Votre convocation', 'Votre titre de séjour ou votre pièce d’identité, en cours de validité', 'L’adresse du centre et votre trajet : arrivez en avance, le centre contrôle votre identité et prend votre photo'],
      },
      { type: 'bouton', texte: 'Refaire 10 questions ce soir', cible: 'mini', dessous: 'Gratuit, pour arriver en confiance.' },
      texte('Bon courage pour demain.'),
    ],
  }),

  apres: (p) => ({
    sujet: 'Alors, cet examen ?',
    apercu: 'Dites-le-nous en un appui.',
    titre: 'Alors, cet examen ?',
    blocs: [
      texte(p.examenLe ? `Vous l’avez passé ${jourDit(p)}. Comment ça s’est terminé ?` : 'Quand vous vous êtes inscrit, l’examen approchait. Où en êtes-vous ?'),
      {
        type: 'choix',
        choix: [
          { texte: 'Je l’ai réussi', cible: 'reussi' },
          { texte: 'Je ne l’ai pas eu', cible: 'rate' },
          { texte: 'Je ne l’ai pas encore passé', cible: 'pas-encore' },
        ],
      },
    ],
  }),

  repasser: () => ({
    sujet: 'Avant de repayer un passage',
    apercu: 'Vérifiez votre niveau d’abord.',
    titre: 'Avant de repayer un passage',
    blocs: [
      texte(`Un nouveau passage coûte ${PRIX_PASSAGE}. Avant de reprendre une date, refaites des examens blancs jusqu’à avoir ${EXAMEN.seuil} sur ${EXAMEN.questions} : vous verrez quels thèmes vous ont manqué.`),
      essai('Passer un examen blanc'),
    ],
  }),

  dernier: () => ({
    sujet: 'On arrête les e-mails ?',
    apercu: 'C’est le dernier, sauf si vous voulez continuer.',
    titre: 'On arrête là ?',
    blocs: [
      texte('Vous n’avez pas touché nos dernières questions, alors nous n’insistons pas : c’est le dernier e-mail.'),
      texte('Vous préparez toujours l’examen ? Touchez le bouton, et les questions reprennent.'),
      { type: 'bouton', texte: 'Continuer à recevoir les questions', cible: 'continuer' },
    ],
  }),
};

const jourDit = (p: Personne) => (p.examenLe ? `le ${jourEcrit(p.examenLe)}` : 'bientôt');

// La mise en page

const SITE = 'https://www.testciviquefrance.fr';
const POLICE = "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
/** « 1 jour » et « e-mail » ne se coupent pas en fin de ligne. */
const echapper = (t: string) =>
  insecable(t).replace(/(\d) (?=\p{L})/gu, '$1\u00a0').replace(/e-mail/g, 'e\u2011mail').replace(/'/g, '’').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** L'adresse de chaque bouton passe par `/r` : le clic est noté, puis la personne arrive sur la bonne page. */
const lien = (envoi: string, cible: string, jeton: string) => `${SITE}/r/${envoi}/${cible}${CIBLES_AVEC_JETON.has(cible) ? `?j=${jeton}` : ''}`;
const CIBLES_AVEC_JETON = new Set(['date', 'reussi', 'rate', 'pas-encore', 'continuer']);

type Envoi = {
  id: string;
  jeton: string;
  prenom: string | null;
  /** Écrit par `lib/contacts` : d'autres adresses et un autre bas de page. Absent : un rappel. */
  autre?: { vers: (cible: string) => string; raison: string; arret: string; arreter: string; changer: string | null };
};
const RAISON = 'Vous recevez cet e-mail parce que vous avez accepté des rappels jusqu’à votre examen.';
const COULEUR_CASE = { juste: ['#15803d', '#ffffff'], faux: ['#b91c1c', '#ffffff'], ici: ['#2563eb', '#ffffff'], vide: ['#fef3c7', '#92400e'], avenir: ['#e5e7eb', '#4b5563'] } as const;

export function enHtml(m: Message, { id, jeton, prenom, autre }: Envoi): string {
  const vers = autre?.vers ?? ((cible: string) => lien(id, cible, jeton));
  const reglages = `${SITE}/rappels?j=${jeton}`;
  const p = (contenu: string, style = '') => `<p style="margin:0 0 16px;${POLICE};font-size:16px;line-height:24px;color:#374151;${style}">${contenu}</p>`;
  const cadre = (cible: string, contenu: string) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 10px"><tr><td style="border:1px solid #d1d5db;border-radius:8px;background:#ffffff"><a href="${vers(cible)}" style="display:block;padding:14px 16px;${POLICE};font-size:16px;line-height:22px;color:#111827;text-decoration:none">${contenu}</a></td></tr></table>`;

  const bloc = (b: Bloc): string => {
    switch (b.type) {
      case 'texte':
        return p(echapper(b.texte));
      case 'score': {
        const part = Math.round((b.score / b.total) * 100);
        const juste = estReussi(b.score, b.total);
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px"><tr><td style="${POLICE};font-size:36px;line-height:40px;font-weight:700;color:#111827">${b.score}&nbsp;sur&nbsp;${b.total}</td><td align="right" valign="bottom" style="${POLICE};font-size:14px;line-height:20px;color:#4b5563">Il faut ${Math.ceil(b.total * EXAMEN.ratio)}</td></tr><tr><td colspan="2" style="padding-top:10px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e5e7eb;border-radius:3px"><tr>${part > 0 ? `<td width="${part}%" height="6" style="background:${juste ? '#15803d' : '#2563eb'};border-radius:3px;font-size:0;line-height:0">&nbsp;</td>` : ''}<td height="6" style="font-size:0;line-height:0">&nbsp;</td></tr></table></td></tr></table>`;
      }
      case 'liste':
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px">${b.lignes
          .map((l, i) => `<tr><td width="24" valign="top" style="padding:6px 0;${POLICE};font-size:16px;line-height:24px;font-weight:700;color:#1d4ed8">${b.numeros ? i + 1 : '•'}</td><td style="padding:6px 0;${POLICE};font-size:16px;line-height:24px;color:#111827">${echapper(l)}</td></tr>`)
          .join('')}</table>`;
      case 'reponses':
        return `${p(`Thème&nbsp;: ${echapper(b.theme)}`, 'font-size:14px;line-height:20px;color:#4b5563;margin-bottom:6px')}${p(echapper(b.question), 'font-size:20px;line-height:28px;font-weight:700;color:#111827')}${b.options
          .map((o, i) => cadre(`${b.numero}-${i}`, `<span style="color:#6b7280;font-weight:600">${'ABCD'[i]}</span>&nbsp;&nbsp;&nbsp;${echapper(o)}`))
          .join('')}<div style="height:10px;line-height:10px">&nbsp;</div>`;
      case 'choix':
        return b.choix.map((c) => cadre(c.cible, echapper(c.texte))).join('');
      case 'bouton':
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 ${b.dessous ? 8 : 24}px"><tr><td align="center" bgcolor="#2563eb" style="border-radius:8px"><a href="${vers(b.cible)}" style="display:block;padding:15px 20px;${POLICE};font-size:16px;line-height:22px;font-weight:700;color:#ffffff;text-decoration:none">${echapper(b.texte)}</a></td></tr></table>${b.dessous ? p(echapper(b.dessous), 'font-size:14px;line-height:20px;color:#4b5563;text-align:center;margin-bottom:24px') : ''}`;
      case 'lien':
        return p(`<a href="${vers(b.cible)}" style="color:#1d4ed8;font-weight:600;text-decoration:underline">${echapper(b.texte)}</a>`);
      case 'cases':
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;table-layout:fixed"><tr>${b.cases
          .map((c, i) => `<td style="padding-right:${i < 6 ? 4 : 0}px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" height="36" bgcolor="${COULEUR_CASE[c][0]}" style="border-radius:6px;${POLICE};font-size:16px;font-weight:700;color:${COULEUR_CASE[c][1]}">${c === 'juste' ? '&#10003;' : c === 'faux' ? '&#10005;' : i + 1}</td></tr></table></td>`)
          .join('')}</tr></table>`;
      case 'questions':
        return b.questions
          .map((x) => `${p(echapper(x.q), 'font-weight:700;color:#111827;margin-bottom:4px')}${p(echapper(x.r), 'margin-bottom:20px')}`)
          .join('');
      case 'jours':
        return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px">${b.jours
          .map((j) => `<tr><td width="92" valign="top" style="padding:10px 12px 10px 0;border-top:1px solid #e5e7eb;${POLICE};font-size:15px;line-height:22px;font-weight:700;color:#1d4ed8">${echapper(j.jour)}</td><td style="padding:10px 0;border-top:1px solid #e5e7eb;${POLICE};font-size:15px;line-height:22px;color:#111827"><b>${echapper(j.titre)}</b><br>${echapper(j.texte)}</td></tr>`)
          .join('')}</table>`;
    }
  };

  const enQuestion = m.blocs.some((b) => b.type === 'reponses');
  return `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${echapper(m.sujet)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${echapper(m.apercu)}${'&#8199;&#65279;&#847; '.repeat(40)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff"><tr><td align="center" style="padding:24px 20px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;text-align:left"><tr><td>
<a href="${SITE}"><img src="${SITE}/logo.png" width="118" height="58" alt="Test Civique France" style="display:block;border:0;margin:0 0 20px -6px"></a>
${enQuestion ? '' : `<h1 style="margin:0 0 16px;${POLICE};font-size:24px;line-height:32px;font-weight:700;color:#111827">${echapper(m.titre)}</h1>`}
${p(`Bonjour${prenom ? ` ${echapper(prenom)}` : ''},`)}
${m.blocs.map(bloc).join('\n')}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;border-top:1px solid #e5e7eb"><tr><td style="padding-top:16px;${POLICE};font-size:13px;line-height:20px;color:#6b7280">
${autre?.raison ?? RAISON}<br>
<a href="${autre?.arret ?? reglages}" style="color:#4b5563;text-decoration:underline">${autre?.arreter ?? 'Arrêter ces e-mails'}</a>${autre?.changer === null ? '' : ` ou <a href="${autre?.changer ?? reglages}" style="color:#4b5563;text-decoration:underline">changer ma date d’examen</a>`}<br><br>
Test Civique France, un site privé pour préparer l’examen civique. Nous ne sommes pas un service de l’État.
</td></tr></table>
</td></tr></table>
</td></tr></table>
</body></html>`;
}

export function enTexte(m: Message, { id, jeton, prenom, autre }: Envoi): string {
  const vers = autre?.vers ?? ((cible: string) => lien(id, cible, jeton));
  const bloc = (b: Bloc): string => {
    switch (b.type) {
      case 'texte': return b.texte;
      case 'score': return `Votre score : ${b.score} sur ${b.total}. Il faut ${Math.ceil(b.total * EXAMEN.ratio)}.`;
      case 'liste': return b.lignes.map((l, i) => `${b.numeros ? `${i + 1}.` : '•'} ${l}`).join('\n');
      case 'reponses': return `${b.question}\n\n${b.options.map((o, i) => `${'ABCD'[i]}. ${o}\n${vers(`${b.numero}-${i}`)}`).join('\n')}`;
      case 'choix': return b.choix.map((c) => `${c.texte}\n${vers(c.cible)}`).join('\n');
      case 'bouton': return `${b.texte} :\n${vers(b.cible)}${b.dessous ? `\n${b.dessous}` : ''}`;
      case 'lien': return `${b.texte} :\n${vers(b.cible)}`;
      case 'cases': return b.cases.map((c, i) => `${i + 1} ${{ juste: 'juste', faux: 'faux', ici: 'aujourd’hui', vide: 'sans réponse', avenir: 'à venir' }[c]}`).join(', ');
      case 'questions': return b.questions.map((x) => `${x.q}\n${x.r}`).join('\n\n');
      case 'jours': return b.jours.map((j) => `${j.jour} : ${j.titre}. ${j.texte}`).join('\n');
    }
  };
  return `Bonjour${prenom ? ` ${prenom}` : ''},\n\n${m.blocs.map(bloc).join('\n\n')}\n\n${autre?.raison ?? RAISON}\n${autre?.arreter ?? 'Arrêter ces e-mails'} : ${autre?.arret ?? `${SITE}/rappels?j=${jeton}`}\nTest Civique France, un site privé pour préparer l’examen civique. Nous ne sommes pas un service de l’État.`;
}

/** Où mène chaque bouton. `null` : une cible inconnue. */
export function destination(cible: string, jeton: string | null, categories: Record<ThemeExamen, string>): string | null {
  const reponse = /^(\d{1,2})-([0-3])$/.exec(cible);
  if (reponse) return `/question/${reponse[1]}?r=${reponse[2]}`;
  if (cible.startsWith('theme-')) {
    const categorie = categories[cible.slice(6) as ThemeExamen];
    return categorie ? `/dashboard/entrainement/${categorie}` : null;
  }
  const reglages = (etat: string) => `/rappels?${etat && `etat=${etat}&`}j=${jeton ?? ''}`;
  const FIXES: Record<string, string> = {
    essai: '/dashboard/credits',
    mini: '/dashboard/examens/mini',
    test: '/test-gratuit',
    date: reglages('date'),
    reussi: reglages('reussi'),
    rate: reglages('rate'),
    'pas-encore': reglages('date'),
    continuer: reglages('continuer'),
  };
  return Object.hasOwn(FIXES, cible) ? FIXES[cible] : null;
}
