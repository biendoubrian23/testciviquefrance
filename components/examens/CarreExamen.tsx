import { formaterDuree, surAnciennesQuestions, type EtatExamen } from '@/lib/examens';
import { cn } from '@/lib/utils/cn';

type Props = {
  examen: EtatExamen;
  /** `false` : plus d'examen disponible, le carré ouvre l'offre. */
  ouvert: boolean;
  /** Le prochain à faire, s'il lui reste un examen. */
  conseille: boolean;
  onToucher: () => void;
};

/** Un examen : son numéro, et son score dès qu'il est fait. Vert, réussi ; orange, à refaire ; bleu, celui à faire maintenant. */
export default function CarreExamen({ examen, ouvert, conseille, onToucher }: Props) {
  const { numero, enCours, meilleur } = examen;
  let style = 'bg-primary-100 text-primary-900 hover:bg-primary-200';
  let mot: string | null = null;
  if (enCours || conseille) {
    style = 'bg-primary-600 text-white hover:bg-primary-700';
    mot = enCours ? 'En cours' : 'À faire';
  } else if (meilleur) {
    style = meilleur.reussi ? 'bg-green-700 text-white hover:bg-green-800' : 'bg-amber-500 text-gray-900 hover:bg-amber-400';
    mot = `${meilleur.score}/${meilleur.total}`;
  }

  return (
    <li>
      <button
        type="button"
        onClick={onToucher}
        aria-label={`Examen ${numero}, ${etatEcrit(examen, ouvert)}`}
        className={cn(
          'flex aspect-square w-full flex-col items-center justify-center rounded-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900',
          style,
        )}
      >
        <span className="text-2xl font-bold leading-none sm:text-4xl">{numero}</span>
        {mot && <span className="mt-1.5 text-xs font-semibold leading-none sm:mt-2.5 sm:text-sm">{mot}</span>}
      </button>
    </li>
  );
}

function etatEcrit({ enCours, meilleur }: EtatExamen, ouvert: boolean): string {
  if (enCours) return surAnciennesQuestions(enCours) ? 'en cours, avec de nouvelles questions' : `en cours, ${formaterDuree(enCours.time_remaining ?? 0)} restantes`;
  if (meilleur) return `${meilleur.reussi ? 'réussi' : 'pas encore réussi'}, ${meilleur.score} sur ${meilleur.total}`;
  return ouvert ? 'pas encore fait' : 'réservé, voir les offres';
}
