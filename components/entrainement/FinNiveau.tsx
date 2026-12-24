'use client';

import { CircleCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import DebloquerNiveau from '@/components/entrainement/DebloquerNiveau';
import ModaleOffre from '@/components/offres/ModaleOffre';
import Corrections from '@/components/questions/Corrections';
import ScoreSeuil from '@/components/questions/ScoreSeuil';
import Confetti from '@/components/ui/Confetti';
import { useAcces } from '@/hooks/useAcces';
import { trouverCategorie, type Categorie } from '@/lib/data/categories';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI_BOUTON, EXAMEN } from '@/lib/offres';
import { lienQuiz, prochaineEtape } from '@/lib/parcours';
import { scoreDe, type Partie } from '@/lib/partieNiveau';
import { estReussi, SEUIL, type EtatTheme } from '@/lib/progression';
import { NIVEAUX_PAR_THEME, titreDuNiveau } from '@/lib/questions/programme';

type Props = {
  categorie: Categorie;
  niveau: number;
  partie: Partie;
  /** La progression d'avant cette partie, ou `null` si elle n'est pas arrivée. */
  etats: Record<string, EtatTheme> | null;
  /** Il vient de finir : on fête un niveau réussi, une seule fois. */
  fete: boolean;
  nonEnregistre: boolean;
  onReessayer: () => void;
  onRefaire: () => void;
};

type Suite = { choix: string; texte: string; lien: string };

const EXAMENS: Suite = { choix: 'examens', texte: "S'entraîner à l'examen", lien: '/dashboard/examens' };
const MINI_EXAMEN: Suite = { choix: 'examens', texte: 'Faire un mini examen', lien: '/dashboard/examens/mini' };

