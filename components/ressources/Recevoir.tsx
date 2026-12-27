'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { boutons } from '@/lib/contacts/accord';
import type { IdRessource } from '@/lib/contacts/ressources';
import { suivre } from '@/lib/mesure';
import { insecable } from '@/lib/utils/typo';

const TITRES: Record<IdRessource, string> = { pdf: 'Où envoyer votre PDF ?', planning: 'Où envoyer tout le planning ?', defi: 'Où envoyer les questions suivantes ?' };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Le formulaire des ressources : une adresse, et deux boutons qui sont un vrai choix. Le grand donne la ressource et le défi
 * 7 jours, l'autre la ressource seule ; ce que « le défi » veut dire est écrit entre les deux (`lib/contacts/accord.ts`).
 */
export default function Recevoir({ ressource, donnees = {}, titre }: { ressource: IdRessource; donnees?: object; titre?: string }) {
  const { user } = useAuth();
  const page = usePathname();
  const champ = useId();
  const [email, setEmail] = useState('');
  const [site, setSite] = useState('');
  const [envoi, setEnvoi] = useState<'tout' | 'seul' | null>(null);
  const [erreur, setErreur] = useState('');
  const [fait, setFait] = useState<'envoye' | 'plus_tard' | null>(null);
  const saisie = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const b = boutons(ressource);

  // Un membre connecté n'a rien à taper.
  useEffect(() => {
    if (user?.email) setEmail((e) => e || user.email!);
  }, [user]);
  useEffect(() => {
    if (fait) confirmation.current?.focus();
  }, [fait]);

  const demander = async (accord: boolean) => {
    if (envoi) return;
    if (!EMAIL.test(email.trim())) {
      setErreur('Écrivez votre adresse e-mail en entier, par exemple nom@mail.fr.');
      saisie.current?.focus();
      return;
    }
    setErreur('');
    setEnvoi(accord ? 'tout' : 'seul');
    const r = await fetch('/api/ressources', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ressource, email: email.trim(), donnees, accord, page, site }),
    })
      .then(async (x) => (await x.json()) as { etat?: 'envoye' | 'plus_tard'; error?: string })
      .catch(() => ({ etat: undefined, error: 'La connexion a coupé. Réessayez.' }));
    setEnvoi(null);
    if (!r.etat) return setErreur(r.error ?? 'Votre demande n’est pas partie. Réessayez.');
    suivre('ressource_demandee', { ressource, accord, page });
    setFait(r.etat);
  };

  if (fait) {
    return (
      <div className="rounded-xl bg-green-700 p-5 text-white sm:p-6">
        <h2 ref={confirmation} tabIndex={-1} className="text-2xl font-bold outline-none">
          Regardez votre boîte
        </h2>
        <p className="mt-2">
          {fait === 'plus_tard' ? 'Beaucoup de demandes aujourd’hui : votre e-mail part au plus tard demain, à ' : 'C’est parti pour '}
          <b className="break-all">{email.trim()}</b>.{fait === 'envoye' && ' Rien dans deux minutes ? Regardez dans les indésirables.'}
        </p>
        <Link
          prefetch={false}
          href="/test-gratuit"
          onClick={() => suivre('cta_clic', { source: `ressource-${ressource}-envoyee`, destination: 'test-gratuit' })}
          className="mt-5 flex min-h-[3.25rem] w-full items-center justify-center rounded-lg bg-white px-3 text-center font-semibold sm:text-lg text-gray-900 hover:bg-gray-100"
        >
          En attendant, faire le test gratuit
        </Link>
      </div>
    );
  }
  return (
    <form
      noValidate
      className="carte p-5 sm:p-6"
      onSubmit={(e) => {
        e.preventDefault();
        void demander(true);
      }}
    >
      <label htmlFor={champ} className="block text-lg font-bold text-gray-900">
        {insecable(titre ?? TITRES[ressource])}
      </label>
      <input
        ref={saisie}
        id={champ}
        type="email"
        name="email"
        autoComplete="email"
        inputMode="email"
        maxLength={200}
        required
        placeholder="nom@mail.fr"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setErreur('');
        }}
        aria-invalid={Boolean(erreur)}
        aria-describedby={erreur ? `${champ}-erreur` : undefined}
        className="champ ph-no-capture mt-3 text-base"
      />
      <label className="sr-only" aria-hidden="true">
        Ne remplissez pas ce champ
        <input name="site" tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} />
      </label>
      {erreur && (
        <p id={`${champ}-erreur`} role="alert" className="mt-2 text-sm font-medium text-red-700">
          {erreur}
        </p>
      )}
      <button type="submit" disabled={envoi !== null} className="bouton-plein mt-3 w-full py-3.5 text-base sm:text-lg">
        {envoi === 'tout' ? 'Un instant…' : b.tout}
      </button>
      <p className="mt-3 text-sm text-gray-600">{b.phrase}</p>
      <button type="button" disabled={envoi !== null} onClick={() => void demander(false)} className="mt-1 py-2 text-left font-semibold text-primary-700 underline underline-offset-4">
        {envoi === 'seul' ? 'Un instant…' : b.seul}
      </button>
      <noscript>
        <p className="mt-2 text-sm text-gray-700">Ce formulaire a besoin de JavaScript. Vous pouvez aussi nous écrire depuis la page Contact.</p>
      </noscript>
    </form>
  );
}
