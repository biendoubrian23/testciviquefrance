import Link from 'next/link';
import type { IdRessource } from '@/lib/contacts/ressources';
import { cn } from '@/lib/utils/cn';

/** Un chiffre, une couleur, une phrase : les mêmes carrés partout. */
const CARRES: Record<IdRessource, { href: string; chiffre: string; nom: string; texte: string; fond: string; encre: string }> = {
  pdf: { href: '/examen-civique-pdf', chiffre: '257', nom: 'Le PDF des questions officielles', texte: 'Jusqu’à 257 questions selon votre démarche, chacune avec sa réponse', fond: '#2563EB', encre: '#ffffff' },
  planning: { href: '/planning-revision-examen-civique', chiffre: '10 min', nom: 'Le planning de révision', texte: 'Quoi apprendre chaque jour, jusqu’à votre examen', fond: '#F59E0B', encre: '#111827' },
  defi: { href: '/defi-7-jours', chiffre: '7 jours', nom: 'Le défi', texte: 'Une question par jour, corrigée tout de suite', fond: '#0F766E', encre: '#ffffff' },
};

export default function CarresRessources({ sauf, grand = false }: { sauf?: IdRessource; grand?: boolean }) {
  const liste = (Object.keys(CARRES) as IdRessource[]).filter((id) => id !== sauf);
  return (
    <ul className={cn('grid gap-3 sm:gap-4', liste.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2')}>
      {liste.map((id) => {
        const c = CARRES[id];
        return (
          <li key={id}>
            <Link
              prefetch={false}
              href={c.href}
              style={{ backgroundColor: c.fond, color: c.encre }}
              className={cn('flex h-full flex-col rounded-xl p-5 transition-[filter] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900', grand && 'min-h-[13rem] sm:p-6 md:min-h-[17rem]')}
            >
              <span className={cn('font-bold leading-none', grand ? 'text-5xl lg:text-6xl' : 'text-4xl')}>{c.chiffre}</span>
              <span className="mt-auto pt-6 text-xl font-bold leading-tight">{c.nom}</span>
              <span className="mt-1.5">{c.texte}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
