'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useConcentration } from '@/components/dashboard/Concentration';
import FeuilleQuestions from '@/components/examens/FeuilleQuestions';
import Modale from '@/components/ui/Modale';
import { formaterChrono, type EtatEpreuve } from '@/lib/examens';
import type { QuestionPrete } from '@/lib/questions';
import { cn } from '@/lib/utils/cn';

type Props = {
  questions: QuestionPrete[];
  depart: EtatEpreuve;
  /** Le bouton de fin : « Terminer l'examen ». */
  fin: string;
  /** Appelé une seule fois : à la demande du membre, ou quand le temps est écoulé. */
  onFinir: (etat: EtatEpreuve) => void;
  /** Garde l'avancement. Sans elle, rien n'est enregistré (mini examen). */
  onGarder?: (etat: EtatEpreuve) => void;
};

/** Sous cinq minutes, le temps restant passe en gras. */
const BIENTOT = 5 * 60;

/** L'épreuve chronométrée, la même pour le mini examen et les examens de 40 questions. */
export default function Epreuve({ questions, depart, fin, onFinir, onGarder }: Props) {
  const [reponses, setReponses] = useState(depart.reponses);
  const [position, setPosition] = useState(depart.position);
  const [restant, setRestant] = useState(depart.restant);
  const [manqueOuvert, setManqueOuvert] = useState(false);
  const rendue = useRef(false);
  useConcentration(true);

  // Le dernier état, lisible par les sauvegardes sans relancer leurs minuteries à chaque seconde.
  const etat = useRef<EtatEpreuve>(depart);
  const garder = useRef(onGarder);
  useEffect(() => {
    etat.current = { reponses, position, restant };
    garder.current = onGarder;
  }, [reponses, position, restant, onGarder]);

  const garderMaintenant = useCallback(() => {
    if (!rendue.current) garder.current?.(etat.current);
  }, []);

  const terminer = useCallback(() => {
    if (rendue.current) return;
    rendue.current = true;
    onFinir({ ...etat.current });
  }, [onFinir]);

  // Le temps ne court que page affichée : écran éteint ou page quittée, il s'arrête.
  useEffect(() => {
    const seconde = setInterval(() => {
      if (!document.hidden) setRestant((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(seconde);
  }, []);

  useEffect(() => {
    if (restant === 0) terminer();
  }, [restant, terminer]);

  // Une demi-seconde après chaque réponse ou changement de question…
  useEffect(() => {
    const attente = setTimeout(garderMaintenant, 500);
    return () => clearTimeout(attente);
  }, [reponses, position, garderMaintenant]);

  // … toutes les dix secondes pour le temps restant, et en quittant la page.
  useEffect(() => {
    const dixSecondes = setInterval(garderMaintenant, 10_000);
    const enPartant = () => document.hidden && garderMaintenant();
    document.addEventListener('visibilitychange', enPartant);
    return () => {
      clearInterval(dixSecondes);
      document.removeEventListener('visibilitychange', enPartant);
      garderMaintenant();
    };
  }, [garderMaintenant]);

  const manquantes = reponses.filter((r) => r === null).length;
  const pluriel = manquantes > 1 ? 's' : '';

  return (
    <>
      <FeuilleQuestions
        questions={questions}
        reponses={reponses}
        position={position}
        onAller={setPosition}
        onRepondre={(choix) => setReponses((avant) => avant.map((r, i) => (i === position ? choix : r)))}
        fin={fin}
        onFin={() => (manquantes ? setManqueOuvert(true) : terminer())}
        droite={
          <span role="timer" className={cn('tabular-nums', restant < BIENTOT && 'font-bold text-gray-900')}>
            Temps restant {formaterChrono(restant)}
          </span>
        }
      />
      <Modale
        ouverte={manqueOuvert}
        onFermer={() => setManqueOuvert(false)}
        titre={`${manquantes} question${pluriel} sans réponse`}
        texte="Une question sans réponse compte comme une erreur."
        pied={
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => {
                setManqueOuvert(false);
                setPosition(reponses.indexOf(null));
              }}
              className="bouton-plein w-full"
            >
              Répondre {manquantes > 1 ? 'à ces questions' : 'à cette question'}
            </button>
            <button type="button" onClick={terminer} className="bouton-discret w-full">
              Terminer quand même
            </button>
          </div>
        }
      />
    </>
  );
}
