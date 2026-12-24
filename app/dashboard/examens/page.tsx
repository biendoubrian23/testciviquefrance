'use client';

import { Loader2, Lock } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import AvantExamen from '@/components/examens/AvantExamen';
import CarreExamen from '@/components/examens/CarreExamen';
import ExamenFait from '@/components/examens/ExamenFait';
import OffreExamens from '@/components/examens/OffreExamens';
import TeteExamens from '@/components/examens/TeteExamens';
import { useExamens, type Examens } from '@/hooks/useExamens';
import { etatDesExamens, examenConseille } from '@/lib/examens';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';

/** Les trois chiffres du vrai examen. */
const REPERES = [
  [EXAMEN.questions, 'questions'],
  [EXAMEN.minutes, 'minutes'],
  [EXAMEN.seuil, 'à réussir'],
] as const;

export default function ExamensPage() {
  const { examens, erreur, recharger } = useExamens();

  return (
    <div className="mx-auto max-w-[90rem] space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Examens blancs</h1>
        <p className="mt-1 text-gray-600">Entraînez-vous comme le jour de l’examen.</p>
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
  const [fait, setFait] = useState<number | null>(null);
  const [offre, setOffre] = useState<{ numero: number | null } | null>(null);
  const etats = etatDesExamens(sessions);
  const gratuit = !droits.abonne && droits.disponibles === 0;
  const conseille = examenConseille(etats);
  const enCours = etats.find((e) => e.enCours);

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

  /** Un examen déjà fait montre d'abord son résultat ; tous les autres s'ouvrent. */
  const choisir = (numero: number) => {
    const examen = etats[numero - 1];
    if (examen.meilleur && !examen.enCours) setFait(numero);
    else toucher(numero);
  };

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[3fr_2fr] lg:gap-4">
        <TeteExamens
          droits={droits}
          enCours={enCours}
          conseille={conseille}
          mini={mini}
          onExamen={toucher}
          onOffre={() => {
            suivre('offre_clic', { source: 'examens' });
            setOffre({ numero: null });
          }}
        />
        <section className="carte flex flex-col p-5 sm:p-6">
          <h2 className="text-sm font-medium text-gray-600">Le vrai examen</h2>
          <dl className="my-auto flex divide-x divide-gray-200 pt-3">
            {REPERES.map(([nombre, quoi]) => (
              <div key={quoi} className="flex flex-1 flex-col-reverse px-3 first:pl-0 last:pr-0 sm:px-5">
                <dt className="mt-1.5 text-sm text-gray-600">{quoi}</dt>
                <dd className="text-4xl font-bold leading-none text-gray-900 lg:text-5xl">{nombre}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className="pt-2">
        <h2 className="text-lg font-bold text-gray-900">Les {etats.length} examens complets</h2>
        <ul className="mt-3 grid grid-cols-5 gap-2 sm:gap-3 xl:grid-cols-10">
          {etats.map((e) => (
            <CarreExamen
              key={e.numero}
              examen={e}
              ouvert={droits.disponibles > 0}
              conseille={!enCours && droits.disponibles > 0 && e.numero === conseille}
              onToucher={() => choisir(e.numero)}
            />
          ))}
        </ul>
        {gratuit && (
          <p className="mt-3 flex items-center gap-2 text-gray-600">
            <Lock aria-hidden="true" className="h-4 w-4 flex-none" />
            Jusqu’à 3 examens ouverts avec l’essai gratuit.
          </p>
        )}
      </section>

      {etats.some((e) => e.meilleur) && (
        <Link prefetch={false} href="/dashboard/resultats" className="inline-block py-1 text-sm font-medium text-primary-700 underline-offset-4 hover:underline">
          Voir tous mes résultats
        </Link>
      )}

      <ExamenFait
        examen={fait === null ? null : etats[fait - 1]}
        onFermer={() => setFait(null)}
        onRefaire={(numero) => {
          setFait(null);
          toucher(numero);
        }}
      />

      <AvantExamen numero={aConfirmer} disponibles={droits.disponibles} onFermer={() => setAConfirmer(null)} />
      <OffreExamens ouverte={offre !== null} onFermer={() => setOffre(null)} droits={droits} numero={offre?.numero ?? null} mini={mini} />
    </>
  );
}
