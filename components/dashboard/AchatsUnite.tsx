'use client';

import { Loader2 } from 'lucide-react';
import { useAchat } from '@/hooks/useAchat';
import { nombreDeFiches, THEMES_FICHES, THEMES_PACK_2 } from '@/lib/data/fiches';
import { NOM_THEME } from '@/lib/questions';
import { STRIPE_PLANS, type PlanType } from '@/lib/stripe/plans';

export type Article = { plan: PlanType; nom: string; detail: string; acquis: boolean };

/** Les deux packs de fiches. Qui a les cinq thèmes ne voit plus le petit pack. */
export function packsDeFiches({ deux, cinq }: { deux: boolean; cinq: boolean }): Article[] {
  const complet: Article = {
    plan: 'flashcards5Themes',
    nom: `${nombreDeFiches(THEMES_FICHES)} fiches de révision`,
    detail: `Les ${THEMES_FICHES.length} thèmes de l’examen`,
    acquis: cinq,
  };
  if (cinq) return [complet];
  return [
    complet,
    {
      plan: 'flashcards2Themes',
      nom: `${nombreDeFiches(THEMES_PACK_2)} fiches de révision`,
      detail: THEMES_PACK_2.map((t) => NOM_THEME[t]).join(', '),
      acquis: deux,
    },
  ];
}

const prix = (plan: PlanType) => STRIPE_PLANS[plan].price.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

/** Les achats uniques, en liste : le prix est dans le bouton. */
export default function AchatsUnite({ articles, source }: { articles: Article[]; source: string }) {
  const { acheter, enCours, erreur } = useAchat(source);
  return (
    <>
      <ul className="carte divide-y divide-gray-200">
        {articles.map(({ plan, nom, detail, acquis }) => (
          <li key={plan} className="flex items-center gap-3 p-4">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-gray-900">{nom}</p>
              <p className="text-sm text-gray-600">{detail}</p>
            </div>
            {acquis ? (
              <p className="flex-none text-sm font-medium text-gray-600">Acheté</p>
            ) : (
              <button
                type="button"
                onClick={() => acheter(plan)}
                disabled={enCours !== null}
                aria-label={`Acheter ${nom}, ${prix(plan)}`}
                className="bouton-discret flex-none px-4 text-sm"
              >
                {enCours === plan && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                Acheter {prix(plan)}
              </button>
            )}
          </li>
        ))}
      </ul>
      {erreur && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          {erreur}
        </p>
      )}
    </>
  );
}
