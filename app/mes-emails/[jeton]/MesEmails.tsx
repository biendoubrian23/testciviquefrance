'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import Partager from '@/components/questions/Partager';
import { vraimentOuvert } from '@/components/ressources/vraimentOuvert';
import { suivre } from '@/lib/mesure';
import { EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { aujourdhui } from '@/lib/rappels/client';

export type Ecran = 'reglages' | 'date' | 'reussi' | 'rate' | 'continuer' | 'effacer';
export const ECRANS: Ecran[] = ['date', 'reussi', 'rate', 'continuer', 'effacer'];

async function regler(jeton: string, demande: object): Promise<boolean> {
  try {
    const r = await fetch('/api/contacts/reglages', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jeton, ...demande }), keepalive: true });
    return r.ok && ((await r.json()) as { ok: boolean }).ok;
  } catch {
    return false;
  }
}

type Props = { jeton: string; ecran: Ecran; actif: boolean; accord: boolean; examenLe: string | null; compte: boolean; paye: boolean; adresse: string };

export default function MesEmails(props: Props) {
  const { jeton, ecran, compte, paye, adresse } = props;
  const [actif, setActif] = useState(props.actif);
  const [efface, setEfface] = useState(false);
  const [panne, setPanne] = useState(false);

  // Ce que dit le bouton touché dans l'e-mail s'enregistre quand la page est sous les yeux de la personne, jamais avant.
  useEffect(() => {
    if (ecran !== 'reussi' && ecran !== 'rate' && ecran !== 'continuer') return;
    return vraimentOuvert(() => {
      if (ecran !== 'continuer') suivre('examen_resultat', { resultat: ecran });
      void regler(jeton, ecran === 'continuer' ? { action: 'continuer' } : { action: 'resultat', resultat: ecran }).then((ok) => {
        setPanne(!ok);
        if (ok && ecran === 'continuer') setActif(true);
      });
    });
  }, [ecran, jeton]);

  if (efface) return <CadreAuth titre="C’est effacé" texte="Votre adresse et vos réponses ne sont plus chez nous. Vous ne recevrez plus rien." />;
  const Panne = panne && (
    <p role="alert" className="mb-4 font-medium text-red-700">
      Votre réponse n’a pas été enregistrée. Rechargez la page.
    </p>
  );
  const arret = <Arret jeton={jeton} actif={actif} accord={props.accord} onChange={setActif} />;
  const effacer = <Effacer jeton={jeton} compte={compte} adresse={adresse} onFait={() => setEfface(true)} principal={ecran === 'effacer'} />;

  if (ecran === 'effacer') {
    return (
      <CadreAuth titre="Effacer cette adresse" texte={`Nous gardons ${adresse} parce que quelqu’un l’a écrite sur notre site.`}>
        {effacer}
      </CadreAuth>
    );
  }
  if (ecran === 'reussi') {
    return (
      <CadreAuth titre="Félicitations !" texte="Vous avez réussi l’examen civique. Vous ne recevrez plus nos e-mails.">
        {Panne}
        <p className="text-gray-700">Gardez bien votre attestation de réussite : elle va dans votre dossier.</p>
        <div className="mt-5 border-t border-gray-200 pt-4">
          <p className="text-gray-700">Un proche doit le passer aussi&nbsp;?</p>
          <Partager />
        </div>
        {effacer}
      </CadreAuth>
    );
  }
  if (ecran === 'rate') {
    return (
      <CadreAuth titre="Vous pouvez le repasser" texte={`Avant de repayer ${PRIX_PASSAGE.replace(/ /g, '\u00a0')}, vérifiez que vous tenez ${EXAMEN.seuil} sur ${EXAMEN.questions}.`}>
        {Panne}
        <Link prefetch={false} href={paye ? '/dashboard/examens' : `/pour-vous/${jeton}`} className="bouton-plein w-full py-3.5 text-base">
          {paye ? 'Faire un examen blanc' : 'Voir ma préparation'}
        </Link>
        <DateExamen jeton={jeton} depart="" titre="Votre prochaine date, si vous l’avez" />
        {arret}
      </CadreAuth>
    );
  }
  return (
    <CadreAuth
      titre={ecran === 'date' ? 'Quel jour passez-vous l’examen ?' : ecran === 'continuer' ? 'C’est noté, on continue' : 'Vos e-mails'}
      texte={ecran === 'continuer' ? 'Vous recevrez à nouveau nos questions et nos conseils.' : ecran === 'reglages' ? `Pour ${adresse}` : undefined}
      pied={
        <Link prefetch={false} href={compte ? '/dashboard' : '/test-gratuit'} className={LIEN}>
          {compte ? 'Continuer à m’entraîner' : 'Faire le test gratuit'}
        </Link>
      }
    >
      {Panne}
      {ecran === 'reglages' && <Arret jeton={jeton} actif={actif} accord={props.accord} onChange={setActif} enTete />}
      <DateExamen jeton={jeton} depart={props.examenLe ?? ''} titre={ecran === 'date' ? undefined : 'Votre date d’examen'} />
      {ecran !== 'reglages' && arret}
      {ecran === 'reglages' && effacer}
    </CadreAuth>
  );
}

