'use client';

import Link from 'next/link';
import RappelEssai from '@/components/offres/RappelEssai';
import ReprendreEssai, { useEssaiInterrompu } from '@/components/offres/ReprendreEssai';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import LignesThemes from '@/components/entrainement/LignesThemes';
import ProchaineEtape from '@/components/entrainement/ProchaineEtape';
import ReperesMembre from '@/components/entrainement/ReperesMembre';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useProgression } from '@/hooks/useProgression';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { echeance, prochaineEtape, quizTermines } from '@/lib/parcours';
import { estReussi, SEUIL, type EtatTheme } from '@/lib/progression';
import { CATEGORIE_DU_THEME } from '@/lib/questions';
import { lireTest } from '@/lib/testGratuit';

const SEUIL_EXAMEN = `${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}`;

/** Le thème de sa première erreur au test gratuit, s'il est encore dans ce navigateur. */
function themeAReprendre(): string | undefined {
  const erreur = lireTest()?.reponses.find((r) => !r.juste);
  return erreur && CATEGORIE_DU_THEME[erreur.theme];
}

/** L'essai proposé à partir de son meilleur score, rapporté à ce que demande l'examen. */
function motifEssai(etats: Record<string, EtatTheme>): { titre: string; texte: string } {
  const faits = Object.values(etats).flatMap((e) => e.niveaux.flatMap((n) => (n.meilleur ? [{ niveau: n.niveau, ...n.meilleur }] : [])));
  const { niveau, score, total } = faits.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a));
  const echec = `Si vous échouez, vous repayez ${PRIX_PASSAGE}.`;
  return estReussi(score, total)
    ? { titre: `${score} sur ${total} au niveau ${niveau}. Et à l'examen\u00a0?`, texte: `Il faudra ${SEUIL_EXAMEN}, sur cinq thèmes à la fois. ${echec}` }
    : { titre: `Votre meilleur score est ${score} sur ${total}. Il faut\u00a0${Math.ceil(total * SEUIL)}.`, texte: `L'examen demande ${SEUIL_EXAMEN}. ${echec}` };
}

export default function DashboardPage() {
  const { profile } = useAuth();
  const { abonne } = useAcces();
  const { etats, erreur, reessayer } = useProgression();
  const interrompu = useEssaiInterrompu();
  const debute = etats !== null && quizTermines(etats) === 0;
  const date = echeance(profile);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Bonjour{profile?.prenom ? ` ${profile.prenom}` : ''}</h1>
      <p className="mt-1 text-gray-600">{date ? `${date}. ` : ''}Il faut {SEUIL_EXAMEN} pour réussir{date ? '' : " l'examen"}.</p>

      {erreur ? (
        <div className="mt-5">
          <ErreurChargement onReessayer={reessayer} />
        </div>
      ) : (
        <>
          <ProchaineEtape
            etape={etats && prochaineEtape(etats, { prefere: debute ? themeAReprendre() : undefined })}
            charge={etats !== null}
            debute={debute}
            abonne={abonne}
          />
          {interrompu.formule && <ReprendreEssai formule={interrompu.formule} onOublier={interrompu.oublier} className="mt-4" />}

          <h2 className="mb-3 mt-8 text-lg font-bold text-gray-900">{debute ? 'Ou choisissez un thème' : 'Vos thèmes'}</h2>
          <LignesThemes etats={etats} />

          {etats && !debute && (
            <>
              {!interrompu.formule && <RappelEssai source="tableau" {...motifEssai(etats)} className="mt-6" />}
              <ReperesMembre etats={etats} />
            </>
          )}
        </>
      )}

      {etats && !debute && (
        <Link prefetch={false} href="/dashboard/resultats" className="mt-1 inline-block py-3 text-sm font-medium text-primary-700 underline-offset-4 hover:underline">
          Voir tous mes résultats
        </Link>
      )}
    </div>
  );
}
