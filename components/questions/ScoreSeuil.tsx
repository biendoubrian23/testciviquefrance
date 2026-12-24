import { cn } from '@/lib/utils/cn';

type Props = {
  /** `null` : pas encore de score, la barre montre seulement ce qu'il faut. */
  score: number | null;
  total: number;
  className?: string;
};

/**
 * Un score posé sur la barre du seuil de 80 % : on voit d'un coup d'œil ce qui
 * manque. C'est là que se joue l'envie de s'entraîner.
 */
export default function ScoreSeuil({ score, total, className }: Props) {
  const seuil = Math.ceil(total * 0.8);
  const reussi = score !== null && score >= seuil;
  return (
    <div className={className}>
      <p className="flex items-baseline gap-2">
        <span className="text-5xl font-bold tabular-nums text-gray-900">{score ?? '?'}</span>
        <span className="text-xl text-gray-500">sur {total}</span>
      </p>
      <div className="relative mt-4 h-2 rounded-sm bg-gray-200" aria-hidden="true">
        {score !== null && (
          <div className={cn('h-full rounded-sm', reussi ? 'bg-green-700' : 'bg-gray-900')} style={{ width: `${Math.max(2, (score / total) * 100)}%` }} />
        )}
        <div className="absolute -top-1 h-4 w-0.5 bg-primary-600" style={{ left: '80%' }} />
      </div>
      <p className="relative mt-2 h-5 text-sm font-medium text-primary-700">
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: '80%' }}>
          Il faut {seuil}
        </span>
      </p>
    </div>
  );
}