function DateExamen({ jeton, depart, titre }: { jeton: string; depart: string; titre?: string }) {
  const [examenLe, setExamenLe] = useState(depart);
  const [envoi, setEnvoi] = useState<'repos' | 'fait' | 'erreur'>('repos');
  const enregistrer = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = examenLe >= aujourdhui() && (await regler(jeton, { action: 'date', examenLe }));
    if (ok) suivre('examen_date', { source: 'suite' });
    setEnvoi(ok ? 'fait' : 'erreur');
  };
  return (
    <form onSubmit={enregistrer} className={titre ? 'mt-6 border-t border-gray-200 pt-5' : ''}>
      <label className="block font-medium text-gray-900">
        {titre ?? 'Date de l’examen'}
        <input
          type="date"
          required
          min={aujourdhui()}
          value={examenLe}
          onChange={(e) => {
            setExamenLe(e.target.value);
            setEnvoi('repos');
          }}
          className="champ mt-1.5 font-normal"
        />
      </label>
      <button type="submit" className={titre ? 'bouton-discret mt-3 w-full' : 'bouton-plein mt-4 w-full py-3.5 text-base'}>
        Enregistrer ma date
      </button>
      <p role="status" className={envoi === 'erreur' ? 'mt-2 text-sm font-medium text-red-700' : 'mt-2 text-sm font-medium text-green-700'}>
        {envoi === 'fait' && 'C’est noté. Nos messages suivront votre date.'}
        {envoi === 'erreur' && 'La date n’a pas été enregistrée. Vérifiez-la, puis réessayez.'}
      </p>
    </form>
  );
}

function Arret({ jeton, actif, accord, onChange, enTete = false }: { jeton: string; actif: boolean; accord: boolean; onChange: (x: boolean) => void; enTete?: boolean }) {
  const [erreur, setErreur] = useState(false);
  // Sans accord donné un jour, rien ne part : il n'y a rien à arrêter, et rien à reprendre d'ici.
  if (!accord && !actif) return <p className={enTete ? 'text-gray-700' : 'mt-6 border-t border-gray-200 pt-4 text-gray-700'}>Vous avez demandé une ressource seule : aucun autre e-mail ne part.</p>;
  const changer = async () => {
    suivre('rappels_reglage', { actif: !actif, source: 'suite' });
    const ok = await regler(jeton, { action: actif ? 'arreter' : 'continuer' });
    setErreur(!ok);
    if (ok) onChange(!actif);
  };
  return (
    <div className={enTete ? '' : 'mt-6 border-t border-gray-200 pt-4'}>
      <p role="status" className={actif ? 'sr-only' : 'mb-3 font-medium text-green-700'}>
        {actif ? 'Les e-mails sont actifs.' : 'C’est arrêté. Vous ne recevrez plus rien.'}
      </p>
      <button type="button" onClick={changer} className={enTete && actif ? 'bouton-plein w-full py-3.5 text-base' : 'bouton-discret w-full'}>
        {actif ? 'Arrêter les e-mails' : 'Recevoir à nouveau les e-mails'}
      </button>
      {erreur && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          Le changement n’a pas marché. Réessayez.
        </p>
      )}
    </div>
  );
}

function Effacer({ jeton, compte, adresse, onFait, principal }: { jeton: string; compte: boolean; adresse: string; onFait: () => void; principal: boolean }) {
  const [sur, setSur] = useState(principal);
  const [erreur, setErreur] = useState(false);
  const effacer = async () => {
    const ok = await regler(jeton, { action: 'effacer' });
    setErreur(!ok);
    if (ok) onFait();
  };
  return (
    <div className={principal ? '' : 'mt-6 border-t border-gray-200 pt-4'}>
      {sur ? (
        <>
          <p className="mb-3 text-gray-700">
            Nous effaçons {adresse}, les réponses au défi et les liens reçus. {compte && 'Votre compte, lui, se supprime dans vos paramètres.'}
          </p>
          <button type="button" onClick={effacer} className={principal ? 'bouton-plein w-full py-3.5 text-base' : 'bouton-discret w-full'}>
            Effacer définitivement
          </button>
        </>
      ) : (
        <button type="button" onClick={() => setSur(true)} className="py-2 font-semibold text-gray-700 underline underline-offset-4">
          Effacer mon adresse
        </button>
      )}
      {erreur && (
        <p role="alert" className="mt-2 text-sm font-medium text-red-700">
          Rien n’a été effacé. Réessayez.
        </p>
      )}
    </div>
  );
}
