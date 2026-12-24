'use client';

import { suivre } from '@/lib/mesure';

const LIEN = 'https://www.testciviquefrance.fr/test-gratuit?c=partage&m=ami&e=resultat';

/** Envoyer le test à un proche : le menu de partage du téléphone, sinon WhatsApp. Sans score : il a réussi l'examen. */
export default function Partager({ score, total }: { score?: number; total?: number }) {
  const texte = score === undefined ? "J'ai réussi l'examen civique. Voici un test gratuit pour te préparer." : `J'ai eu ${score} sur ${total} au test civique. Et toi ?`;
  const envoyer = async () => {
    suivre('test_partage', { score });
    if (navigator.share) {
      // Fermer le menu sans rien envoyer lève une erreur : rien à dire.
      await navigator.share({ text: texte, url: LIEN }).catch(() => {});
      return;
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${texte} ${LIEN}`)}`, '_blank', 'noopener');
  };
  return (
    <button type="button" onClick={envoyer} className="w-full py-2 font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900">
      {score === undefined ? 'Lui envoyer le test gratuit' : 'Envoyer ce test à un proche'}
    </button>
  );
}