/** Le score, ce qu'il veut dire, et une seule suite proposée en grand. */
export default function FinNiveau({ categorie, niveau, partie, etats, fete, nonEnregistre, onReessayer, onRefaire }: Props) {
  const { pret, abonne, tousNiveaux } = useAcces();
  const [offre, setOffre] = useState(false);
  const titre = useRef<HTMLHeadingElement>(null);
  useEffect(() => titre.current?.focus({ preventScroll: true }), []);

  const score = scoreDe(partie);
  const total = partie.questions.length;
  const reussi = estReussi(score, total);
  const manque = Math.ceil(total * SEUIL) - score;
  const complet = abonne || tousNiveaux;
  const erreurs = partie.questions.map((question, i) => ({ question, choix: partie.choix[i] })).filter((x) => x.choix !== x.question.bonne);

  const suivreChoix = (choix: string) => suivre('niveau_suite', { choix, categorieId: categorie.id, niveau, reussi });

  // La suite dans un autre thème : le niveau 1 est gratuit partout.
  const ailleurs = etats && prochaineEtape(etats, { sauf: categorie.id });
  const autreTheme: Suite = ailleurs
    ? {
        choix: 'autre-theme',
        texte: `${trouverCategorie(ailleurs.categorieId)?.court}, niveau ${ailleurs.niveau}`,
        lien: lienQuiz(ailleurs.categorieId, ailleurs.niveau),
      }
    : abonne
      ? EXAMENS
      : MINI_EXAMEN;

  // Ouvert s'il vient de réussir, s'il l'avait déjà ouvert, ou avec l'option « tous les niveaux » dès 2 sur 10 (règle d'achat d'origine).
  const suivantOuvert =
    complet && niveau < NIVEAUX_PAR_THEME && (reussi || etats?.[categorie.id]?.niveaux[niveau]?.ouvert || (tousNiveaux && score / total >= 0.2));
  const niveauSuivant: Suite = {
    choix: 'niveau-suivant',
    texte: `Niveau ${niveau + 1}\u00a0: ${titreDuNiveau(categorie.id, niveau + 1)}`,
    lien: lienQuiz(categorie.id, niveau + 1),
  };

  const lienSuite = ({ choix, texte, lien }: Suite, plein: boolean) => (
    <Link prefetch={false} href={lien} onClick={() => suivreChoix(choix)} className={`${plein ? 'bouton-plein py-3' : 'bouton-discret'} w-full`}>
      {texte}
    </Link>
  );

  return (
    <div className="mx-auto max-w-2xl">
      {reussi && fete && <Confetti />}

      <p className="text-sm font-medium text-gray-600">
        {categorie.court}, niveau {niveau}
      </p>
      <h1 ref={titre} tabIndex={-1} className="mt-1 flex items-center gap-2 text-2xl font-bold text-gray-900 outline-none">
        {reussi && <CircleCheck className="h-7 w-7 flex-none text-green-700" aria-hidden="true" />}
        {reussi ? (score === total ? 'Bravo, sans faute' : 'Bravo, niveau réussi') : `Il vous manquait ${manque} bonne${manque > 1 ? 's' : ''} réponse${manque > 1 ? 's' : ''}`}
      </h1>
      <ScoreSeuil score={score} total={total} className="mt-4" />

      {nonEnregistre && (
        <div role="alert" className="mt-4 rounded-lg border border-red-700 bg-white p-4">
          <p className="text-sm text-gray-900">Votre résultat n&apos;est pas enregistré. Vérifiez votre connexion internet.</p>
          <button type="button" onClick={onReessayer} className="mt-1 py-2 text-sm font-semibold text-primary-700 underline underline-offset-4">
            Enregistrer à nouveau
          </button>
        </div>
      )}

      {/* Rien avant de savoir s'il est abonné : il verrait passer une offre qu'il a déjà. */}
      {!pret ? null : reussi && complet ? (
        <div className="mt-6 space-y-3">
          {niveau < NIVEAUX_PAR_THEME ? (
            <>
              {lienSuite(niveauSuivant, true)}
              <RetourAuTheme categorieId={categorie.id} onClick={() => suivreChoix('retour')} />
            </>
          ) : (
            <>
              <p className="text-gray-700">Vous avez fini ce thème. Continuez avec le suivant.</p>
              {lienSuite(autreTheme, true)}
            </>
          )}
        </div>
      ) : reussi ? (
        <>
          <section className="carte mt-6 p-5">
            <h2 className="text-lg font-bold text-gray-900">
              La suite, niveau {niveau + 1}&nbsp;: {titreDuNiveau(categorie.id, niveau + 1)}
            </h2>
            <p className="mt-1 text-gray-600">
              Vous connaissez les bases. L&apos;essai ouvre le niveau {niveau + 1} et des examens blancs comme le vrai&nbsp;: {EXAMEN.questions} questions, {EXAMEN.minutes} minutes.
            </p>
            <button
              type="button"
              onClick={() => {
                suivreChoix('essai');
                suivre('offre_clic', { source: 'fin-niveau' });
                setOffre(true);
              }}
              className="bouton-plein mt-4 w-full py-3"
            >
              {ESSAI_BOUTON}
            </button>
            <p className="mt-2 text-center text-sm text-gray-600">{conditions('premium')}</p>
          </section>
          <p className="mb-2 mt-5 text-sm font-medium text-gray-600">Ou continuez gratuitement</p>
          {lienSuite(autreTheme, false)}
          <ModaleOffre
            ouverte={offre}
            onFermer={() => setOffre(false)}
            source="fin-niveau"
            titre={`Niveau ${niveau + 1}\u00a0: ${titreDuNiveau(categorie.id, niveau + 1)}`}
            texte={`Vous avez fait ${score} sur ${total} au niveau ${niveau}. L'examen demande ${EXAMEN.seuil} bonnes réponses sur ${EXAMEN.questions}.`}
          />
        </>
      ) : (
        <div className="mt-6 space-y-3">
          <p className="text-gray-700">Lisez vos erreurs ci-dessous, puis recommencez&nbsp;: ce sont les mêmes questions.</p>
          <button
            type="button"
            onClick={() => {
              suivreChoix('refaire');
              onRefaire();
              window.scrollTo({ top: 0 });
            }}
            className="bouton-plein w-full py-3"
          >
            Refaire ce niveau
          </button>
          {suivantOuvert && lienSuite(niveauSuivant, false)}
          {abonne && !tousNiveaux && !suivantOuvert && niveau < NIVEAUX_PAR_THEME && score / total >= 0.5 && (
            <DebloquerNiveau onClic={() => suivreChoix('debloquer')} />
          )}
        </div>
      )}

      {erreurs.length > 0 && (
        <section className="carte mt-8 p-5">
          <h2 className="mb-4 text-lg font-bold text-gray-900">{erreurs.length > 1 ? `Vos ${erreurs.length} erreurs` : 'Votre erreur'}</h2>
          <Corrections erreurs={erreurs} />
        </section>
      )}
    </div>
  );
}

function RetourAuTheme({ categorieId, onClick }: { categorieId: string; onClick: () => void }) {
  return (
    <Link prefetch={false} href={`/dashboard/entrainement/${categorieId}`} onClick={onClick} className="block py-2 text-center text-sm font-medium text-gray-600 underline-offset-4 hover:underline">
      Voir tous les niveaux
    </Link>
  );
}
