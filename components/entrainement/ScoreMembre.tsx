import Link from 'next/link';
import { BoutonEssai } from '@/components/offres/RappelEssai';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import type { Chiffres } from '@/hooks/useChiffres';
import { rapporteAuVrai } from '@/lib/examens';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import type { EtatTheme } from '@/lib/progression';
import { lireTest } from '@/lib/testGratuit';

type Props = {
  /** `null` pendant le chargement. */
  etats: Record<string, EtatTheme> | null;
  /** `undefined` pendant le chargement, `null` si la base n'a pas répondu. */
  chiffres: Chiffres | null | undefined;
  debute: boolean;
  abonne: boolean;
  /** Faux quand un essai interrompu est déjà proposé plus bas. */
  proposer: boolean;
};

const nombre = new Intl.NumberFormat('fr-FR');

/** Sans les chiffres de la base : ses meilleurs scores, niveau par niveau. */
function meilleurs(etats: Record<string, EtatTheme>): { justes: number; total: number } | null {
  const faits = Object.values(etats).flatMap((e) => e.niveaux.flatMap((n) => (n.meilleur ? [n.meilleur] : [])));
  return faits.length ? { justes: faits.reduce((s, m) => s + m.score, 0), total: faits.reduce((s, m) => s + m.total, 0) } : null;
}

/** Ses réponses rapportées aux 40 questions de l'examen, face aux 32 qu'il faut. */
export default function ScoreMembre({ etats, chiffres, debute, abonne, proposer }: Props) {
  if (!etats || (!debute && chiffres === undefined)) return <section className="carte min-h-[15rem]" role="status" aria-label="Chargement" />;

  const test = debute ? lireTest() : null;
  const base = test ? { justes: test.score, total: test.total } : chiffres?.repondues ? { justes: chiffres.justes, total: chiffres.repondues } : meilleurs(etats);

  if (!base) {
    return (
      <section className="carte flex flex-col p-5 sm:p-6">
        <h2 className="text-sm font-medium text-gray-600">Votre score</h2>
        <ScoreSeuil score={null} total={EXAMEN.questions} className="mt-2" />
        <p className="mt-3 text-gray-600">Faites un premier quiz&nbsp;: votre score s’affiche ici.</p>
      </section>
    );
  }

  const score = rapporteAuVrai(base.justes, base.total);
  const manque = EXAMEN.seuil - score;
  const themes = Object.values(etats).filter((e) => e.niveaux.some((n) => n.essais > 0)).length;
  const source = test ? 'votre test gratuit' : `vos ${nombre.format(base.total)} réponses${themes < 5 ? `, sur ${themes} thème${themes > 1 ? 's' : ''}` : ''}`;
  const titre = manque > 0 ? `Il vous manque ${manque} bonne${manque > 1 ? 's' : ''} réponse${manque > 1 ? 's' : ''}` : 'Vous êtes au niveau. Gardez-le.';
  const texte = `Si vous échouez à l’examen, vous repayez ${PRIX_PASSAGE}.`;

  return (
    <section className="carte flex flex-col p-5 sm:p-6">
      <h2 className="text-sm font-medium text-gray-600">Si l’examen était aujourd’hui</h2>
      <ScoreSeuil score={score} total={EXAMEN.questions} className="mt-2" />
      <p className="mt-3 text-lg font-bold leading-snug text-gray-900">{titre}</p>
      <p className="mt-0.5 text-sm text-gray-600">
        D’après {source}. {!abonne && texte}
      </p>
      <div className="mt-auto pt-4">
        {abonne ? (
          <Link prefetch={false} href="/dashboard/examens" className="bouton-discret w-full">
            Passer un examen blanc
          </Link>
        ) : (
          proposer && !debute && <BoutonEssai source="tableau" titre={titre} texte={texte} className="w-full" />
        )}
      </div>
    </section>
  );
}
