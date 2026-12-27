'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import CarteQuestion from '@/components/questions/CarteQuestion';
import type { JourDeDefi } from '@/lib/contacts/base';
import type { Rendu } from '@/lib/contacts/defi';
import { suivre } from '@/lib/mesure';
import { CATEGORIE_DU_THEME, NOM_THEME } from '@/lib/questions';
import Barre from './Barre';
import { vraimentOuvert } from './vraimentOuvert';

type Props = {
  jeton: string;
  jour: number;
  question: JourDeDefi['question'];
  deja: Rendu | null;
  /** La réponse touchée dans l'e-mail. */
  touchee: number | null;
  /** Un compte ouvert avec cette adresse : la suite se fait dans l'espace. */
  compte: boolean;
};

/** Une question du défi. Répondre dans l'e-mail suffit : la correction s'affiche dès que la page est sous les yeux de la personne. */
export default function JourDefi({ jeton, jour, question, deja, touchee, compte }: Props) {
  const [rendu, setRendu] = useState(deja);
  const [choix, setChoix] = useState<number | null>(deja?.choix ?? touchee);
  const [erreur, setErreur] = useState('');
  const envoi = useRef(false);

  const repondre = useCallback(
    async (i: number) => {
      if (envoi.current) return;
      envoi.current = true;
      setChoix(i);
      setErreur('');
      const r = await fetch('/api/contacts/defi', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jeton, jour, choix: i }) })
        .then(async (x) => (await x.json()) as { rendu?: Rendu; error?: string })
        .catch(() => ({ rendu: undefined, error: 'La connexion a coupé. Touchez votre réponse une nouvelle fois.' }));
      envoi.current = false;
      if (r.rendu) {
        setRendu(r.rendu);
        setChoix(r.rendu.choix);
        suivre('defi_reponse', { jour, juste: r.rendu.juste, lieu: 'email' });
      } else {
        setChoix(null);
        setErreur(r.error ?? 'Votre réponse n’a pas été enregistrée. Réessayez.');
      }
    },
    [jeton, jour],
  );
  useEffect(() => (deja || touchee === null ? undefined : vraimentOuvert(() => void repondre(touchee))), [deja, touchee, repondre]);

  return (
    <>
      <h1 className="mb-1.5 mt-5 text-sm text-gray-600">
        Défi, question {jour} sur 7. Thème&nbsp;: {NOM_THEME[question.theme]}
      </h1>
      <CarteQuestion question={{ ...question, bonne: rendu?.bonne ?? -1, explication: rendu?.explication ?? '' }} choix={choix} corrigee={rendu !== null} onChoisir={(i) => void repondre(i)} />
      {erreur && (
        <p role="alert" className="mt-3 font-medium text-red-700">
          {erreur}
        </p>
      )}
      {rendu && <Suite rendu={rendu} jeton={jeton} compte={compte} />}
    </>
  );
}

function Suite({ rendu: { cases, faites, justes, faible, suite }, jeton, compte }: { rendu: Rendu; jeton: string; compte: boolean }) {
  const plein = 'bouton-plein mt-4 w-full py-3.5 text-lg';
  return (
    <div className="mt-6 border-t border-gray-200 pt-6">
      <Barre cases={cases} />
      {suite.quand === 'fini' ? (
        <>
          <h2 className="mt-5 text-2xl font-bold text-gray-900">
            Défi terminé&nbsp;: {justes} sur {faites}
          </h2>
          <p className="mt-1 text-gray-700">{faible ? `Le thème à revoir : ${NOM_THEME[faible]}.` : 'Aucun thème ne vous résiste pour l’instant.'}</p>
          <Link
            prefetch={false}
            href={compte ? (faible ? `/dashboard/entrainement/${CATEGORIE_DU_THEME[faible]}` : '/dashboard/examens/mini') : '/test-gratuit?c=defi-7-jours&m=site&e=fin'}
            onClick={() => suivre('cta_clic', { source: 'defi-fini', destination: compte ? 'entrainement' : 'test-gratuit' })}
            className={plein}
          >
            {compte ? 'Continuer mon entraînement' : 'Faire le test de 10 questions'}
          </Link>
          <Link prefetch={false} href={`/pour-vous/${jeton}`} className="bouton-discret mt-3 w-full py-3.5 text-base">
            Voir ma préparation
          </Link>
        </>
      ) : suite.quand === 'maintenant' ? (
        <Link href={`/defi/${jeton}/${suite.jour}`} prefetch={false} className={plein}>
          Question {suite.jour}
        </Link>
      ) : (
        <>
          <h2 className="mt-5 text-xl font-bold text-gray-900">À demain</h2>
          <p className="mt-1 text-gray-700">La question {suite.jour} arrive dans votre boîte. Elle tient compte de votre réponse.</p>
          <Link
            prefetch={false}
            href={compte ? '/dashboard/entrainement' : '/test-gratuit?c=defi-7-jours&m=site&e=demain'}
            onClick={() => suivre('cta_clic', { source: 'defi-demain', destination: compte ? 'entrainement' : 'test-gratuit' })}
            className="bouton-discret mt-4 w-full py-3.5 text-base"
          >
            {compte ? 'Continuer mon entraînement' : 'En attendant, faire le test gratuit'}
          </Link>
        </>
      )}
    </div>
  );
}
