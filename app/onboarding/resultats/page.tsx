'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef } from 'react';
import Corrections from '@/components/questions/Corrections';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import { attribuerTest } from '@/lib/accueil';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';
import { estReussi } from '@/lib/progression';
import { enregistrerTest } from '../_accueil/base';
import { Attente, BarreAction, Cadre } from '../_accueil/Cadre';
import { noterFil } from '../_accueil/memoire';
import { useAccueil, useTest } from '../_accueil/useAccueil';

export default function OnboardingResultatsPage() {
  const router = useRouter();
  const { compte } = useAccueil();
  const { pret, test, questions } = useTest(compte);

  useEffect(() => {
    if (pret && !test) router.replace(`/onboarding/quiz${window.location.search}`);
  }, [pret, test, router]);

  const note = useRef(false);
  useEffect(() => {
    if (!compte || !test || note.current) return;
    note.current = true;
    suivre('accueil_resultat', { score: test.score, total: test.total });
    noterFil(compte, { test });
    attribuerTest(compte, test);
    enregistrerTest(compte, test, questions);
  }, [compte, test, questions]);

  const erreurs = useMemo(() => {
    const parId = new Map(questions.map((q) => [q.id, q]));
    return (test?.reponses ?? []).flatMap((r) => {
      const question = parId.get(r.id);
      return question && !r.juste ? [{ question, choix: r.choix }] : [];
    });
  }, [test, questions]);

  if (!compte || !test) return <Attente />;

  return (
    <Cadre>
      <h1 className="mb-3 text-xl font-bold text-gray-900">Votre résultat</h1>
      <ScoreSeuil score={test.score} total={test.total} />
      <p className="mt-4 text-gray-700">{verdict(test.score, test.total)}</p>

      {erreurs.length > 0 && (
        <section className="mb-6 mt-6 border-t border-gray-200 pt-6">
          <h2 className="mb-4 text-lg font-bold text-gray-900">{erreurs.length > 1 ? `Vos ${erreurs.length} erreurs, corrigées` : 'Votre erreur, corrigée'}</h2>
          <Corrections erreurs={erreurs} />
        </section>
      )}

      <BarreAction>
        <Link href="/onboarding/profil" className="bouton-plein w-full py-3.5 text-base">
          Préparer mon plan
        </Link>
      </BarreAction>
    </Cadre>
  );
}

/** Son score rapporté au vrai examen. Un très petit score n'est jamais converti : ça n'apprend rien et ça décourage. */
function verdict(score: number, total: number): string {
  const { seuil, questions } = EXAMEN;
  if (estReussi(score, total)) return `Vous avez le niveau demandé. L’examen compte ${questions} questions : il faut tenir ce score jusqu’au bout.`;
  if (score / total < 0.3) return `Ces questions s’apprennent. Le jour de l’examen, il faut ${seuil} bonnes réponses sur ${questions}.`;
  return `À ce rythme, vous auriez environ ${Math.round((score / total) * questions)} sur ${questions} à l’examen. Il en faut ${seuil}.`;
}
