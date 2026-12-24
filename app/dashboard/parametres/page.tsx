'use client';

import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import ManageSubscriptionButton from '@/components/dashboard/ManageSubscriptionButton';
import ReglageRappels from '@/components/dashboard/ReglageRappels';
import SuppressionCompte from '@/components/dashboard/SuppressionCompte';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useSupabase } from '@/hooks/useSupabase';
import { FORMULES } from '@/lib/offres';

export default function ParametresPage() {
  const { profile, signOut } = useAuth();
  const { pret, abonne, formule } = useAcces();

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>

      <section className="carte mt-5 p-5">
        <h2 className="text-lg font-bold text-gray-900">Vos informations</h2>
        {/* Le profil arrive après la page : sans lui, les champs resteraient vides et effaceraient le nom. */}
        {profile ? (
          <Informations key={profile.id} userId={profile.id} email={profile.email} prenom={profile.prenom ?? ''} nom={profile.nom ?? ''} />
        ) : (
          <div className="h-56" role="status" aria-label="Chargement" />
        )}
      </section>

      {abonne && formule !== 'gratuit' && (
        <section className="carte mt-4 p-5">
          <h2 className="text-lg font-bold text-gray-900">Votre abonnement {FORMULES[formule].nom}</h2>
          <p className="mb-4 mt-1 text-gray-600">Changez de carte, ou arrêtez quand vous voulez.</p>
          <ManageSubscriptionButton />
        </section>
      )}

      {/* Un abonné ne reçoit pas de rappels : ils servent à ceux qui préparent l'examen sans abonnement. */}
      {pret && !abonne && <ReglageRappels />}

      <ul className="mt-6 text-sm font-medium text-gray-700">
        <li>
          <Link prefetch={false} href="/mot-de-passe-oublie" className="inline-block py-2.5 underline-offset-4 hover:underline">
            Changer mon mot de passe
          </Link>
        </li>
        <li>
          <button type="button" onClick={signOut} className="py-2.5 underline-offset-4 hover:underline">
            Se déconnecter
          </button>
        </li>
        <li>
          <SuppressionCompte abonne={abonne} />
        </li>
      </ul>
    </div>
  );
}

type Champs = { userId: string; email: string; prenom: string; nom: string };

function Informations({ userId, email, prenom: prenomActuel, nom: nomActuel }: Champs) {
  const { refreshProfile } = useAuth();
  const supabase = useSupabase();
  const [prenom, setPrenom] = useState(prenomActuel);
  const [nom, setNom] = useState(nomActuel);
  const [etat, setEtat] = useState<'repos' | 'envoi' | 'fait' | 'erreur'>('repos');

  const enregistrer = async (e: React.FormEvent) => {
    e.preventDefault();
    setEtat('envoi');
    const { data, error } = await supabase
      .from('profiles')
      .update({ prenom: prenom.trim(), nom: nom.trim(), updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select('id');
    if (error || !data?.length) {
      setEtat('erreur');
      return;
    }
    await refreshProfile();
    setEtat('fait');
  };

  const saisir = (regler: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    regler(e.target.value);
    setEtat('repos');
  };

  return (
    <form onSubmit={enregistrer} className="mt-4 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-gray-700">
          Prénom
          <input type="text" autoComplete="given-name" value={prenom} onChange={saisir(setPrenom)} className="champ mt-1.5 font-normal" />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Nom
          <input type="text" autoComplete="family-name" value={nom} onChange={saisir(setNom)} className="champ mt-1.5 font-normal" />
        </label>
      </div>
      <p className="text-sm text-gray-600">
        Adresse e-mail&nbsp;: <span className="inline-block max-w-full break-words font-medium text-gray-900">{email}</span>
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" disabled={etat === 'envoi'} className="bouton-plein w-full sm:w-auto">
          {etat === 'envoi' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
          Enregistrer
        </button>
        <p role="status" className={etat === 'erreur' ? 'text-sm font-medium text-red-700' : 'text-sm font-medium text-green-700'}>
          {etat === 'fait' && 'Vos informations sont enregistrées.'}
          {etat === 'erreur' && "L'enregistrement n'a pas marché. Réessayez."}
        </p>
      </div>
    </form>
  );
}
