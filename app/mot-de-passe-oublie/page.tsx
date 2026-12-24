'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import BoutonGoogle from '@/components/auth/BoutonGoogle';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import { Champ } from '@/components/auth/Champ';
import { useGoogle } from '@/hooks/useGoogle';
import { createClient } from '@/lib/supabase/client';
import { emailValide, lireEmail } from '@/lib/utils/identifiants';

export default function MotDePasseOubliePage() {
  const google = useGoogle();
  const [email, setEmail] = useState('');
  const [erreurEmail, setErreurEmail] = useState<string | null>(null);
  const [erreur, setErreur] = useState<string | null>(null);
  const [envoi, setEnvoi] = useState(false);
  const [envoye, setEnvoye] = useState(false);

  useEffect(() => setEmail(lireEmail()), []);

  const avecGoogle = async () => {
    if (!(await google.ouvrir())) setErreur('Google ne répond pas. Réessayez dans un instant.');
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValide(email)) {
      setErreurEmail('Écrivez votre adresse e-mail en entier.');
      return;
    }
    setErreur(null);
    setEnvoi(true);
    const { error } = await createClient().auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/auth/callback?next=/reinitialiser-mot-de-passe`,
    });
    setEnvoi(false);
    if (error) {
      setErreur(
        /rate limit|seconds/i.test(error.message)
          ? 'Un e-mail vient déjà de partir. Attendez une minute avant d’en demander un autre.'
          : 'L’e-mail n’est pas parti. Vérifiez votre connexion internet, puis réessayez.',
      );
      return;
    }
    setEnvoye(true);
  };

  const retour = (
    <Link prefetch={false} href="/login" className={LIEN}>
      Revenir à la connexion
    </Link>
  );

  if (envoye) {
    return (
      <CadreAuth
        titre="Regardez vos e-mails"
        texte={
          <>
            <p>
              Si un compte existe avec <strong className="break-words text-gray-900">{email.trim()}</strong>, un lien vient de partir à cette adresse.
            </p>
            <p className="mt-3">Rien après 5 minutes&nbsp;? Regardez dans les courriers indésirables (spam).</p>
            <p className="mt-3">Ouvrez le lien sur cet appareil, dans ce même navigateur.</p>
          </>
        }
        pied={retour}
      >
        <button type="button" onClick={() => setEnvoye(false)} className="bouton-discret w-full">
          Corriger l’adresse ou renvoyer
        </button>
      </CadreAuth>
    );
  }

  return (
    <CadreAuth titre="Mot de passe oublié" texte="Nous vous envoyons un lien pour en choisir un nouveau." pied={retour}>
      {erreur && (
        <p role="alert" className="mb-4 rounded-lg border border-red-700 p-4 text-gray-900">
          {erreur}
        </p>
      )}
      <form onSubmit={envoyer} noValidate className="space-y-4">
        <Champ
          libelle="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErreurEmail(null);
          }}
          erreur={erreurEmail}
        />
        <button type="submit" disabled={envoi} className="bouton-plein w-full py-3.5 text-base">
          {envoi && <Loader2 className="h-5 w-5 animate-spin" />}
          Recevoir le lien
        </button>
      </form>
      <div className="mt-6 border-t border-gray-200 pt-5">
        <p className="mb-3 text-gray-700">Compte créé avec Google&nbsp;? Vous n’avez pas de mot de passe.</p>
        <BoutonGoogle onClick={avecGoogle} enCours={google.enCours} principal={false} />
      </div>
    </CadreAuth>
  );
}
