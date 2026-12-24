'use client';

import { useEffect, useState } from 'react';
import { suivre } from '@/lib/mesure';
import { aujourdhui, lireRappels, reglerRappels } from '@/lib/rappels/client';
import type { Etat } from '@/lib/rappels/reglages';

/** Recevoir ou arrêter les rappels par e-mail, et donner sa date d'examen. */
export default function ReglageRappels() {
  const [etat, setEtat] = useState<Etat | null>(null);
  const [message, setMessage] = useState<{ texte: string; erreur?: true } | null>(null);

  useEffect(() => {
    lireRappels().then((e) => e && e !== 'inconnu' && setEtat(e));
  }, []);

  // Sans réponse du serveur, mieux vaut rien qu'un réglage faux.
  if (!etat) return null;

  const regler = async (demande: Parameters<typeof reglerRappels>[0], apres: Etat, texte: string) => {
    const avant = etat;
    setMessage(null);
    setEtat(apres);
    if (await reglerRappels(demande)) {
      setMessage({ texte });
      return;
    }
    setEtat(avant);
    setMessage({ texte: 'Le changement n’a pas marché. Réessayez.', erreur: true });
  };

  const basculer = (actif: boolean) => {
    suivre('rappels_reglage', { actif, source: 'parametres' });
    regler(
      actif ? { action: 'accepter', origine: 'parametres' } : { action: 'arreter' },
      { ...etat, actif },
      actif ? 'Vous recevrez nos questions et nos conseils.' : 'Vous ne recevrez plus de rappels.',
    );
  };

  return (
    <section className="carte mt-4 p-5">
      <h2 className="text-lg font-bold text-gray-900">Rappels par e-mail</h2>
      <label className="mt-3 flex cursor-pointer items-start gap-3 text-gray-700">
        <input type="checkbox" checked={etat.actif} onChange={(e) => basculer(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-primary-600" />
        Recevoir des questions d’examen, des conseils et nos offres jusqu’à l’examen
      </label>
      {etat.actif && (
        <label className="mt-4 block text-sm font-medium text-gray-700">
          Date de votre examen
          <input
            type="date"
            min={aujourdhui()}
            defaultValue={etat.examenLe ?? ''}
            onChange={(e) => {
              const examenLe = e.target.value;
              if (examenLe >= aujourdhui()) regler({ action: 'date', examenLe }, { ...etat, examenLe }, 'Votre date est enregistrée.');
            }}
            className="champ mt-1.5 max-w-xs font-normal"
          />
        </label>
      )}
      <p role="status" className={message?.erreur ? 'mt-3 text-sm font-medium text-red-700' : 'mt-3 text-sm font-medium text-green-700'}>
        {message?.texte}
      </p>
    </section>
  );
}
