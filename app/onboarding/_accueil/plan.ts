import { EXAMEN, GRATUIT, PRIX_PASSAGE } from '@/lib/offres';
import { estReussi } from '@/lib/progression';
import { CATEGORIE_DU_THEME, NOM_THEME, type ThemeExamen } from '@/lib/questions';
import { NIVEAUX_PAR_THEME, QUESTIONS_PAR_NIVEAU } from '@/lib/questions/programme';
import type { ResultatTest } from '@/lib/testGratuit';
import { insecable } from '@/lib/utils/typo';
import type { Echeance } from './memoire';

/** Les mots de l'écran des offres, tirés de ses réponses. Rien ici n'est inventé : tout vient du test, du profil ou de `lib/offres.ts`. */

const DELAI: Partial<Record<Echeance, string>> = { urgent: 'Moins d’un mois', soon: '1 à 3 mois' };
const DOSSIER: Record<string, string | undefined> = {
  naturalization: 'votre dossier de naturalisation',
  residence_permit: 'votre dossier de carte de séjour',
  resident_card: 'votre dossier de carte de résident',
};

export function titre(echeance: Echeance | null, test: ResultatTest | null): string {
  const delai = echeance && DELAI[echeance];
  if (!test) return delai ? `${delai} pour vous préparer` : 'Votre plan de préparation';
  if (estReussi(test.score, test.total)) {
    return delai ? `${delai} pour confirmer vos ${test.score} sur ${test.total}` : 'Gardez ce niveau jusqu’à l’examen';
  }
  const passage = `de ${test.score} à ${Math.ceil(test.total * EXAMEN.ratio)} sur ${test.total}`;
  return delai ? `${delai} pour passer ${passage}` : `Passez ${passage}`;
}

/** La peur juste : le seuil, le prix d'un échec, le dossier qui attend. */
export function risque(demarche: string | null): string {
  const dossier = demarche && DOSSIER[demarche];
  const phrase = `Il faut ${EXAMEN.seuil} sur ${EXAMEN.questions}. Un échec, c’est ${PRIX_PASSAGE.replace(/ /g, '\u00a0')} à repayer`;
  return insecable(dossier ? `${phrase}, et ${dossier} qui attend.` : `${phrase}.`);
}

/** Les thèmes où il s'est trompé, du plus raté au moins raté. */
export function themesRates(test: ResultatTest | null): ThemeExamen[] {
  const erreurs = new Map<ThemeExamen, number>();
  for (const r of test?.reponses ?? []) if (!r.juste) erreurs.set(r.theme, (erreurs.get(r.theme) ?? 0) + 1);
  return [...erreurs].sort((a, b) => b[1] - a[1]).map(([theme]) => theme);
}

export type Etape = { titre: string; detail: string; gratuit: boolean };

export function etapes(rates: ThemeExamen[]): Etape[] {
  const questions = GRATUIT.themes * NIVEAUX_PAR_THEME * QUESTIONS_PAR_NIVEAU;
  return [
    rates.length > 0
      ? { titre: rates.length > 1 ? 'Vos thèmes ratés d’abord' : 'Votre thème raté d’abord', detail: rates.slice(0, 2).map((t) => NOM_THEME[t]).join(', '), gratuit: true }
      : { titre: 'Le niveau 1 de chaque thème', detail: `${GRATUIT.themes} quiz de ${QUESTIONS_PAR_NIVEAU} questions`, gratuit: true },
    { titre: `${questions} questions expliquées`, detail: `${NIVEAUX_PAR_THEME} niveaux par thème, du plus simple au plus difficile`, gratuit: false },
    { titre: 'Des examens blancs', detail: `${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes, comme le jour J`, gratuit: false },
  ];
}

/** Son premier quiz : le niveau 1 du thème le plus raté, les principes s'il n'a rien raté. */
export function premierQuiz(rates: ThemeExamen[]): { nom: string; adresse: string } {
  const theme = rates[0] ?? 'principes';
  return { nom: NOM_THEME[theme], adresse: `/dashboard/entrainement/${CATEGORIE_DU_THEME[theme]}/quiz?niveau=1` };
}
