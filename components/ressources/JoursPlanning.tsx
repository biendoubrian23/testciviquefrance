import { CATEGORIE_DU_THEME } from '@/lib/questions';
import { trouverCategorie } from '@/lib/data/categories';
import { jourCourt } from '@/lib/contacts/dates';
import { direJour, type JourPlanning } from '@/lib/contacts/planning';

/** La couleur du jour : celle du thème, ou une couleur franche pour les jours sans thème. */
function couleurs(j: JourPlanning): { backgroundColor: string; color: string } {
  const c = j.blocs[0] && trouverCategorie(CATEGORIE_DU_THEME[j.blocs[0].theme]);
  if (c) return { backgroundColor: c.couleur, color: c.encre };
  return j.type === 'examen' ? { backgroundColor: '#15803d', color: '#ffffff' } : j.type === 'veille' ? { backgroundColor: '#e5e7eb', color: '#111827' } : { backgroundColor: '#1f2937', color: '#ffffff' };
}

/** Un jour du planning : un carré de couleur, ce qu'il y a à faire, et le temps. */
export default function LigneJour({ jour: j, enfant }: { jour: JourPlanning; enfant?: React.ReactNode }) {
  const { titre, texte } = direJour(j);
  const [nom, numero, mois] = jourCourt(j.jour).split(' ');
  return (
    <div className="flex items-center gap-3 py-2.5">
      <div className="flex h-14 w-14 flex-none flex-col items-center justify-center rounded-lg leading-none print:border print:border-gray-400" style={couleurs(j)}>
        <span className="text-lg font-bold">{numero}</span>
        <span className="mt-1 text-xs font-medium">{mois}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-gray-900">
          <span className="sr-only">{nom} </span>
          {titre}
        </p>
        <p className="text-sm leading-5 text-gray-600">{texte}</p>
      </div>
      <p className="flex-none text-sm font-semibold text-gray-700">{j.minutes}&nbsp;min</p>
      {enfant}
    </div>
  );
}
