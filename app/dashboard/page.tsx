'use client';

import Link from 'next/link';
import ReprendreEssai, { useEssaiInterrompu } from '@/components/offres/ReprendreEssai';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import CarresThemes from '@/components/entrainement/CarresThemes';
import ChiffresMembre from '@/components/entrainement/ChiffresMembre';
import ProchaineEtape from '@/components/entrainement/ProchaineEtape';
import ScoreMembre from '@/components/entrainement/ScoreMembre';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useChiffres } from '@/hooks/useChiffres';
import { useProgression } from '@/hooks/useProgression';
import { EXAMEN } from '@/lib/offres';
import { echeance, prochaineEtape, quizTermines } from '@/lib/parcours';
import { CATEGORIE_DU_THEME } from '@/lib/questions';
import { lireTest } from '@/lib/testGratuit';

const SEUIL_EXAMEN = `${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}`;

/** Le thème de sa première erreur au test gratuit, s'il est encore dans ce navigateur. */
function themeAReprendre(): string | undefined {
  const erreur = lireTest()?.reponses.find((r) => !r.juste);
  return erreur && CATEGORIE_DU_THEME[erreur.theme];
}

export default function DashboardPage() {
  const { profile } = useAuth();
  const { abonne } = useAcces();
  const { etats, erreur, reessayer } = useProgression();
  const chiffres = useChiffres();
  const interrompu = useEssaiInterrompu();
  const debute = etats !== null && quizTermines(etats) === 0;
  const date = echeance(profile);

  return (
    <div className="mx-auto max-w-[90rem]">
      <h1 className="text-2xl font-bold text-gray-900 lg:text-3xl">Bonjour{profile?.prenom ? ` ${profile.prenom}` : ''}</h1>
      <p className="mt-1 text-gray-600">{date ? `${date}. ` : ''}Il faut {SEUIL_EXAMEN} pour réussir{date ? '' : " l'examen"}.</p>

      {erreur ? (
        <div className="mt-5">
          <ErreurChargement onReessayer={reessayer} />
        </div>
      ) : (
        <>
          <div className="mt-5 grid gap-3 lg:grid-cols-[3fr_2fr] lg:gap-4">
            <ProchaineEtape
              etape={etats && prochaineEtape(etats, { prefere: debute ? themeAReprendre() : undefined })}
              charge={etats !== null}
              debute={debute}
              abonne={abonne}
            />
            <ScoreMembre etats={etats} chiffres={chiffres} debute={debute} abonne={abonne} proposer={!interrompu.formule} />
          </div>
          {interrompu.formule && <ReprendreEssai formule={interrompu.formule} onOublier={interrompu.oublier} className="mt-4" />}

          {etats && !debute && <ChiffresMembre etats={etats} chiffres={chiffres} />}

          <h2 className="mb-3 mt-7 text-lg font-bold text-gray-900">{debute ? 'Ou choisissez un thème' : 'Vos thèmes'}</h2>
          <CarresThemes etats={etats} serre />
        </>
      )}

      {etats && !debute && (
        <Link prefetch={false} href="/dashboard/resultats" className="mt-3 inline-block py-3 text-sm font-medium text-primary-700 underline-offset-4 hover:underline">
          Voir tous mes résultats
        </Link>
      )}
    </div>
  );
}
