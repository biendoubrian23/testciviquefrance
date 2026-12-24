'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { suivre } from '@/lib/mesure';
import { ESSAI, ESSAI_BOUTON, FORMULES, conditions, type FormuleId } from '@/lib/offres';
import { cn } from '@/lib/utils/cn';

const ORDRE: FormuleId[] = ['premium', 'standard', 'examen'];

/**
 * Les formules pour un visiteur : il crée d'abord son compte, le choix se fait
 * ensuite (`ChoixOffre`). Un membre déjà connecté va droit à ses offres.
 */
export default function Formules({ source }: { source: string }) {
  const { user } = useAuth();
  const bloc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bloc.current) return;
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return;
        suivre('offre_vue', { source });
        observateur.disconnect();
      },
      { threshold: 0.2 },
    );
    observateur.observe(bloc.current);
    return () => observateur.disconnect();
  }, [source]);

  return (
    <div ref={bloc} className="grid gap-4 lg:grid-cols-3">
      {ORDRE.map((id) => {
        const f = FORMULES[id];
        const premier = id === 'premium';
        return (
          <div key={id} className={cn('carte flex flex-col p-5 lg:p-6', premier && 'border-primary-600')}>
            <h3 className="flex items-baseline justify-between gap-3 font-semibold text-gray-900">
              {f.nom}
              {f.badge && <span className="text-sm text-primary-700">{f.badge}</span>}
            </h3>
            <p className="mt-3 text-2xl font-bold text-gray-900">{f.essai ? ESSAI : f.prix}</p>
            <p className="mt-1 text-gray-600">{f.accroche}</p>
            <div className="mt-auto pt-5">
              <Link
                prefetch={false}
                href={user ? '/dashboard/credits' : '/signup'}
                onClick={() => suivre('offre_clic', { source, plan: id })}
                className={cn('w-full', premier ? 'bouton-plein' : 'bouton-discret')}
              >
                {f.essai ? ESSAI_BOUTON : 'Prendre 2 examens blancs'}
              </Link>
              <p className="mt-2 text-sm text-gray-600">{conditions(id)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
