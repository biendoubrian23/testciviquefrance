import Link from 'next/link';
import Modale from '@/components/ui/Modale';
import type { EtatExamen } from '@/lib/examens';
import { EXAMEN } from '@/lib/offres';

type Props = {
  /** L'examen déjà fait qu'on vient de toucher, ou `null` : fenêtre fermée. */
  examen: EtatExamen | null;
  onFermer: () => void;
  onRefaire: (numero: number) => void;
};

/** Un examen déjà fait : relire ses corrections, ou le refaire. */
export default function ExamenFait({ examen, onFermer, onRefaire }: Props) {
  const m = examen?.meilleur;
  if (!examen || !m) return null;
  return (
    <Modale
      ouverte
      onFermer={onFermer}
      titre={`Examen ${examen.numero}\u00a0: ${m.score} sur ${m.total}`}
      texte={m.reussi ? 'Réussi. Refaites-le pour garder ce niveau.' : `Il faut ${Math.ceil(m.total * EXAMEN.ratio)} bonnes réponses. Relisez vos erreurs, puis refaites-le.`}
      pied={
        <div className="flex flex-col gap-2">
          <Link prefetch={false} href={`/dashboard/examens/${m.id}`} className="bouton-plein w-full py-3.5 text-base">
            Voir mes corrections
          </Link>
          <button type="button" onClick={() => onRefaire(examen.numero)} className="bouton-discret w-full py-3.5 text-base">
            Refaire cet examen
          </button>
        </div>
      }
    />
  );
}
