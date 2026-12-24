'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import BoutonGoogle from '@/components/auth/BoutonGoogle';
import CadreAuth, { LIEN } from '@/components/auth/CadreAuth';
import { Champ, ChampMotDePasse } from '@/components/auth/Champ';
import LegalModal from '@/components/ui/LegalModal';
import { useAuth } from '@/contexts/AuthContext';
import { useGoogle } from '@/hooks/useGoogle';
import { testDuCompte } from '@/lib/accueil';
import { conditionsUtilisation, politiqueConfidentialite } from '@/lib/data/legal-content';
import { campagneDeLAdresse, garderCampagne, suivre } from '@/lib/mesure';
import { EXAMEN, GRATUIT } from '@/lib/offres';
import type { ResultatTest } from '@/lib/testGratuit';
import { emailValide, garderEmail, lireEmail, manqueAuMotDePasse, REGLE_MOT_DE_PASSE } from '@/lib/utils/identifiants';

type Erreurs = { email?: string; motDePasse?: string; prenom?: string; envoi?: ReactNode };

export default function SignupPage() {
  const { signUp } = useAuth();
  const router = useRouter();
  const google = useGoogle();
  const [test, setTest] = useState<ResultatTest | null>(null);
  const [parEmail, setParEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [prenom, setPrenom] = useState('');
  const [nouvelles, setNouvelles] = useState(false);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [envoi, setEnvoi] = useState(false);
  const formulaire = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setTest(testDuCompte(null));
    setEmail(lireEmail());
  }, []);

  useEffect(() => {
    if (parEmail) formulaire.current?.querySelector('input')?.focus();
  }, [parEmail]);

  const ouvrirFormulaire = () => {
    setParEmail(true);
    suivre('signup_form_started', campagneDeLAdresse());
  };

  const avecGoogle = async () => {
    setErreurs({});
    suivre('signup_submitted', { method: 'google', ...campagneDeLAdresse() }, true);
    garderCampagne({ test_fait: test !== null });
    if (await google.ouvrir()) return;
    suivre('signup_failed', { error: 'google_auth_error' });
    setErreurs({ envoi: 'Google ne répond pas. Réessayez, ou continuez avec un e-mail.' });
  };

  const envoyer = async (e: React.FormEvent) => {
    e.preventDefault();
    const trouvees: Erreurs = {
      email: emailValide(email) ? undefined : 'Écrivez votre adresse e-mail en entier, par exemple nom@gmail.com.',
      motDePasse: manqueAuMotDePasse(motDePasse) ?? undefined,
      prenom: prenom.trim() ? undefined : 'Écrivez votre prénom.',
    };
    setErreurs(trouvees);
    if (trouvees.email || trouvees.motDePasse || trouvees.prenom) {
      requestAnimationFrame(() => formulaire.current?.querySelector<HTMLInputElement>('[aria-invalid]')?.focus());
      return;
    }

    setEnvoi(true);
    suivre('signup_submitted', { method: 'email', ...campagneDeLAdresse() });
    const { error } = await signUp(email.trim(), motDePasse, prenom.trim(), '', nouvelles);
    if (error) {
      const dejaInscrit = error.message.includes('already registered');
      suivre('signup_failed', { error: dejaInscrit ? 'already_registered' : error.message });
      setErreurs({ envoi: dejaInscrit ? <DejaInscrit email={email} /> : messageDErreur(error.message) });
      setEnvoi(false);
      return;
    }
    suivre('signup_completed', { method: 'email', test_fait: test !== null, ...campagneDeLAdresse() });
    router.push(test ? '/onboarding/resultats' : '/onboarding/quiz');
  };

  const toutJuste = test !== null && test.score === test.total;

  return (
    <CadreAuth
      titre={!test ? 'Créez votre compte gratuit' : toutJuste ? 'Gardez votre résultat' : 'Voyez vos corrections'}
      texte={test ? <VotreScore test={test} /> : `${GRATUIT.themes} quiz, un mini examen et toutes les corrections, sans carte bancaire.`}
      pied={
        <>
          <p>
            Déjà un compte&nbsp;?{' '}
            <Link prefetch={false} href="/login" className={LIEN}>
              Se connecter
            </Link>
          </p>
          {!test && (
            <p>
              <Link prefetch={false} href="/test-gratuit" className={LIEN}>
                Faire d’abord le test, sans inscription
              </Link>
            </p>
          )}
        </>
      }
    >
      {erreurs.envoi && (
        <div role="alert" className="mb-4 rounded-lg border border-red-700 bg-white p-4 text-gray-900">
          {erreurs.envoi}
        </div>
      )}

      <BoutonGoogle onClick={avecGoogle} enCours={google.enCours} principal={!parEmail} />

      {!parEmail ? (
        <>
          <button type="button" onClick={ouvrirFormulaire} className="bouton-discret mt-3 w-full py-3.5 text-base">
            Continuer avec un e-mail
          </button>
          <Conditions className="mt-4" />
        </>
      ) : (
        <form ref={formulaire} onSubmit={envoyer} noValidate className="mt-5 space-y-4 border-t border-gray-200 pt-5">
          <Champ
            libelle="E-mail"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErreurs((x) => ({ ...x, email: undefined }));
            }}
            erreur={erreurs.email}
          />
          <ChampMotDePasse
            libelle="Mot de passe"
            autoComplete="new-password"
            value={motDePasse}
            onChange={(e) => {
              setMotDePasse(e.target.value);
              setErreurs((x) => ({ ...x, motDePasse: undefined }));
            }}
            erreur={erreurs.motDePasse}
            aide={REGLE_MOT_DE_PASSE}
          />
          <Champ
            libelle="Prénom"
            autoComplete="given-name"
            value={prenom}
            onChange={(e) => {
              setPrenom(e.target.value);
              setErreurs((x) => ({ ...x, prenom: undefined }));
            }}
            erreur={erreurs.prenom}
          />
          <label className="flex cursor-pointer items-start gap-3 py-1 text-sm text-gray-700">
            <input type="checkbox" checked={nouvelles} onChange={(e) => setNouvelles(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-primary-600" />
            Recevoir des conseils et des offres par e-mail (facultatif)
          </label>
          <Conditions />
          <button type="submit" disabled={envoi} className="bouton-plein w-full py-3.5 text-base">
            {envoi && <Loader2 className="h-5 w-5 animate-spin" />}
            Créer mon compte gratuit
          </button>
        </form>
      )}
    </CadreAuth>
  );
}

