'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useConcentration } from '@/components/dashboard/Concentration';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import FinNiveau from '@/components/entrainement/FinNiveau';
import Avancement from '@/components/questions/Avancement';
import CarteQuestion from '@/components/questions/CarteQuestion';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useProgression } from '@/hooks/useProgression';
import { useSupabase } from '@/hooks/useSupabase';
import type { Categorie } from '@/lib/data/categories';
import { enregistrerNiveau } from '@/lib/enregistrerNiveau';
import { suivre } from '@/lib/mesure';
import { garderPartie, lirePartie, nouvellePartie, oublierPartie, scoreDe, type Partie } from '@/lib/partieNiveau';
import { estReussi } from '@/lib/progression';
import { questionsDuNiveau } from '@/lib/questions';

/** Un niveau, de la première question à l'écran de fin. */
export default function QuizNiveau({ categorie, niveau }: { categorie: Categorie; niveau: number }) {
  const router = useRouter();
  const supabase = useSupabase();
  const { user } = useAuth();
  const { pret, abonne, tousNiveaux } = useAcces();
  const { etats, erreur: erreurProgression, reessayer: rechargerProgression } = useProgression();
  const [partie, setPartie] = useState<Partie | null>(null);
  const [erreurQuestions, setErreurQuestions] = useState(false);
  const [nonEnregistre, setNonEnregistre] = useState(false);
  /** Vrai seulement quand on vient de finir : pas de papiers qui tombent en rechargeant la page. */
  const [vientDeFinir, setVientDeFinir] = useState(false);
  const debutQuestion = useRef(0);
  const envoi = useRef<string | null>(null);
  const derniere = useRef<Partie | null>(null);
  const monte = useRef(true);
  const bas = useRef<HTMLDivElement>(null);
  const suivant = useRef<HTMLButtonElement>(null);

  // Le niveau 1 est à tout le monde : il démarre sans attendre le profil.
  const reserve = pret && niveau > 1 && !abonne && !tousNiveaux;
  const autorise = niveau === 1 || (pret && !reserve);
  const enJeu = autorise && partie !== null && !partie.finie;
  useConcentration(enJeu);

  const changer = useCallback(
    (p: Partie) => {
      const gardee = { ...p, le: Date.now() };
      derniere.current = gardee;
      garderPartie(categorie.id, niveau, gardee);
      setPartie(gardee);
    },
    [categorie.id, niveau],
  );

  const demarrer = useCallback(async () => {
    setErreurQuestions(false);
    try {
      const questions = await questionsDuNiveau(categorie.id, niveau);
      if (!monte.current) return;
      if (!questions.length) throw new Error('niveau sans question');
      setVientDeFinir(false);
      setNonEnregistre(false);
      changer(nouvellePartie(questions));
      suivre('niveau_debut', { categorieId: categorie.id, niveau });
    } catch {
      if (monte.current) setErreurQuestions(true);
    }
  }, [categorie.id, niveau, changer]);

  const enregistrer = useCallback(
    async (p: Partie) => {
      if (!user || envoi.current === p.id) return;
      envoi.current = p.id;
      setNonEnregistre(false);
      const fait = await enregistrerNiveau(supabase, {
        id: p.id,
        userId: user.id,
        categorieId: categorie.id,
        niveau,
        score: scoreDe(p),
        total: p.questions.length,
        secondes: p.secondes,
        tousNiveaux,
      }).catch(() => false);
      envoi.current = null;
      if (fait && !monte.current) oublierPartie(categorie.id, niveau);
      if (!monte.current || derniere.current?.id !== p.id) return;
      setNonEnregistre(!fait);
      if (fait) changer({ ...p, enregistree: true });
    },
    [user, supabase, categorie.id, niveau, tousNiveaux, changer],
  );

  useEffect(() => {
    if (reserve) router.replace(`/dashboard/entrainement/${categorie.id}?niveau=${niveau}`);
  }, [reserve, router, categorie.id, niveau]);

  // Reprendre où il en était, sinon commencer.
  useEffect(() => {
    if (!autorise || derniere.current) return;
    const gardee = lirePartie(categorie.id, niveau);
    if (!gardee) {
      demarrer();
      return;
    }
    derniere.current = gardee;
    setPartie(gardee);
    if (gardee.finie && !gardee.enregistree) enregistrer(gardee);
  }, [autorise, categorie.id, niveau, demarrer, enregistrer]);

  // L'écran de fin quitté, la partie ne sert plus : le même niveau repartira de la question 1.
  useEffect(() => {
    monte.current = true;
    return () => {
      monte.current = false;
      if (derniere.current?.enregistree) oublierPartie(categorie.id, niveau);
    };
  }, [categorie.id, niveau]);

  const position = partie?.position ?? 0;
  useEffect(() => {
    debutQuestion.current = Date.now();
  }, [position, partie?.id]);

  // La réponse donnée : l'explication remonte au-dessus du bouton, et le bouton prend la main au clavier.
  const corrigee = partie !== null && partie.choix[position] !== null;
  useEffect(() => {
    if (!corrigee) return;
    suivant.current?.focus({ preventScroll: true });
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bas.current?.scrollIntoView({ block: 'nearest', behavior: calme ? 'auto' : 'smooth' });
  }, [corrigee, position]);

  if (erreurQuestions || (erreurProgression && !autorise)) {
    return (
      <div className="mx-auto max-w-2xl">
        <ErreurChargement onReessayer={erreurQuestions ? demarrer : rechargerProgression} />
      </div>
    );
  }
  if (!autorise || !partie) {
    return <div className="mx-auto min-h-[60vh] max-w-2xl" role="status" aria-label="Chargement du quiz" />;
  }

  if (partie.finie) {
    return (
      <FinNiveau
        categorie={categorie}
        niveau={niveau}
        partie={partie}
        etats={etats}
        fete={vientDeFinir}
        nonEnregistre={nonEnregistre}
        onReessayer={() => enregistrer(partie)}
        onRefaire={demarrer}
      />
    );
  }

  const question = partie.questions[position];
  const fin = position === partie.questions.length - 1;

  const repondre = (choix: number) => {
    if (corrigee) return;
    changer({
      ...partie,
      choix: partie.choix.map((c, i) => (i === position ? choix : c)),
      secondes: partie.secondes + Math.round((Date.now() - debutQuestion.current) / 1000),
    });
  };

  const avancer = () => {
    if (!fin) {
      changer({ ...partie, position: position + 1 });
      return;
    }
    const score = scoreDe(partie);
    const total = partie.questions.length;
    const finie = { ...partie, finie: true };
    suivre('training_quiz_completed', {
      categorieId: categorie.id,
      niveau,
      score,
      totalQuestions: total,
      percentage: Math.round((score / total) * 100),
      reussi: estReussi(score, total),
      tempsTotal: partie.secondes,
    });
    setVientDeFinir(true);
    changer(finie);
    enregistrer(finie);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="mx-auto max-w-2xl pb-28 lg:pb-0">
      <div className="-mt-2 mb-2 flex items-center justify-between">
        <p className="text-sm font-medium text-gray-900">
          {categorie.court}, niveau {niveau}
        </p>
        <Link prefetch={false} href={`/dashboard/entrainement/${categorie.id}`} aria-label="Quitter le quiz" className="-mr-3 p-3 text-gray-500 hover:text-gray-900">
          <X className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
      <Avancement numero={position + 1} total={partie.questions.length} />

      <div className="mt-6">
        <CarteQuestion question={question} choix={partie.choix[position]} corrigee={corrigee} onChoisir={repondre} />
      </div>
      <div ref={bas} className="scroll-mb-28 lg:scroll-mb-8" />

      {corrigee && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-200 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 lg:static lg:mt-6 lg:border-0 lg:bg-transparent lg:p-0">
          <button ref={suivant} type="button" onClick={avancer} className="bouton-plein mx-auto flex w-full max-w-2xl py-3.5 text-base">
            {fin ? 'Voir mon résultat' : 'Question suivante'}
          </button>
        </div>
      )}
    </div>
  );
}
