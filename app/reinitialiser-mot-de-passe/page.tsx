'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import { ChampMotDePasse } from '@/components/auth/Champ';
import { createClient } from '@/lib/supabase/client';
import { manqueAuMotDePasse, REGLE_MOT_DE_PASSE } from '@/lib/utils/identifiants';

type Etat = 'verification' | 'formulaire' | 'lien-expire' | 'change';

/** La page où mène le lien reçu par e-mail, une fois la session ouverte par `/auth/callback`. */
export default function ReinitialiserMotDePassePage() {
  const [etat, setEtat] = useState<Etat>('verification');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    createClient()
      .auth.getSession()
      .then(({ data }: { data: { session: unknown } }) => setEtat(data.session ? 'formulaire' : 'lien-expire'))
      .catch(() => setEtat('lien-expire'));
  }, []);

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    const manque = manqueAuMotDePasse(motDePasse);
    setErreur(manque);
    if (manque) return;
    setEnvoi(true);
    const { error } = await createClient().auth.updateUser({ password: motDePasse });
    setEnvoi(false);
    if (error) setErreur(messageDErreur(error.message));
    else setEtat('change');
  };

  if (etat === 'verification') {
    return (
      <CadreAuth titre="Nouveau mot de passe">
        <Loader2 className="h-6 w-6 animate-spin text-gray-500" aria-label="Vérification du lien" />
      </CadreAuth>
    );
  }

  if (etat === 'lien-expire') {
    return (
      <CadreAuth
        titre="Ce lien ne marche plus"
        texte="Il a expiré, a déjà servi, ou s’est ouvert dans un autre navigateur que celui de la demande."
        pied={
          <Link prefetch={false} href="/login" className={LIEN}>
            Revenir à la connexion
          </Link>
        }
      >
        <Link prefetch={false} href="/mot-de-passe-oublie" className="bouton-plein w-full py-3.5 text-base">
          Recevoir un nouveau lien
        </Link>
      </CadreAuth>
    );
  }

  if (etat === 'change') {
    return (
      <CadreAuth titre="Mot de passe changé" texte="Utilisez-le à votre prochaine connexion.">
        <Link prefetch={false} href="/dashboard" className="bouton-plein w-full py-3.5 text-base">
          Continuer mon entraînement
        </Link>
      </CadreAuth>
    );
  }

  return (
    <CadreAuth titre="Nouveau mot de passe">
      <form onSubmit={envoyer} noValidate className="space-y-4">
        <ChampMotDePasse
          libelle="Choisissez un mot de passe"
          autoComplete="new-password"
          value={motDePasse}
          onChange={(e) => {
            setMotDePasse(e.target.value);
            setErreur(null);
          }}
          erreur={erreur}
          aide={REGLE_MOT_DE_PASSE}
        />
        <button type="submit" disabled={envoi} className="bouton-plein w-full py-3.5 text-base">
          {envoi && <Loader2 className="h-5 w-5 animate-spin" />}
          Enregistrer
        </button>
      </form>
    </CadreAuth>
  );
}

function messageDErreur(message: string): string {
  if (/different from the old/i.test(message)) return 'C’est déjà votre mot de passe. Choisissez-en un autre.';
  if (/password/i.test(message)) return 'Ce mot de passe est trop facile à deviner. Choisissez-en un autre.';
  return 'Le mot de passe n’a pas été enregistré. Vérifiez votre connexion internet, puis réessayez.';
}
