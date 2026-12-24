'use client';

import { Check, Loader2 } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useAcces } from '@/hooks/useAcces';
import { useAchat } from '@/hooks/useAchat';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI, ESSAI_BOUTON, FORMULES, INCLUS, type FormuleId } from '@/lib/offres';
import { cn } from '@/lib/utils/cn';

type Props = {
  /** L'endroit du site, pour la mesure : `onboarding`, `examens`, `fin-niveau`… */
  source: string;
  /** Sans la liste « ce qui est compris » : dans une fenêtre courte. */
  court?: boolean;
  /**
   * Dans une fenêtre : le bouton et sa condition restent collés en bas, visibles
   * sans défiler même sur un petit téléphone. `sousBouton` suit le bouton.
   * « page » : la même chose dans une page sans barre du bas, sur téléphone seulement.
   */
  colle?: boolean | 'page';
  sousBouton?: ReactNode;
  className?: string;
};

/**
 * Le choix de la formule, le même partout. L'essai est en avant, le prix est
 * écrit à côté de chaque formule et sous le bouton : personne ne découvre un
 * montant chez Stripe.
 */
export default function ChoixOffre({ source, court = false, colle = false, sousBouton, className }: Props) {
  const { formule: actuelle } = useAcces();
  const { acheter, enCours, erreur, revenu } = useAchat(source);
  const proposees: FormuleId[] =
    actuelle === 'premium' ? ['examen'] : actuelle === 'standard' ? ['premium', 'examen'] : ['premium', 'standard', 'examen'];
  const [choisie, setChoisie] = useState<FormuleId | null>(null);
  const choix = choisie && proposees.includes(choisie) ? choisie : proposees[0];
  const formule = FORMULES[choix];

  useEffect(() => {
    suivre('offre_vue', { source, formule_actuelle: actuelle });
  }, [source, actuelle]);

  return (
    <div className={className}>
      <div role="radiogroup" aria-label="Choisir une formule" className="space-y-2">
        {proposees.map((id) => {
          const f = FORMULES[id];
          const actif = id === choix;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={actif}
              onClick={() => {
                setChoisie(id);
                suivre('offre_choisie', { source, plan: id });
              }}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg border bg-white px-3 py-3 text-left sm:px-4 transition-colors',
                actif ? 'border-primary-600 ring-1 ring-inset ring-primary-600' : 'border-gray-300 hover:border-gray-400',
              )}
            >
              <span
                aria-hidden="true"
                className={cn('flex h-5 w-5 flex-none items-center justify-center rounded-full border', actif ? 'border-primary-600 bg-primary-600' : 'border-gray-400')}
              >
                {actif && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 font-semibold text-gray-900">
                  {f.nom}
                  {f.badge && actuelle === 'gratuit' && <span className="text-xs font-semibold text-primary-700">{f.badge}</span>}
                </span>
                <span className="block text-sm text-gray-600">{f.accroche}</span>
              </span>
              <span className="flex-none text-right">
                <span className="block text-sm font-semibold text-gray-900">{f.essai ? ESSAI : f.prix}</span>
                <span className="block text-xs text-gray-500">{f.essai ? `puis ${f.prix}/semaine` : f.periode}</span>
              </span>
            </button>
          );
        })}
      </div>

      {!court && formule.essai && (
        <ul className="mt-4 space-y-2 text-sm text-gray-700">
          {INCLUS.map((x) => (
            <li key={x} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 flex-none text-gray-900" />
              {x}
            </li>
          ))}
        </ul>
      )}

      <div
        className={cn(
          colle ? 'sticky mt-4 border-t border-gray-200 bg-white px-5 pb-[max(1rem,env(safe-area-inset-bottom))]' : 'mt-5',
          colle === true && '-bottom-5 -mx-5 -mb-5 pt-4',
          colle === 'page' && 'bottom-[var(--bande-cookies,0px)] -mx-5 pt-3 lg:static lg:mx-0 lg:mt-5 lg:border-0 lg:p-0',
        )}
      >
        <button type="button" onClick={() => acheter(choix)} disabled={enCours !== null} className="bouton-plein w-full py-3.5 text-base">
          {enCours && <Loader2 className="h-5 w-5 animate-spin" />}
          {formule.essai ? ESSAI_BOUTON : `Prendre mes 2 examens blancs`}
        </button>
        <p className="mt-2 text-center text-sm text-gray-600">
          {revenu && 'Rien n’a été prélevé. '}
          {conditions(choix)}
        </p>
        {erreur && (
          <p role="alert" className="mt-3 text-center text-sm font-medium text-red-700">
            {erreur}
          </p>
        )}
        {!colle && <p className="mt-1 text-center text-sm text-gray-600">Paiement sécurisé par Stripe.</p>}
        {sousBouton}
      </div>
    </div>
  );
}
