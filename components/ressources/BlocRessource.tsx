'use client';

import Link from 'next/link';
import type { IdRessource } from '@/lib/contacts/ressources';
import { suivre } from '@/lib/mesure';
import { cn } from '@/lib/utils/cn';

const TEXTES: Record<IdRessource, { href: string; titre: string; texte: string; bouton: string; fond: string }> = {
  pdf: { href: '/examen-civique-pdf', titre: 'Les questions officielles, avec les réponses', texte: 'Un PDF gratuit à imprimer, selon votre démarche.', bouton: 'Recevoir le PDF', fond: 'bg-[#2563EB] text-white' },
  planning: { href: '/planning-revision-examen-civique', titre: 'Votre planning pour l’examen civique', texte: 'Votre date, vos minutes par jour : le programme s’affiche. Gratuit.', bouton: 'Faire mon planning', fond: 'bg-[#F59E0B] text-gray-900' },
  defi: { href: '/defi-7-jours', titre: 'Examen civique : le défi 7 jours', texte: 'Une question par jour, corrigée tout de suite. Gratuit, sans compte.', bouton: 'Répondre à la première', fond: 'bg-[#0F766E] text-white' },
};

/** Une ressource gratuite proposée ailleurs sur le site : un bandeau de couleur dans la page, jamais une fenêtre. */
export default function BlocRessource({ ressource, source, className }: { ressource: IdRessource; source: string; className?: string }) {
  const t = TEXTES[ressource];
  return (
    <aside data-ressource={ressource} className={cn('rounded-xl p-5 sm:flex sm:items-center sm:justify-between sm:gap-6', t.fond, className)}>
      <div>
        <p className="text-xl font-bold leading-tight">{t.titre}</p>
        <p className="mt-1">{t.texte}</p>
      </div>
      <Link
        prefetch={false}
        href={t.href}
        onClick={() => suivre('ressource_clic', { source, ressource }, true)}
        className="mt-4 flex min-h-[3rem] flex-none items-center justify-center rounded-lg bg-white px-5 font-semibold text-gray-900 no-underline hover:bg-gray-100 sm:mt-0"
      >
        {t.bouton}
      </Link>
    </aside>
  );
}
