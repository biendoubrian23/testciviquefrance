import { lireTest, type ResultatTest } from '@/lib/testGratuit';

/** Au-delà d'un jour, un compte qui n'a pas fini l'accueil est un ancien membre : on le laisse à son tableau de bord. */
const COMPTE_NEUF = 24 * 3600 * 1000;

/** Faut-il envoyer ce compte dans l'accueil quand il se connecte ? */
export function accueilAFaire(creeLe: string | null | undefined, accueilFait: boolean | null | undefined): boolean {
  if (accueilFait === true || !creeLe) return false;
  return Date.now() - new Date(creeLe).getTime() < COMPTE_NEUF;
}

/**
 * Le test gardé dans le navigateur appartient au premier compte qui s'en sert :
 * sur un téléphone partagé, l'inscrit suivant ne reçoit pas les corrections d'un autre.
 */
const CLE_PROPRIETAIRE = 'tcf_test_compte';

export function attribuerTest(compte: string, test: ResultatTest): void {
  try {
    localStorage.setItem(CLE_PROPRIETAIRE, JSON.stringify({ le: test.le, compte }));
  } catch {
    // Stockage refusé : le test n'y est pas non plus.
  }
}

/** Le test du navigateur, s'il est libre ou déjà à ce compte (`null` : personne n'est encore inscrit). */
export function testDuCompte(compte: string | null): ResultatTest | null {
  const test = lireTest();
  if (!test) return null;
  try {
    const pris = JSON.parse(localStorage.getItem(CLE_PROPRIETAIRE) ?? 'null') as { le: number; compte: string } | null;
    return pris?.le === test.le && pris.compte !== compte ? null : test;
  } catch {
    return test;
  }
}
