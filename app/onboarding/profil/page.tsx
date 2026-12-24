'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import Avancement from '@/components/questions/Avancement';
import { useAuth } from '@/contexts/AuthContext';
import { suivre } from '@/lib/mesure';
import { cn } from '@/lib/utils/cn';
import { insecable } from '@/lib/utils/typo';
import { enregistrerProfil } from '../_accueil/base';
import { Attente, Cadre } from '../_accueil/Cadre';
import { lireFil, noterFil, type Demarche, type Echeance } from '../_accueil/memoire';
import { useAccueil } from '../_accueil/useAccueil';

const ECHEANCES: { valeur: Echeance; texte: string }[] = [
  { valeur: 'urgent', texte: 'Dans moins d’un mois' },
  { valeur: 'soon', texte: 'Dans 1 à 3 mois' },
  { valeur: 'relaxed', texte: 'Dans plus de 3 mois' },
  { valeur: 'no_date', texte: 'Je n’ai pas encore de date' },
  { valeur: 'exploration', texte: 'Je veux juste me tester' },
];

const DEMARCHES: { valeur: Demarche; texte: string }[] = [
  { valeur: 'naturalization', texte: 'La naturalisation' },
  { valeur: 'residence_permit', texte: 'Une carte de séjour pluriannuelle' },
  { valeur: 'resident_card', texte: 'Une carte de résident' },
  { valeur: 'other', texte: 'Autre, ou je ne sais pas' },
];

/** Le temps de voir son choix se marquer avant l'écran suivant. */
const PAUSE = 180;

export default function OnboardingProfilPage() {
  return (
    <Suspense fallback={<Attente />}>
      <Profil />
    </Suspense>
  );
}

function Profil() {
  const router = useRouter();
  const { compte } = useAccueil();
  const { refreshProfile } = useAuth();
  // Le numéro est dans l'adresse : le bouton retour du téléphone revient à la question d'avant.
  const deuxieme = useSearchParams().get('q') === '2';

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [deuxieme]);

  if (!compte) return <Attente />;
  const fil = lireFil(compte);

  const versLaDeuxieme = () => window.history.pushState(null, '', '/onboarding/profil?q=2');
  const finir = async (demarche?: Demarche) => {
    router.push('/onboarding/offres');
    await enregistrerProfil(compte, { ...(demarche && { procedure_type: demarche }), profile_completed_at: new Date().toISOString() });
    // Le reste du site lit l'échéance dans le profil déjà chargé (`useAcces().presse`).
    await refreshProfile();
  };

  return (
    <Cadre>
      {deuxieme ? (
        <Question
          key="demarche"
          numero={2}
          titre="Pour quelle démarche ?"
          choix={DEMARCHES}
          actuel={fil?.demarche}
          onChoisir={(demarche) => {
            suivre('accueil_profil', { question: 'demarche', reponse: demarche });
            noterFil(compte, { demarche });
            finir(demarche);
          }}
          onPasser={() => {
            suivre('accueil_profil', { question: 'demarche', reponse: 'passe' });
            finir();
          }}
        />
      ) : (
        <Question
          key="echeance"
          numero={1}
          titre="Quand passez-vous l’examen ?"
          choix={ECHEANCES}
          actuel={fil?.echeance}
          onChoisir={(echeance) => {
            suivre('accueil_profil', { question: 'echeance', reponse: echeance });
            noterFil(compte, { echeance });
            enregistrerProfil(compte, { test_deadline: echeance });
            versLaDeuxieme();
          }}
          onPasser={() => {
            suivre('accueil_profil', { question: 'echeance', reponse: 'passe' });
            versLaDeuxieme();
          }}
        />
      )}
    </Cadre>
  );
}

type QuestionProps<T extends string> = {
  numero: 1 | 2;
  titre: string;
  choix: { valeur: T; texte: string }[];
  actuel?: T;
  onChoisir: (valeur: T) => void;
  onPasser: () => void;
};

/** Un appui choisit et passe à la suite. */
function Question<T extends string>({ numero, titre, choix, actuel, onChoisir, onPasser }: QuestionProps<T>) {
  const [touche, setTouche] = useState<T | null>(null);
  const marque = touche ?? actuel;
  return (
    <>
      <Avancement
        numero={numero}
        total={2}
        droite={
          <button type="button" onClick={onPasser} disabled={touche !== null} className="-my-2 -mr-3 px-3 py-2.5 font-semibold text-gray-600 hover:text-gray-900">
            Passer
          </button>
        }
      />
      <h1 className="mt-6 text-2xl font-bold text-gray-900">{insecable(titre)}</h1>
      <div className="mb-6 mt-5 space-y-2.5">
        {choix.map(({ valeur, texte }) => (
          <button
            key={valeur}
            type="button"
            aria-pressed={marque === valeur}
            disabled={touche !== null}
            onClick={() => {
              setTouche(valeur);
              setTimeout(() => onChoisir(valeur), PAUSE);
            }}
            className={cn(
              'block w-full rounded-lg border bg-white px-4 py-4 text-left text-base text-gray-900 transition-colors',
              marque === valeur ? 'border-primary-600 bg-primary-50 ring-1 ring-primary-600' : 'border-gray-300 hover:border-gray-500',
            )}
          >
            {texte}
          </button>
        ))}
      </div>
    </>
  );
}