function VotreScore({ test }: { test: ResultatTest }) {
  return (
    <>
      <p>
        Votre score&nbsp;:{' '}
        <strong className="text-gray-900">
          {test.score} sur {test.total}
        </strong>
        . Il faut {Math.ceil(test.total * EXAMEN.ratio)} pour réussir.
      </p>
      <p className="mt-1">Le compte est gratuit, sans carte bancaire.</p>
    </>
  );
}

function DejaInscrit({ email }: { email: string }) {
  return (
    <>
      <p className="font-semibold">Vous avez déjà un compte avec cette adresse.</p>
      <Link prefetch={false} href="/login" onClick={() => garderEmail(email)} className="bouton-plein mt-3 w-full">
        Me connecter
      </Link>
    </>
  );
}

/** L'accord se donne en créant le compte, avec Google comme avec un e-mail : pas de case à cocher. */
function Conditions({ className }: { className?: string }) {
  const [ouvert, setOuvert] = useState<'conditions' | 'confidentialite' | null>(null);
  const texte = ouvert === 'confidentialite' ? politiqueConfidentialite : conditionsUtilisation;
  const lien = 'text-gray-900 underline underline-offset-2';
  return (
    <div className={className}>
      <p className="text-sm text-gray-600">
        En créant votre compte, vous acceptez les{' '}
        <button type="button" onClick={() => setOuvert('conditions')} className={lien}>
          conditions d’utilisation
        </button>{' '}
        et la{' '}
        <button type="button" onClick={() => setOuvert('confidentialite')} className={lien}>
          politique de confidentialité
        </button>
        .
      </p>
      <LegalModal isOpen={ouvert !== null} onClose={() => setOuvert(null)} title={texte.title} lastUpdate={texte.lastUpdate} sections={texte.sections} />
    </div>
  );
}

function messageDErreur(message: string): string {
  if (/password/i.test(message)) return 'Ce mot de passe est trop facile à deviner. Choisissez-en un autre.';
  if (/rate limit|too many|seconds/i.test(message)) return 'Trop d’essais à la suite. Attendez une minute, puis réessayez.';
  if (/email/i.test(message)) return 'Cette adresse e-mail n’est pas acceptée. Vérifiez-la ou essayez-en une autre.';
  return 'Le compte n’a pas pu être créé. Vérifiez votre connexion internet, puis réessayez.';
}
