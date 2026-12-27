import { conditions, ESSAI, EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { CATEGORIE_DU_THEME, NOM_THEME, type ThemeExamen } from '@/lib/questions';
import { questionsDeLaListe } from '@/lib/questions/officielles';
import type { Bloc, Message } from '@/lib/rappels/modeles';
import { JOURS_DEFI, pointsFaibles, situation, type Choix, type Contact, type Modele } from './cerveau';
import { enJours, jourCourt, jourEntier } from './dates';
import { cases, type Banque, type Choisie } from './defi';
import { direJour, direVerdict, planning, POIDS, type DonneesPlanning } from './planning';
import { comptePdf, nomDemarche, type IdRessource } from './ressources';

/**
 * Les textes de la suite d'e-mails des contacts. Mêmes règles que `lib/rappels/modeles.ts` : une idée, un bouton,
 * des faits vrais seulement. Rien n'est promis, aucun prix n'est barré, aucune urgence n'est inventée.
 * Tous les messages, avec leur condition : `docs/COURRIELS.md`.
 */
const texte = (t: string): Bloc => ({ type: 'texte', texte: t });
const bouton = (t: string, cible: string, dessous?: string): Bloc => ({ type: 'bouton', texte: t, cible, dessous });
const liste = (...lignes: string[]): Bloc => ({ type: 'liste', lignes });
const SEUIL = `${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}`;

/** La première marche encore à faire : le test sans compte, ou le mini examen du compte. Un client a tout ouvert. */
const essayer = (p: Contact): Bloc =>
  p.paye ? bouton('Ouvrir mon entraînement', 'entrainement') : p.compte ? bouton('Faire 10 questions maintenant', 'mini', 'Gratuit, dans votre espace.') : bouton('Faire le test de 10 questions', 'test', 'Gratuit, sans compte, environ deux minutes.');
const offre = (t: string): Bloc => bouton(t, 'offre', `${ESSAI}, puis un abonnement que vous arrêtez quand vous voulez. Tous les prix sont sur la page.`);
const theme = (p: Contact, t: ThemeExamen): Bloc =>
  p.compte ? bouton(`Réviser : ${NOM_THEME[t]}`, `theme-${t}`, 'Le niveau 1 est gratuit.') : bouton('Ouvrir mon compte gratuit', 'compte', `Le niveau 1 de ${NOM_THEME[t]} et des 5 autres thèmes est gratuit.`);

const faible = (p: Contact): ThemeExamen => pointsFaibles(p)[0] ?? 'principes';
const bilanDit = (p: Contact) => p.defi.filter((d) => d.choix !== null).length;

export function rediger(choix: Choix, p: Contact, maintenant: Date, banque: Banque, question: Choisie | null): Message {
  if (question && choix.modele.startsWith('defi_')) return jourDefi(Number(choix.modele.slice(5)), p, banque, question);
  if (choix.modele === 'conseil') return conseil(Number(choix.cle.slice(8)), p);
  return TEXTES[choix.modele as Exclude<Modele, `defi_${number}` | 'conseil'>](p, maintenant);
}

export function jourDefi(jour: number, p: Contact, banque: Banque, choisie: Choisie): Message {
  const q = banque.get(choisie.question)!;
  const erreur = p.defi.find((d) => d.jour === jour - 2 && d.juste === false && d.theme === choisie.theme);
  return {
    sujet: q.question.length <= 85 ? q.question : `Question ${jour} sur ${JOURS_DEFI} : ${NOM_THEME[choisie.theme]}`,
    apercu: `Défi, question ${jour} sur ${JOURS_DEFI}. Touchez votre réponse.`,
    titre: `Question ${jour} sur ${JOURS_DEFI}`,
    blocs: [
      { type: 'cases', cases: cases(p.defi.filter((d) => d.jour < jour), jour) },
      ...(erreur ? [texte('Vous avez manqué une question sur ce sujet avant-hier. On y revient.')] : []),
      { type: 'reponses', numero: jour, theme: NOM_THEME[choisie.theme], question: q.question, options: q.options },
      texte('Touchez votre réponse : la correction s’affiche tout de suite, sans compte.'),
    ],
  };
}

const CONSEILS_PAR_ENVOI = 3;
/** Sans les choix, ces questions ne se comprennent pas dans un e-mail. */
const A_CHOIX = /proposition|parmi|laquelle|lequel|quel exemple|\u2026|\.\.\./i;
const TOURNER: ThemeExamen[] = ['principes', 'droits', 'histoire', 'institutions', 'societe'];
/** Trois questions officielles courtes, d'un thème différent à chaque fois : ses points faibles d'abord. */
export function conseil(n: number, p: Contact): Message {
  const themes = [...new Set([...pointsFaibles(p), ...TOURNER])];
  const t = themes[(n - 1) % themes.length];
  const tour = Math.floor((n - 1) / themes.length);
  const demarche = p.demarche ?? 'CSP';
  const courtes = questionsDeLaListe(demarche).filter((q) => q.theme === t && q.r && q.r.length <= 110 && q.q.length <= 110 && !A_CHOIX.test(q.q));
  // Un pas dans la liste, pour ne pas prendre trois questions voisines qui se ressemblent.
  const pas = Math.max(1, Math.floor(courtes.length / 9));
  const questions = Array.from({ length: CONSEILS_PAR_ENVOI }, (_, i) => courtes[((tour * CONSEILS_PAR_ENVOI + i) * pas) % courtes.length]).map((q) => ({ q: q.q, r: q.r! }));
  return {
    sujet: `Trois questions officielles : ${NOM_THEME[t]}`,
    apercu: questions[0].q,
    titre: `Trois questions officielles : ${NOM_THEME[t]}`,
    blocs: [
      texte(`Ce thème compte ${POIDS[t]} questions sur ${EXAMEN.questions} le jour de l’examen. Lisez, cachez la réponse, redites-la.`),
      { type: 'questions', questions },
      theme(p, t),
    ],
  };
}

const TEXTES: Record<Exclude<Modele, `defi_${number}` | 'conseil'>, (p: Contact, maintenant: Date) => Message> = {
  bilan: (p) => {
    const faites = bilanDit(p);
    const justes = p.defi.filter((d) => d.juste).length;
    if (faites === 0) {
      return {
        sujet: 'Vos 7 questions vous attendent',
        apercu: 'Elles restent ouvertes, à votre rythme.',
        titre: 'Vos 7 questions vous attendent',
        blocs: [texte('Vous n’avez pas encore répondu. Ce n’est pas grave : les questions restent ouvertes.'), bouton('Répondre à la première', 'defi', 'Gratuit, sans compte.')],
      };
    }
    const [t] = pointsFaibles({ defi: p.defi, faibles: [] });
    return {
      sujet: `Votre défi : ${justes} sur ${faites}`,
      apercu: t ? `Le thème à revoir : ${NOM_THEME[t]}.` : 'Et maintenant, dix questions d’un coup.',
      titre: `Votre défi : ${justes} sur ${faites}`,
      blocs: [
        { type: 'cases', cases: cases(p.defi, null) },
        ...(faites < JOURS_DEFI ? [texte(`Il vous reste ${JOURS_DEFI - faites > 1 ? `${JOURS_DEFI - faites} questions` : 'une question'} à faire. Elles sont toujours ouvertes.`)] : []),
        texte(t ? `Le thème à revoir : ${NOM_THEME[t]}. Il compte ${POIDS[t]} questions sur ${EXAMEN.questions} le jour de l’examen.` : `Aucune erreur. Le jour de l’examen, il faut tenir sur ${EXAMEN.questions} questions, avec ${SEUIL}.`),
        t ? theme(p, t) : essayer(p),
        ...(faites < JOURS_DEFI ? [{ type: 'lien' as const, texte: 'Finir mes 7 questions', cible: 'defi' }] : []),
      ],
    };
  },

  date: () => ({
    sujet: 'Quel jour passez-vous l’examen ?',
    apercu: 'Avec la date, nos messages arrivent au bon moment.',
    titre: 'Quel jour passez-vous l’examen ?',
    blocs: [
      texte('Donnez-nous la date : vous recevrez quoi faire un mois avant, une semaine avant, et la veille.'),
      bouton('Indiquer ma date', 'date', 'Dix secondes, sans compte.'),
      texte('Pas encore de date ? Ne changez rien.'),
    ],
  }),

  vente_faible: (p) => ({
    sujet: `Votre point faible : ${NOM_THEME[faible(p)]}`,
    apercu: `${POIDS[faible(p)]} questions sur ${EXAMEN.questions} le jour de l’examen.`,
    titre: `Votre point faible : ${NOM_THEME[faible(p)]}`,
    blocs: [
      texte(`Ce thème compte ${POIDS[faible(p)]} questions sur ${EXAMEN.questions}. Vous avez droit à ${EXAMEN.questions - EXAMEN.seuil} erreurs en tout, tous thèmes confondus.`),
      texte('Dix questions expliquées suffisent pour voir ce qui bloque.'),
      theme(p, faible(p)),
    ],
  }),

  vente_prix: (p) => ({
    sujet: `Un échec, c’est ${PRIX_PASSAGE} à repayer`,
    apercu: 'Deux minutes pour savoir où vous en êtes.',
    titre: `Un échec, c’est ${PRIX_PASSAGE} à repayer`,
    blocs: [
      texte(`81 % de réussite au 26 mai 2026, selon le ministère de l’Intérieur. Les autres reprennent une date et repaient un passage : ${PRIX_PASSAGE} selon le centre.`),
      texte('Vérifiez votre niveau avant de payer.'),
      essayer(p),
    ],
  }),

  vente_situations: () => ({
    sujet: '12 questions sur 40 ne sont publiées nulle part',
    apercu: 'Ce sont les mises en situation. Elles se préparent autrement.',
    titre: '12 questions sur 40 ne sont publiées nulle part',
    blocs: [
      texte('Le ministère publie les questions de connaissance. Il ne publie pas les 12 mises en situation : un voisin, un collègue, une école, et vous dites ce que la loi permet.'),
      texte('Une liste apprise par cœur n’y répond pas. Il faut s’entraîner sur des cas. Les nôtres sont écrits par nous, et chaque réponse est expliquée.'),
      offre('Voir ma préparation'),
    ],
  }),

  vente_blanc: () => ({
    sujet: `${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes`,
    apercu: 'À faire une fois au calme, avant le jour J.',
    titre: `${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes`,
    blocs: [
      texte(`C’est le vrai format : un peu plus d’une minute par question, tous les thèmes mélangés, ${SEUIL} pour réussir.`),
      texte('Nos examens blancs ont le même format. À la fin, vous voyez votre score par thème et vos erreurs expliquées.'),
      offre('Passer un examen blanc'),
    ],
  }),

  vente_dix_minutes: (p) => ({
    sujet: 'Dix minutes par jour, et quoi faire dedans',
    apercu: 'Une série, sa correction, et demain la suivante.',
    titre: 'Dix minutes par jour',
    blocs: [
      { type: 'liste', numeros: true, lignes: ['Dix questions sur un seul sujet', 'L’explication de chaque réponse, tout de suite', '8 sur 10 : le niveau suivant s’ouvre'] },
      texte(`Il y a 10 niveaux dans chacun des 6 thèmes. Vous savez toujours où vous en êtes${p.examenLe ? ' avant le jour J' : ''}.`),
      offre('Voir ma préparation'),
    ],
  }),

  vente_essai: () => ({
    sujet: 'Tout le programme pendant un jour, pour 0 €',
    apercu: 'Les 6 thèmes, les examens blancs et les fiches.',
    titre: 'Un jour pour tout essayer',
    blocs: [
      liste('Les 10 niveaux des 6 thèmes, 600 questions expliquées', `Un examen blanc comme le vrai : ${EXAMEN.questions} questions, ${EXAMEN.minutes} minutes`, 'Toutes les fiches de révision'),
      bouton('Commencer mon jour gratuit', 'offre', conditions('premium')),
      texte('Si vous arrêtez avant la fin du jour gratuit, vous ne payez rien. C’est notre dernier message sur nos formules.'),
    ],
  }),

  mois: (p, maintenant) => ({
    sujet: `Votre examen est dans ${enJours(situation(p, maintenant).reste ?? 30)}`,
    apercu: 'Quoi faire, semaine par semaine.',
    titre: `Votre examen est ${dit(p)}`,
    blocs: [
      { type: 'liste', numeros: true, lignes: ['Trois semaines pour voir les cinq thèmes', 'Une semaine pour refaire vos erreurs', 'La veille, rien de nouveau'] },
      bouton('Faire mon planning', 'planning', 'Gratuit. Il se règle sur votre date et vos minutes par jour.'),
    ],
  }),

  quinzaine: (p, maintenant) => ({
    sujet: `Dans ${enJours(situation(p, maintenant).reste ?? 14)}, auriez-vous ${EXAMEN.seuil} sur ${EXAMEN.questions} ?`,
    apercu: 'Il est temps de le vérifier.',
    titre: `Dans ${enJours(situation(p, maintenant).reste ?? 14)}, auriez-vous ${EXAMEN.seuil} sur ${EXAMEN.questions} ?`,
    blocs: [
      texte('Deux semaines avant, testez-vous sans regarder les réponses. Vous saurez quels thèmes reprendre, et il reste le temps de le faire.'),
      essayer(p),
    ],
  }),

  semaine: (p, maintenant) => ({
    sujet: `Votre examen est dans ${enJours(situation(p, maintenant).reste ?? 7)}`,
    apercu: 'Quoi faire cette semaine, jour par jour.',
    titre: `Plus que ${enJours(situation(p, maintenant).reste ?? 7)}`,
    blocs: [
      texte(`Votre examen est ${dit(p)}. Cette semaine :`),
      { type: 'liste', numeros: true, lignes: ['Aujourd’hui, un test pour repérer vos erreurs', 'Ensuite, un thème raté par jour', 'Vérifiez votre convocation : l’adresse, l’heure, les papiers demandés'] },
      essayer(p),
    ],
  }),

  veille: (p) => ({
    sujet: 'C’est demain : ce qu’il faut préparer ce soir',
    apercu: 'Convocation, pièce d’identité, trajet.',
    titre: 'Votre examen est demain',
    blocs: [
      texte('Avant de dormir, préparez :'),
      liste('Votre convocation', 'Votre titre de séjour ou votre pièce d’identité, en cours de validité', 'L’adresse du centre et votre trajet : arrivez en avance'),
      bouton('Refaire dix questions', p.compte ? 'mini' : 'test', 'Rien de nouveau ce soir.'),
      texte('Bon courage pour demain.'),
    ],
  }),

  lendemain: (p) => ({
    sujet: 'Alors, cet examen ?',
    apercu: 'Dites-le-nous en un appui.',
    titre: 'Alors, cet examen ?',
    blocs: [
      texte(`Vous deviez le passer ${dit(p)}. Où en êtes-vous ?`),
      { type: 'choix', choix: [{ texte: 'Je l’ai réussi', cible: 'reussi' }, { texte: 'Je ne l’ai pas eu', cible: 'rate' }, { texte: 'J’attends le résultat, ou la date a changé', cible: 'date' }] },
    ],
  }),

  repasser: (p) => ({
    sujet: 'Avant de repayer un passage',
    apercu: 'Voyez d’abord ce qui a manqué.',
    titre: 'Avant de repayer un passage',
    blocs: [
      texte(`Un nouveau passage coûte ${PRIX_PASSAGE}. Avant de reprendre une date, vérifiez que vous avez le niveau : ${SEUIL}.`),
      essayer(p),
    ],
  }),

  continuer: () => ({
    sujet: 'On continue, ou on arrête ?',
    apercu: 'Sans réponse de votre part, nous n’écrirons plus.',
    titre: 'On continue, ou on arrête ?',
    blocs: [
      texte('Vous n’avez pas ouvert nos derniers messages. Nous n’insistons pas : sans réponse de votre part, celui-ci est le dernier.'),
      texte('Vous préparez toujours l’examen ? Touchez le bouton, et la suite reprend.'),
      bouton('Continuer à recevoir les messages', 'continuer'),
    ],
  }),
};

const dit = (p: Contact) => (p.examenLe ? `le ${jourEntier(p.examenLe)}` : 'bientôt');

/* ---------- La ressource demandée ---------- */

type Livraison = {
  ressource: IdRessource;
  donnees: Partial<DonneesPlanning>;
  accord: boolean;
  /** Une adresse déjà connue : c'est l'ouverture du lien qui confirme ce qu'elle vient de demander. */
  confirmer: boolean;
  /** Ce qui suivra : le défi demain, ou rien de nouveau. */
  suite: 'demain' | 'rappels' | null;
};
export function livrer({ ressource, donnees, accord, confirmer, suite }: Livraison): Message {
  const apres: Bloc[] = !accord
    ? [texte('C’est tout : vous avez demandé seulement cela. Nous ne vous écrirons plus sans votre accord.')]
    : confirmer
      ? [texte('Ouvrir ce lien confirme aussi votre inscription au défi 7 jours et à nos conseils.')]
      : suite === 'rappels'
        ? [texte('Vos rappels continuent comme avant. Le défi, lui, avance à votre rythme, sur la page.')]
        : suite === 'demain'
          ? [texte(ressource === 'defi' ? 'Demain, la question suivante arrive ici.' : 'Demain, la première question du défi 7 jours arrive ici. Vous répondez d’un doigt.')]
          : [];
  if (ressource === 'defi') {
    return {
      sujet: 'Votre défi 7 jours est ouvert',
      apercu: '7 questions, une par jour, corrigées tout de suite.',
      titre: 'Votre défi 7 jours est ouvert',
      blocs: [texte(accord ? 'Sept questions, une par jour. Une erreur ? Le même sujet revient deux jours plus tard.' : 'Sept questions, à votre rythme. Une erreur ? Le même sujet revient deux questions plus tard.'), bouton('Ouvrir mon défi', 'ressource', 'Gratuit, sans compte.'), ...apres],
    };
  }
  const demarche = donnees.demarche ?? 'CSP';
  if (ressource === 'pdf') {
    return {
      sujet: 'Vos questions de l’examen civique, avec les réponses',
      apercu: `${comptePdf(demarche)} questions officielles, prêtes à imprimer.`,
      titre: 'Votre PDF est prêt',
      blocs: [
        texte(`${comptePdf(demarche)} questions publiées par le ministère de l’Intérieur pour ${nomDemarche(demarche)}, avec une réponse courte et sa source.`),
        bouton('Ouvrir mon PDF', 'ressource', 'À lire sur le téléphone ou à imprimer.'),
        ...apres,
      ],
    };
  }
  const p = planning(donnees as DonneesPlanning);
  return {
    sujet: donnees.examen ? `Votre planning jusqu’au ${jourEntier(donnees.examen)}` : `Votre planning de révision, ${donnees.minutes} minutes par jour`,
    apercu: direVerdict(p).titre,
    titre: direVerdict(p).titre,
    blocs: [
      texte(direVerdict(p).texte),
      { type: 'jours', jours: p.jours.slice(0, 3).map((j) => ({ jour: jourCourt(j.jour), ...direJour(j) })) },
      bouton('Ouvrir tout mon planning', 'ressource', 'À cocher, à imprimer, ou à mettre dans votre agenda.'),
      ...apres,
    ],
  };
}

/** Où mène chaque bouton. `clic` est lu par la page une fois vraiment ouverte, puis retiré de l'adresse. */
export function lienDe(site: string, p: { jeton: string; envoi: string; modele: string; livraison?: string; defi: number }) {
  return (cible: string): string => {
    const clic = `clic=${p.envoi}`;
    const campagne = `c=suite-${p.modele.replaceAll('_', '-')}&m=email`;
    const reponse = /^(\d)-([0-3])$/.exec(cible);
    if (reponse) return `${site}/defi/${p.jeton}/${reponse[1]}?r=${reponse[2]}&${clic}`;
    if (cible.startsWith('theme-')) return `${site}/dashboard/entrainement/${CATEGORIE_DU_THEME[cible.slice(6) as ThemeExamen]}?${clic}`;
    const chemins: Record<string, string> = {
      ressource: `/ma-ressource/${p.livraison}?${clic}`,
      defi: `/defi/${p.jeton}/${p.defi}?${clic}`,
      test: `/test-gratuit?${campagne}&${clic}`,
      compte: `/signup?${campagne}&${clic}`,
      planning: `/planning-revision-examen-civique?${clic}`,
      mini: `/dashboard/examens/mini?${clic}`,
      entrainement: `/dashboard/entrainement?${clic}`,
      offre: `/pour-vous/${p.jeton}?${clic}`,
      date: `/mes-emails/${p.jeton}?etat=date&${clic}`,
      reussi: `/mes-emails/${p.jeton}?etat=reussi&${clic}`,
      rate: `/mes-emails/${p.jeton}?etat=rate&${clic}`,
      continuer: `/mes-emails/${p.jeton}?etat=continuer&${clic}`,
    };
    if (!Object.hasOwn(chemins, cible)) throw new Error(`Lien inconnu : ${cible}`);
    return site + chemins[cible];
  };
}
