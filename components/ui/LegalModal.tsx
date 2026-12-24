'use client';

import Modale from '@/components/ui/Modale';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  lastUpdate: string;
  sections: Array<{ title: string; content: string }>;
}

/** Un texte légal lu sur place, sans quitter l'inscription. */
export default function LegalModal({ isOpen, onClose, title, lastUpdate, sections }: LegalModalProps) {
  return (
    <Modale
      ouverte={isOpen}
      onFermer={onClose}
      titre={title}
      texte={`Mis à jour le ${lastUpdate}`}
      large
      pied={
        <button type="button" onClick={onClose} className="bouton-plein w-full sm:w-auto">
          Fermer
        </button>
      }
    >
      <div className="space-y-6">
        {sections.map((section) => (
          <section key={section.title}>
            <h3 className="font-bold text-gray-900">{section.title}</h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-gray-700">{avecGras(section.content)}</p>
          </section>
        ))}
      </div>
    </Modale>
  );
}

/** `**gras**` : la seule mise en forme des textes de `lib/data/legal-content.ts`. */
function avecGras(texte: string) {
  return texte.split('**').map((morceau, i) => (i % 2 ? <strong key={i}>{morceau}</strong> : morceau));
}
