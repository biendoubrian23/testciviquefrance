import type { Metadata } from 'next';
import { Suspense } from 'react';
import CadreAuth from '@/components/auth/CadreAuth';
import Reglages from './Reglages';

export const metadata: Metadata = { title: 'Vos rappels', robots: { index: false, follow: false } };

/** Où mènent les liens « Arrêter ces e-mails » et « Quel jour passez-vous l'examen ? » : tout se règle sans se connecter. */
export default function PageRappels() {
  return (
    <Suspense fallback={<CadreAuth titre="Vos rappels" />}>
      <Reglages />
    </Suspense>
  );
}
