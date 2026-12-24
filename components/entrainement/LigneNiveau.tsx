import { Check, Lock } from 'lucide-react';
import Link from 'next/link';
import { lienQuiz } from '@/lib/parcours';
import type { EtatNiveau } from '@/lib/progression';
import { titreDuNiveau } from '@/lib/questions/programme';
import { cn } from '@/lib/utils/cn';

type Props = {
  categorieId: string;
  etat: EtatNiveau;
  /** Le niveau à faire maintenant : le seul bouton plein de la liste. */
  aFaire: boolean;
  /** Réservé aux abonnés : la ligne ouvre l'offre. */
  reserve: boolean;
  /** Le premier niveau réservé quand tout le gratuit est réussi : le bouton plein propose l'essai. */
  proposerEssai: boolean;
  onReserve: () => void;
};

/** Un niveau sur une ligne : numéro, titre, meilleur score, et ce qu'on peut faire. */
export default function LigneNiveau({ categorieId, etat, aFaire, reserve, proposerEssai, onReserve }: Props) {
  const { niveau, meilleur, reussi, ouvert } = etat;
  const accessible = ouvert || reserve;
  const score = meilleur && (
    <>
      <span className="sr-only">Meilleur score : </span>
      {meilleur.score} sur {meilleur.total}
    </>
  );
  const contenu = (
    <>
      <span className="w-5 flex-none text-sm text-gray-500">{niveau}</span>
      <span className={cn('min-w-0 flex-1 font-medium', accessible ? 'text-gray-900' : 'text-gray-500')}>
        {titreDuNiveau(categorieId, niveau)}
        {/* À côté du bouton « Refaire », le score passe sous le titre : tout tient sur un téléphone. */}
        {aFaire && meilleur && <span className="block text-sm font-normal text-gray-600">{score}</span>}
      </span>
      {!aFaire && meilleur && <span className="flex-none text-sm text-gray-600">{score}</span>}
      {reussi && <Check className="h-5 w-5 flex-none text-green-700" aria-label="Réussi" />}
      {(aFaire || proposerEssai) && (
        <span className="bouton-plein min-h-0 flex-none px-3 py-1.5 text-sm">{proposerEssai ? 'Essai gratuit' : meilleur ? 'Refaire' : 'Commencer'}</span>
      )}
      {!ouvert && !proposerEssai && <Lock className="h-4 w-4 flex-none text-gray-400" aria-label={reserve ? 'Réservé aux abonnés' : 'Réussissez le niveau précédent'} />}
    </>
  );
  const ligne = 'flex min-h-12 w-full items-center gap-3 px-4 py-2 text-left';

  if (ouvert) {
    return (
      <Link prefetch={false} href={lienQuiz(categorieId, niveau)} className={cn(ligne, 'transition-colors hover:bg-gray-50')}>
        {contenu}
      </Link>
    );
  }
  if (reserve) {
    return (
      <button type="button" onClick={onReserve} className={cn(ligne, 'transition-colors hover:bg-gray-50')}>
        {contenu}
      </button>
    );
  }
  return <div className={ligne}>{contenu}</div>;
}
