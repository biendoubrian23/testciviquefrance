'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import BoutonGoogle from '@/components/auth/BoutonGoogle';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import { Champ, ChampMotDePasse } from '@/components/auth/Champ';
import { useAuth } from '@/contexts/AuthContext';
import { useGoogle } from '@/hooks/useGoogle';
import { accueilAFaire } from '@/lib/accueil';
import { suivre } from '@/lib/mesure';
import { createClient } from '@/lib/supabase/client';
import { garderSuite, suiteDeLAdresse } from '@/lib/suite';
import { emailValide, garderEmail, lireEmail } from '@/lib/utils/identifiants';

type Souci = 'identifiants' | 'reseau' | 'google';

const MESSAGES: Record<Exclude<Souci, 'identifiants'>, string> = {
  reseau: 'La connexion n’a pas abouti. Vérifiez votre connexion internet, puis réessayez.',
  google: 'La connexion avec Google n’a pas abouti. Réessayez, ou entrez votre mot de passe ci-dessous.',
};

export default function LoginPage() {
  const { signIn } = useAuth();
  const router = useRouter();
  const google = useGoogle();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreurEmail, setErreurEmail] = useState<string | null>(null);
  const [erreurMotDePasse, setErreurMotDePasse] = useState<string | null>(null);
  const [souci, setSouci] = useState<Souci | null>(null);
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    setEmail(lireEmail());
    // `/auth/callback` renvoie ici quand le retour de Google échoue.
    if (new URLSearchParams(window.location.search).get('error') === 'auth') {
      setSouci('google');
      suivre('login_failed', { error: 'retour_google' });
    }
  }, []);

  const avecGoogle = async () => {
    if (souci === 'identifiants') suivre('login_aide', { choix: 'google' }, true);
    suivre('login_submitted', { method: 'google' }, true);
    garderSuite();
    if (await google.ouvrir()) return;
    suivre('login_failed', { error: 'google_auth_error' });
    setSouci('google');
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    const mauvaisEmail = emailValide(email) ? null : 'Écrivez votre adresse e-mail en entier.';
    const pasDeMotDePasse = motDePasse ? null : 'Écrivez votre mot de passe.';
    setErreurEmail(mauvaisEmail);
    setErreurMotDePasse(pasDeMotDePasse);
    if (mauvaisEmail || pasDeMotDePasse) return;

    setSouci(null);
    setEnvoi(true);
    suivre('login_submitted', { method: 'email' });
    const { error } = await signIn(email.trim(), motDePasse);
    if (error) {
      const refuse = /invalid login|invalid_credentials/i.test(`${error.message} ${(error as { code?: string }).code ?? ''}`);
      suivre('login_failed', { error: refuse ? 'invalid_credentials' : error.message });
      setSouci(refuse ? 'identifiants' : 'reseau');
      setEnvoi(false);
      window.scrollTo({ top: 0 });
      return;
    }
    suivre('login_completed', { method: 'email' });
    router.push(await destination());
  };

  const aide = souci === 'identifiants';
  const ecrit = !aide && (email !== '' || motDePasse !== '');

  return (
    <CadreAuth
      titre="Connexion"
      pied={
        <p>
          Pas encore de compte&nbsp;?{' '}
          <Link prefetch={false} href="/signup" className={LIEN}>
            Créer un compte gratuit
          </Link>
        </p>
      }
    >
      {aide ? (
        <section role="alert" className="carte-douce p-4">
          <h2 className="font-bold text-gray-900">E-mail ou mot de passe incorrect</h2>
          <p className="mb-3 mt-1 text-gray-700">Vous vous étiez peut-être inscrit avec Google&nbsp;: il n’y a alors pas de mot de passe.</p>
          <BoutonGoogle onClick={avecGoogle} enCours={google.enCours} />
          <Link
            prefetch={false}
            href="/mot-de-passe-oublie"
            onClick={() => {
              garderEmail(email);
              suivre('login_aide', { choix: 'mot-de-passe' });
            }}
            className="bouton-discret mt-3 w-full"
          >
            Mot de passe oublié
          </Link>
          <Link
            prefetch={false}
            href="/signup"
            onClick={() => {
              garderEmail(email);
              suivre('login_aide', { choix: 'inscription' });
            }}
            className="bouton-discret mt-3 w-full"
          >
            Créer un compte
          </Link>
        </section>
      ) : (
        <>
          {souci && (
            <p role="alert" className="mb-4 rounded-lg border border-red-700 p-4 text-gray-900">
              {MESSAGES[souci]}
            </p>
          )}
          <BoutonGoogle onClick={avecGoogle} enCours={google.enCours} principal={!ecrit} />
          <p className="mt-2 text-center text-sm text-gray-600">Compte créé avec Google&nbsp;? Utilisez ce bouton.</p>
        </>
      )}

      <form onSubmit={envoyer} noValidate className="mt-5 space-y-4 border-t border-gray-200 pt-5">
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
        <ChampMotDePasse
          libelle="Mot de passe"
          autoComplete="current-password"
          value={motDePasse}
          onChange={(e) => {
            setMotDePasse(e.target.value);
            setErreurMotDePasse(null);
          }}
          erreur={erreurMotDePasse}
        />
        <button type="submit" disabled={envoi} className={ecrit ? 'bouton-plein w-full py-3.5 text-base' : 'bouton-discret w-full py-3.5 text-base'}>
          {envoi && <Loader2 className="h-5 w-5 animate-spin" />}
          Se connecter
        </button>
        {!aide && (
          <Link prefetch={false} href="/mot-de-passe-oublie" onClick={() => garderEmail(email)} className={LIEN}>
            Mot de passe oublié&nbsp;?
          </Link>
        )}
      </form>
    </CadreAuth>
  );
}

/** L'accueil pour un compte neuf qui ne l'a pas fini, sinon la page demandée ou le tableau de bord. Deux secondes au plus : un réseau lent ne retient personne. */
async function destination(): Promise<string> {
  const supabase = createClient();
  const lecture = async () => {
    const { data: session } = await supabase.auth.getSession();
    const compte = session.session?.user;
    if (!compte) return false;
    const { data: profil } = await supabase.from('profiles').select('has_completed_onboarding').eq('id', compte.id).single();
    return accueilAFaire(compte.created_at, profil?.has_completed_onboarding);
  };
  const aFaire = await Promise.race([lecture().catch(() => false), new Promise<boolean>((r) => setTimeout(() => r(false), 2000))]);
  return aFaire ? '/onboarding/quiz' : (suiteDeLAdresse() ?? '/dashboard');
}
