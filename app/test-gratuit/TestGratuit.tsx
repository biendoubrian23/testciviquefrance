'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Avancement from '@/components/questions/Avancement';
import CarteQuestion from '@/components/questions/CarteQuestion';
import Partager from '@/components/questions/Partager';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import Recevoir from '@/components/ressources/Recevoir';
import { useAuth } from '@/contexts/AuthContext';
import { campagneDeLAdresse, suivre } from '@/lib/mesure';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { NOM_THEME, type QuestionPrete, type ThemeExamen } from '@/lib/questions';
import { garderTest, lireTest, type ReponseTest, type ResultatTest } from '@/lib/testGratuit';
import { effacerEnCours, garderEnCours, lireEnCours } from './enCours';

/** Le test de 10 questions : la première est déjà dans la page, sans écran d'introduction. */
export default function TestGratuit({ questions }: { questions: QuestionPrete[] }) {
  const [choix, setChoix] = useState<number[]>([]);
  const [numero, setNumero] = useState(0);
  const [resultat, setResultat] = useState<ResultatTest | null>(null);
  const suivante = useRef<HTMLButtonElement>(null);

  const commencer = () => {
    garderEnCours({ choix: [], numero: 0 });
    suivre('test_gratuit_debut', campagneDeLAdresse());
  };

  useEffect(() => {
    const enCours = lireEnCours(questions.length);
    if (enCours) {
      setChoix(enCours.choix);
      setNumero(enCours.numero);
      return;
    }
    const fini = lireTest();
    if (fini) setResultat(fini);
    else commencer();
  }, [questions.length]);

  const question = questions[numero];
  const reponse = choix[numero] ?? null;
  const derniere = numero === questions.length - 1;

  const repondre = (index: number) => {
    if (reponse !== null) return;
    const suite = [...choix, index];
    setChoix(suite);
    garderEnCours({ choix: suite, numero });
    suivre('test_gratuit_reponse', { numero: numero + 1, theme: question.theme, juste: index === question.bonne });
  };

  // Le bouton touché vient d'être bloqué : le clavier repart de « Question suivante ».
  useEffect(() => {
    if (reponse !== null) suivante.current?.focus({ preventScroll: true });
  }, [reponse]);

  const avancer = () => {
    if (!derniere) {
      setNumero(numero + 1);
      garderEnCours({ choix, numero: numero + 1 });
      return;
    }
    const reponses: ReponseTest[] = questions.map((q, i) => ({
      id: q.id,
      choix: choix[i],
      juste: choix[i] === q.bonne,
      theme: q.theme ?? 'principes',
    }));
    const fini = { score: reponses.filter((r) => r.juste).length, total: questions.length, reponses, le: Date.now() };
    garderTest(fini);
    effacerEnCours();
    setResultat(fini);
    suivre('test_gratuit_fini', { score: fini.score, total: fini.total });
  };

  const refaire = () => {
    setResultat(null);
    setChoix([]);
    setNumero(0);
    commencer();
    window.scrollTo({ top: 0 });
  };

  if (resultat) return <Resultat resultat={resultat} onRefaire={refaire} />;

  return (
    <div>
      <Avancement numero={numero + 1} total={questions.length} />
      <div className="mt-5">
        <CarteQuestion question={question} choix={reponse} corrigee={reponse !== null} onChoisir={repondre} sansExplication />
      </div>
      {reponse !== null && (
        <div className="sticky bottom-[var(--bande-cookies,0px)] -mx-4 bg-white px-4 py-3 sm:mx-0 sm:px-0">
          <button ref={suivante} type="button" onClick={avancer} className="bouton-plein w-full py-3.5 text-lg">
            {derniere ? 'Voir mon résultat' : 'Question suivante'}
          </button>
        </div>
      )}
    </div>
  );
}

function Resultat({ resultat, onRefaire }: { resultat: ResultatTest; onRefaire: () => void }) {
  const { user } = useAuth();
  const titre = useRef<HTMLHeadingElement>(null);
  const { score, total } = resultat;
  // Venu d'un article : l'inscription garde l'article et l'emplacement du bouton.
  const { campagne: c, medium: m, emplacement: e } = campagneDeLAdresse();
  const campagne = [c && `&c=${c}`, m && `&m=${m}`, e && `&e=${e}`].filter(Boolean).join('');

  useEffect(() => {
    titre.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);

  const rates = new Map<ThemeExamen, number>();
  for (const r of resultat.reponses) if (!r.juste) rates.set(r.theme, (rates.get(r.theme) ?? 0) + 1);

  const { verdict, phrase } = bilan(score, total);
  const action = 'bouton-plein w-full py-3.5 text-lg';

  return (
    <div>
      <h2 ref={titre} tabIndex={-1} className="text-2xl font-bold text-gray-900 outline-none sm:text-3xl">
        {verdict}
      </h2>
      <ScoreSeuil score={score} total={total} className="mt-4" />
      <p className="mt-4 text-gray-700">{phrase}</p>

      {rates.size > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-900">À revoir</h3>
          <ul className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
            {[...rates].sort((a, b) => b[1] - a[1]).map(([theme, n]) => (
              <li key={theme} className="flex justify-between gap-4 py-2.5 text-gray-700">
                <span>{NOM_THEME[theme]}</span>
                <span className="text-gray-500">{n > 1 ? `${n} erreurs` : '1 erreur'}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {user ? (
          <Link prefetch={false} href="/dashboard/entrainement" className={action}>
            Continuer mon entraînement
          </Link>
        ) : (
          <div>
            <Link
              prefetch={false}
              href={`/signup?depuis=test${campagne}`}
              className={action}
              onClick={() => suivre('test_gratuit_inscription', { score, ...campagneDeLAdresse() })}
            >
              {rates.size > 0 ? 'Voir mes corrections' : 'Continuer gratuitement'}
            </Link>
            <p className="mt-2 text-center text-sm text-gray-600">Avec un compte gratuit</p>
          </div>
        )}
        <button type="button" onClick={onRefaire} className="bouton-discret w-full">
          Refaire le test
        </button>
        <Partager score={score} total={total} />
      </div>
      {/* Pour qui ne veut pas de compte : le défi, qui commence par les thèmes ratés ici. */}
      {!user && (
        <div className="mt-8">
          <h3 className="mb-3 text-xl font-bold text-gray-900">Pas envie d’ouvrir un compte&nbsp;?</h3>
          <Recevoir ressource="defi" titre="Une question par jour, sur ce que vous avez raté" donnees={{ faibles: [...rates].sort((a, b) => b[1] - a[1]).map(([t]) => t) }} />
        </div>
      )}
    </div>
  );
}

/** Ce que ce score veut dire, sans adoucir ni inventer. */
function bilan(score: number, total: number): { verdict: string; phrase: string } {
  const manque = Math.ceil(total * EXAMEN.ratio) - score;
  if (manque <= 0) {
    return {
      verdict: 'Vous avez le niveau',
      phrase: `Sur ${total} questions. Le vrai examen en a ${EXAMEN.questions}, en ${EXAMEN.minutes} minutes : il faut tenir jusqu'au bout.`,
    };
  }
  if (score >= total / 2) {
    return {
      verdict: 'Si près',
      phrase: `Il vous manque ${manque} ${manque > 1 ? 'bonnes réponses' : 'bonne réponse'}. À ce score, vous n'auriez pas l'examen, et il faudrait repayer ${PRIX_PASSAGE}.`,
    };
  }
  return {
    verdict: 'Pas encore',
    phrase: `Le vrai examen demande ${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}. Ces questions s'apprennent vite.`,
  };
}
