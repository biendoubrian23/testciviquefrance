import { Lock } from 'lucide-react';
import { formaterDuree, surAnciennesQuestions, type EtatExamen } from '@/lib/examens';
import { cn } from '@/lib/utils/cn';

type Props = {
  examen: EtatExamen;
  /** `false` : plus d'examen disponible, la ligne ouvre l'offre. */
  ouvert: boolean;
  onToucher: () => void;
};

/** Un examen de la liste : son nom, où on en est, ce que fait la ligne quand on la touche. */
export default function LigneExamen({ examen, ouvert, onToucher }: Props) {
  const { numero, enCours, meilleur } = examen;
  const reserve = !ouvert && !enCours;
  const action = enCours ? 'Reprendre' : meilleur ? 'Refaire' : 'Commencer';

  return (
    <li>
      <button type="button" onClick={onToucher} className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 sm:px-5">
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-gray-900">Examen {numero}</span>
          {(!reserve || meilleur) && (
            <span className={cn('block text-sm', meilleur?.reussi && !enCours ? 'font-medium text-green-700' : 'text-gray-600')}>{etatEcrit(examen)}</span>
          )}
        </span>
        {reserve ? (
          <>
            <Lock aria-hidden="true" className="h-5 w-5 flex-none text-gray-400" />
            <span className="sr-only">Réservé : voir les offres</span>
          </>
        ) : (
          <span className="flex-none text-sm font-semibold text-primary-700">{action}</span>
        )}
      </button>
    </li>
  );
}

function etatEcrit({ enCours, meilleur }: EtatExamen): string {
  if (enCours) {
    return surAnciennesQuestions(enCours) ? 'En cours, avec de nouvelles questions' : `En cours, ${formaterDuree(enCours.time_remaining ?? 0)} restantes`;
  }
  if (!meilleur) return 'Pas encore fait';
  return `${meilleur.reussi ? 'Réussi' : 'Meilleur score'} : ${meilleur.score} sur ${meilleur.total}`;
}
