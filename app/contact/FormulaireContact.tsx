'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const SUJETS = [
  ['question-generale', 'Question générale'],
  ['preparation-examen', "Préparation à l'examen"],
  ['probleme-technique', 'Problème technique'],
  ['facturation', 'Facturation / Paiement'],
  ['partenariat', 'Partenariat'],
  ['autre', 'Autre'],
] as const;

const VIDE = { nom: '', email: '', sujet: '', message: '' };
const emailValide = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/** Le message part par Web3Forms, depuis le navigateur. */
export default function FormulaireContact() {
  const [champs, setChamps] = useState(VIDE);
  const [emailFaux, setEmailFaux] = useState(false);
  const [envoi, setEnvoi] = useState<'repos' | 'en-cours' | 'fait'>('repos');
  const [erreur, setErreur] = useState('');
  const merci = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (envoi === 'fait') merci.current?.focus();
  }, [envoi]);

  const changer = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setChamps({ ...champs, [e.target.name]: e.target.value });
    if (e.target.name === 'email') setEmailFaux(false);
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValide(champs.email)) {
      setEmailFaux(true);
      return;
    }
    setEnvoi('en-cours');
    setErreur('');
    try {
      const reponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '365199e4-66dc-49b4-843f-d7426aae0e18',
          to: 'clarkybrian@outlook.fr',
          from_name: champs.nom,
          email: champs.email,
          subject: `[TestCiviqueFrance] ${champs.sujet}`,
          message: champs.message,
          nom: champs.nom,
          sujet: champs.sujet,
        }),
      });
      const donnees: { success?: boolean } = await reponse.json();
      if (donnees.success) {
        setEnvoi('fait');
        return;
      }
      setErreur("Le message n'est pas parti. Réessayez, ou écrivez-nous par e-mail.");
    } catch {
      setErreur("Le message n'est pas parti. Vérifiez votre connexion et réessayez.");
    }
    setEnvoi('repos');
  };

  if (envoi === 'fait') {
    return (
      <div>
        <h2 ref={merci} tabIndex={-1} className="text-xl font-bold text-gray-900 outline-none">
          Message envoyé
        </h2>
        <p className="mt-2 text-gray-600">Merci. Nous vous répondrons par e-mail à {champs.email}.</p>
        <button
          type="button"
          onClick={() => {
            setChamps(VIDE);
            setEnvoi('repos');
          }}
          className="bouton-discret mt-5"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const etiquette = 'mb-1.5 block text-sm font-medium text-gray-700';

  return (
    <form onSubmit={envoyer} method="POST" className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={etiquette}>
            Nom complet
          </label>
          <input type="text" id="nom" name="nom" autoComplete="name" required value={champs.nom} onChange={changer} className="champ" />
        </div>
        <div>
          <label htmlFor="email" className={etiquette}>
            Adresse e-mail
          </label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            required
            value={champs.email}
            onChange={changer}
            aria-invalid={emailFaux}
            aria-describedby={emailFaux ? 'email-faux' : undefined}
            className="champ"
          />
          {emailFaux && (
            <p id="email-faux" role="alert" className="mt-1.5 text-sm text-red-700">
              Cette adresse e-mail n&apos;est pas complète.
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="sujet" className={etiquette}>
          Sujet
        </label>
        <select id="sujet" name="sujet" required value={champs.sujet} onChange={changer} className="champ">
          <option value="">Choisissez un sujet</option>
          {SUJETS.map(([valeur, texte]) => (
            <option key={valeur} value={valeur}>
              {texte}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className={etiquette}>
          Message
        </label>
        <textarea id="message" name="message" rows={6} required value={champs.message} onChange={changer} className="champ" />
      </div>

      <div className="flex items-start gap-3 text-sm text-gray-600">
        <input type="checkbox" id="rgpd" required className="mt-0.5 h-5 w-5 flex-none accent-primary-600" />
        <span>
          <label htmlFor="rgpd">J&apos;accepte que mes données servent à répondre à ma demande.</label>{' '}
          <Link prefetch={false} href="/politique-confidentialite" className="text-primary-700 underline underline-offset-4">
            Politique de confidentialité
          </Link>
        </span>
      </div>

      {erreur && (
        <p role="alert" className="text-red-700">
          {erreur}
        </p>
      )}

      <button type="submit" disabled={envoi === 'en-cours'} className="bouton-plein w-full sm:w-auto">
        {envoi === 'en-cours' ? 'Envoi en cours' : 'Envoyer le message'}
      </button>
    </form>
  );
}
