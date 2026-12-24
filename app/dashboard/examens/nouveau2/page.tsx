import { redirect } from 'next/navigation';

/** Ancienne adresse de l'examen 2, gardée pour les favoris et l'historique. */
export default function AncienneAdresse() {
  redirect('/dashboard/examens/passer/2');
}
