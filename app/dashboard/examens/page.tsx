'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AvantExamen from '@/components/examens/AvantExamen';
import HistoriqueExamens from '@/components/examens/HistoriqueExamens';
import LigneExamen from '@/components/examens/LigneExamen';
import OffreExamens from '@/components/examens/OffreExamens';
import TeteExamens from '@/components/examens/TeteExamens';
import { useExamens, type Examens } from '@/hooks/useExamens';
import { etatDesExamens, examenConseille } from '@/lib/examens';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';

export default function ExamensPage() {
  const { examens, erreur, recharger } = useExamens();

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Examens blancs</h1>
        <p className="mt-1 text-gray-600">
          Comme le vrai : {EXAMEN.questions} questions, {EXAMEN.minutes} minutes, {EXAMEN.seuil}&nbsp;bonnes réponses pour réussir.
        </p>
      </div>
      {examens ? (
        <Contenu {...examens} />
      ) : erreur ? (
        <div role="alert" className="carte p-5">
          <p className="text-gray-900">Vos examens ne s’affichent pas. Vérifiez votre connexion.</p>
          <button type="button" onClick={recharger} className="bouton-plein mt-4">
            Réessayer
          </button>
        </div>
      ) : (
        <p role="status" className="flex items-center gap-2 py-10 text-gray-600">
          <Loader2 className="h-5 w-5 animate-spin" />
          Chargement
        </p>
      )}
    </div>
  );
}

function Contenu({ droits, sessions, mini }: Examens) {
  const router = useRouter();
  const [aConfirmer, setAConfirmer] = useState<number | null>(null);
  const [offre, setOffre] = useState<{ numero: number | null } | null>(null);
  const etats = etatDesExamens(sessions);
  const gratuit = !droits.abonne && droits.disponibles === 0;

  const toucher = (numero: number) => {
    if (etats[numero - 1].enCours) {
      router.push(`/dashboard/examens/passer/${numero}`);
    } else if (droits.disponibles > 0) {
      setAConfirmer(numero);
    } else {
      suivre('examen_bloque', { numero });
      setOffre({ numero });
    }
  };

  return (
    <>
      <TeteExamens
        droits={droits}
        enCours={etats.find((e) => e.enCours)}
        conseille={examenConseille(etats)}
        mini={mini}
        onExamen={toucher}
        onOffre={() => {
          suivre('offre_clic', { source: 'examens' });
          setOffre({ numero: null });
        }}
      />

      <section>
        <h2 className="text-lg font-bold text-gray-900">Les {etats.length} examens complets</h2>
        {gratuit && <p className="mt-0.5 text-gray-600">Compris dans l’essai gratuit : 3 par semaine avec Premium, 1 avec Standard.</p>}
        <ul className="carte mt-3 divide-y divide-gray-200 overflow-hidden">
          {etats.map((e) => (
            <LigneExamen key={e.numero} examen={e} ouvert={droits.disponibles > 0} onToucher={() => toucher(e.numero)} />
          ))}
        </ul>
      </section>

      <HistoriqueExamens sessions={sessions} />

      <AvantExamen numero={aConfirmer} disponibles={droits.disponibles} onFermer={() => setAConfirmer(null)} />
      <OffreExamens ouverte={offre !== null} onFermer={() => setOffre(null)} droits={droits} numero={offre?.numero ?? null} mini={mini} />
    </>
  );
}
