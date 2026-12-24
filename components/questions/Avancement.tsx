/** « Question 3 sur 10 » et sa barre fine. */
export default function Avancement({ numero, total, droite }: { numero: number; total: number; droite?: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>
          Question {numero} sur {total}
        </span>
        {droite}
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-sm bg-gray-200" role="progressbar" aria-label="Avancement" aria-valuemin={0} aria-valuemax={total} aria-valuenow={numero}>
        <div className="h-full bg-primary-600 transition-[width] duration-300" style={{ width: `${(numero / total) * 100}%` }} />
      </div>
    </div>
  );
}
