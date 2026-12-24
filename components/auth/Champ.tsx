'use client';

import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

type Props = ComponentProps<'input'> & {
  libelle: string;
  /** Écrite en rouge sous le champ. Ne la donne qu'à l'envoi ou en quittant le champ, jamais pendant la frappe. */
  erreur?: string | null;
  aide?: string;
  apres?: ReactNode;
};

export function Champ({ libelle, erreur, aide, apres, className, ...champ }: Props) {
  const id = useId();
  const note = erreur || aide;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-gray-900">
        {libelle}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={erreur ? true : undefined}
          aria-describedby={note ? `${id}-note` : undefined}
          className={cn('champ', erreur && 'border-red-700', className)}
          {...champ}
        />
        {apres}
      </div>
      {note && (
        <p id={`${id}-note`} role={erreur ? 'alert' : undefined} className={cn('mt-1.5 text-sm', erreur ? 'text-red-700' : 'text-gray-600')}>
          {note}
        </p>
      )}
    </div>
  );
}

export function ChampMotDePasse(props: Omit<Props, 'type' | 'apres'>) {
  const [visible, setVisible] = useState(false);
  return (
    <Champ
      {...props}
      type={visible ? 'text' : 'password'}
      autoCapitalize="none"
      autoCorrect="off"
      spellCheck={false}
      className="pr-24"
      apres={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
          className="absolute inset-y-0 right-0 px-3.5 text-sm font-semibold text-gray-600 hover:text-gray-900"
        >
          {visible ? 'Masquer' : 'Afficher'}
        </button>
      }
    />
  );
}
