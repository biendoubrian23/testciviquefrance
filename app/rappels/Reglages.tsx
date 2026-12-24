'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import Partager from '@/components/questions/Partager';
import { suivre } from '@/lib/mesure';
import { conditions, ESSAI_BOUTON, EXAMEN, PRIX_PASSAGE } from '@/lib/offres';
import { aujourdhui, lireRappels, reglerRappels } from '@/lib/rappels/client';
import type { Etat } from '@/lib/rappels/reglages';

type Ecran = 'date' | 'reussi' | 'rate' | 'continuer' | 'reglages';
const ECRANS: Ecran[] = ['date', 'reussi', 'rate', 'continuer'];

export default function Reglages() {
  const params = useSearchParams();
  const jeton = params.get('j') ?? '';
  const demande = params.get('etat') as Ecran;
  const ecran: Ecran = ECRANS.includes(demande) ? demande : 'reglages';
  const [etat, setEtat] = useState<Etat | 'inconnu' | null>(null);
  const [panne, setPanne] = useState(false);

  const fait = useRef(false);
  useEffect(() => {
    if (fait.current) return;
    fait.current = true;
    const ouvrir = async () => {
      if (!jeton) return setEtat('inconnu');
      // Ce que dit le bouton touché dans l'e-mail. Un antivirus qui visite le lien n'exécute pas la page : rien ne s'enregistre à tort.
      if (ecran === 'reussi' || ecran === 'rate') {
        suivre('examen_resultat', { resultat: ecran });
        await reglerRappels({ action: 'resultat', resultat: ecran }, jeton);
      }
      if (ecran === 'continuer') await reglerRappels({ action: 'accepter' }, jeton);
      const lu = await lireRappels(jeton);
      if (lu) setEtat(lu);
      else setPanne(true);
    };
    void ouvrir();
  }, [ecran, jeton]);

  if (panne) return <CadreAuth titre="Vos rappels" texte="La page n’a pas pu s’ouvrir. Vérifiez votre connexion internet, puis réessayez." />;
  if (!etat) return <CadreAuth titre="Vos rappels" texte="Un instant…" />;
  if (etat === 'inconnu') {
    return (
      <CadreAuth titre="Ce lien ne marche plus" texte="Réglez vos rappels depuis votre compte.">
        <Link prefetch={false} href="/dashboard/parametres" className="bouton-plein w-full py-3.5 text-base">
          Ouvrir mes paramètres
        </Link>
      </CadreAuth>
    );
  }

  if (ecran === 'reussi') {
    return (
      <CadreAuth titre="Félicitations !" texte="Vous avez réussi l’examen civique. Vous ne recevrez plus nos rappels.">
        <p className="text-gray-700">Gardez bien votre attestation de réussite : elle va dans votre dossier.</p>
        <div className="mt-5 border-t border-gray-200 pt-4">
          <p className="text-gray-700">Un proche doit le passer aussi&nbsp;?</p>
          <Partager />
        </div>
      </CadreAuth>
    );
  }
  if (ecran === 'rate') {
    return (
      <CadreAuth titre="Vous pouvez le repasser" texte={`Avant de repayer ${PRIX_PASSAGE.replace(/ /g, '\u00a0')}, vérifiez que vous avez ${EXAMEN.seuil} sur ${EXAMEN.questions} à un examen blanc.`}>
        <Link prefetch={false} href="/dashboard/credits" className="bouton-plein w-full py-3.5 text-base">
          {ESSAI_BOUTON}
        </Link>
        <p className="mt-2 text-center text-sm text-gray-600">{conditions('premium')}</p>
        <DateExamen jeton={jeton} etat={etat} titre="Votre prochaine date, si vous l’avez" />
        <Arret jeton={jeton} etat={etat} />
      </CadreAuth>
    );
  }
  return (
    <CadreAuth
      titre={ecran === 'date' ? 'Quel jour passez-vous l’examen ?' : ecran === 'continuer' ? 'C’est noté, on continue' : 'Vos rappels'}
      texte={ecran === 'continuer' ? 'Vous recevrez à nouveau nos questions.' : undefined}
      pied={
        <Link prefetch={false} href="/dashboard" className={LIEN}>
          Continuer à m’entraîner
        </Link>
      }
    >
      {ecran === 'reglages' && <Arret jeton={jeton} etat={etat} enTete />}
      <DateExamen jeton={jeton} etat={etat} titre={ecran === 'date' ? undefined : 'Votre date d’examen'} />
      {ecran !== 'reglages' && <Arret jeton={jeton} etat={etat} />}
    </CadreAuth>
  );
}

function DateExamen({ jeton, etat, titre }: { jeton: string; etat: Etat; titre?: string }) {
  const [examenLe, setExamenLe] = useState(etat.examenLe ?? '');
  const [envoi, setEnvoi] = useState<'repos' | 'fait' | 'erreur'>('repos');
  const enregistrer = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = examenLe >= aujourdhui() && (await reglerRappels({ action: 'date', examenLe }, jeton));
    if (ok) suivre('examen_date', { source: 'email' });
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
        {envoi === 'fait' && 'C’est noté. Les rappels suivront votre date.'}
        {envoi === 'erreur' && 'La date n’a pas été enregistrée. Vérifiez-la, puis réessayez.'}
      </p>
    </form>
  );
}

function Arret({ jeton, etat, enTete = false }: { jeton: string; etat: Etat; enTete?: boolean }) {
  const [actif, setActif] = useState(etat.actif);
  const [erreur, setErreur] = useState(false);
  const changer = async (oui: boolean) => {
    suivre('rappels_reglage', { actif: oui, source: 'email' });
    const ok = await reglerRappels({ action: oui ? 'accepter' : 'arreter' }, jeton);
    setErreur(!ok);
    if (ok) setActif(oui);
  };
  return (
    <div className={enTete ? '' : 'mt-6 border-t border-gray-200 pt-4'}>
      {!actif && <p className="mb-3 text-gray-700">Les e-mails sont arrêtés.</p>}
      <button type="button" onClick={() => changer(!actif)} className={enTete && actif ? 'bouton-plein w-full py-3.5 text-base' : 'bouton-discret w-full'}>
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
