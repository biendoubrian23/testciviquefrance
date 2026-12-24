'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import Epreuve from '@/components/examens/Epreuve';
import TitreEpreuve from '@/components/examens/TitreEpreuve';
import { useAuth } from '@/contexts/AuthContext';
import { useSupabase } from '@/hooks/useSupabase';
import { compterJustes, DUREE_EXAMEN, garderCopie, ouvrirCopie, rendreCopie, type Copie, type EtatEpreuve } from '@/lib/examens';
import { suivre } from '@/lib/mesure';
import { EXAMEN } from '@/lib/offres';
import { NB_EXAMENS } from '@/lib/questions';

/**
 * L'examen blanc en cours. La page ne crée jamais d'examen : sans copie déjà
 * ouverte (`AvantExamen`), elle renvoie à la liste.
 */
export default function PasserExamenPage() {
  const numero = Number(useParams<{ numero: string }>().numero);
  const router = useRouter();
  const { user } = useAuth();
  const userId = user?.id;
  const supabase = useSupabase();
  const [copie, setCopie] = useState<Copie | null>(null);
  const [erreur, setErreur] = useState(false);
  const [essai, setEssai] = useState(0);
  /** La copie rendue, gardée ici tant que son résultat n'est pas enregistré. */
  const [rendue, setRendue] = useState<EtatEpreuve | null>(null);
  const [envoiRate, setEnvoiRate] = useState(false);
  const ouverte = useRef('');

  useEffect(() => {
    if (!userId) return;
    if (!Number.isInteger(numero) || numero < 1 || numero > NB_EXAMENS) {
      router.replace('/dashboard/examens');
      return;
    }
    // Une seule ouverture par visite : une remise à zéro d'ancienne copie ne se joue pas deux fois.
    const visite = `${userId}-${numero}-${essai}`;
    if (ouverte.current === visite) return;
    ouverte.current = visite;
    ouvrirCopie(supabase, userId, numero)
      .then((c) => (c ? setCopie(c) : router.replace('/dashboard/examens')))
      .catch(() => setErreur(true));
  }, [userId, numero, essai, supabase, router]);

  const garder = useCallback(
    (etat: EtatEpreuve) => {
      if (copie) void garderCopie(supabase, copie.id, copie.questions, etat);
    },
    [copie, supabase],
  );

  const rendre = useCallback(
    async (etat: EtatEpreuve) => {
      if (!copie) return;
      setRendue(etat);
      setEnvoiRate(false);
      if (!(await rendreCopie(supabase, copie.id, copie.questions, etat))) {
        setEnvoiRate(true);
        return;
      }
      const score = compterJustes(copie.questions, etat.reponses);
      suivre('exam_completed', {
        examNumber: numero,
        score,
        percentage: Math.round((score / copie.questions.length) * 100),
        passed: score >= EXAMEN.seuil,
        timeSpent: DUREE_EXAMEN - etat.restant,
      });
      router.replace(`/dashboard/examens/${copie.id}`);
    },
    [copie, numero, router, supabase],
  );

  if (erreur) {
    return (
      <Message titre="L’examen ne s’affiche pas" texte="Vérifiez votre connexion. Votre examen n’est pas perdu.">
        <button
          type="button"
          onClick={() => {
            setErreur(false);
            setEssai((n) => n + 1);
          }}
          className="bouton-plein"
        >
          Réessayer
        </button>
        <Link prefetch={false} href="/dashboard/examens" className="bouton-discret">
          Retour aux examens
        </Link>
      </Message>
    );
  }

  if (rendue && envoiRate) {
    return (
      <Message titre="Votre résultat n’est pas enregistré" texte="Vos réponses sont gardées sur cette page. Vérifiez votre connexion, puis réessayez.">
        <button type="button" onClick={() => rendre(rendue)} className="bouton-plein">
          Réessayer
        </button>
      </Message>
    );
  }

  if (!copie || rendue) {
    return (
      <p role="status" className="flex items-center justify-center gap-2 py-24 text-gray-600">
        <Loader2 className="h-5 w-5 animate-spin" />
        {rendue ? 'Correction de votre examen' : 'Ouverture de l’examen'}
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <TitreEpreuve>Examen {numero}</TitreEpreuve>
      {copie.repartie && (
        <p className="carte mb-4 p-4 text-sm text-gray-700">
          Nos questions ont changé depuis votre dernière visite. Cet examen repart de zéro, sans en utiliser un autre.
        </p>
      )}
      <Epreuve questions={copie.questions} depart={copie} fin="Terminer l’examen" onGarder={garder} onFinir={rendre} />
    </div>
  );
}

function Message({ titre, texte, children }: { titre: string; texte: string; children: React.ReactNode }) {
  return (
    <div role="alert" className="carte mx-auto max-w-lg p-5 sm:p-6">
      <h1 className="text-xl font-bold text-gray-900">{titre}</h1>
      <p className="mt-1 text-gray-600">{texte}</p>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">{children}</div>
    </div>
  );
}
