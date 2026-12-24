import type { ReactNode } from 'react';
import { enCouleur } from '@/components/entrainement/CarresThemes';
import type { Categorie } from '@/lib/data/categories';
import { cn } from '@/lib/utils/cn';

type Props = {
  titre: string;
  texte?: string;
  /** La couleur d'un thème ; sans elle, bleu nuit. */
  categorie?: Categorie;
  /** Les boutons, blancs sur la couleur : `bouton-discret`. */
  children: ReactNode;
  className?: string;
};

/** Le bloc en couleur d'une page : où on en est, et une seule chose à faire. */
export default function BlocFort({ titre, texte, categorie, children, className }: Props) {
  return (
    <section
      className={cn('flex flex-col rounded-xl p-5 sm:p-6 lg:p-8', className)}
      style={categorie ? enCouleur(categorie) : { backgroundColor: '#172554', color: '#FFFFFF' }}
    >
      <h2 className="text-2xl font-bold leading-tight">{titre}</h2>
      {texte && <p className="mt-1 font-medium">{texte}</p>}
      <div className="mt-auto flex flex-col gap-1 pt-5 sm:flex-row sm:gap-2">{children}</div>
    </section>
  );
}
