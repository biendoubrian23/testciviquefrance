import { redirect } from 'next/navigation';

/** Ancienne adresse de l'examen 4, gardée pour les favoris et l'historique. */
export default function AncienneAdresse() {
  redirect('/dashboard/examens/passer/4');
}
