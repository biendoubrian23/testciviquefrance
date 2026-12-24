'use client';

import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { risque } from '@/app/onboarding/_accueil/plan';
import AchatsUnite, { packsDeFiches, type Article } from '@/components/dashboard/AchatsUnite';
import AttenteProfil from '@/components/dashboard/AttenteProfil';
import ManageSubscriptionButton from '@/components/dashboard/ManageSubscriptionButton';
import QuestionsReponses, { type QuestionReponse } from '@/components/landing/QuestionsReponses';
import ChoixOffre from '@/components/offres/ChoixOffre';
import { useAuth } from '@/contexts/AuthContext';
import { useAcces } from '@/hooks/useAcces';
import { useSupabase } from '@/hooks/useSupabase';
import { EXAMEN, FORMULES, GRATUIT, INCLUS } from '@/lib/offres';
import { chargerDroitsExamens, resteEcrit, retourDesExamens, type DroitsExamens } from '@/lib/utils/examCredits';
import { insecable } from '@/lib/utils/typo';

const { premium, standard } = FORMULES;

const QUESTIONS: readonly QuestionReponse[] = [
  {
    question: 'Quand vais-je payer ?',
    reponse: `Le premier jour, 0 €. Ensuite, chaque semaine : ${premium.prix} pour ${premium.nom}, ${standard.prix} pour ${standard.nom}. Si vous arrêtez avant la fin du jour gratuit, vous ne payez rien.`,
  },
  {
    question: 'Comment arrêter ?',
    reponse: 'Sur cette page, touchez « Gérer mon abonnement ». Vous gardez l’accès jusqu’à la fin de la semaine déjà payée.',
  },
  {
    question: 'Que se passe-t-il quand j’arrête ?',
    reponse: 'Votre compte redevient gratuit. Vos résultats, vos fiches et vos examens achetés à l’unité restent.',
  },
  {
    question: 'Est-ce que ce sont les questions de l’examen ?',
    reponse: `Non. Nous écrivons nos questions sur le programme officiel. Les examens blancs ont le même format que le vrai : ${EXAMEN.questions} questions, ${EXAMEN.minutes} minutes, ${EXAMEN.seuil} bonnes réponses pour réussir.`,
  },
];

export default function OffresPage() {
  const { profile } = useAuth();
  const { pret, abonne, formule, tousNiveaux } = useAcces();
  const droits = useDroits(profile?.id);

  if (!pret || !profile) {
    return (
      <div className="mx-auto max-w-2xl">
        <AttenteProfil />
      </div>
    );
  }

  const niveaux: Article = {
    plan: 'unlockLevel',
    nom: 'Avancer dès 5 sur 10',
    detail: 'Le niveau suivant s’ouvre à 5 bonnes réponses au lieu de 8, dans tous les thèmes.',
    acquis: tousNiveaux,
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      {abonne ? (
        <>
          <Abonnement formule={formule === 'premium' ? 'premium' : 'standard'} droits={droits} />
          <section>
            <h2 className="text-lg font-bold text-gray-900">Plus d’examens blancs</h2>
            {formule === 'standard' && <p className="text-gray-600">Si vous prenez Premium, il commence tout de suite et Standard s’arrête.</p>}
            <div className="carte mt-3 p-4 sm:p-5">
              <ChoixOffre source="offres" court />
            </div>
          </section>
        </>
      ) : (
        <section>
          {profile.subscription_status === 'past_due' ? (
            <PaiementRefuse />
          ) : (
            <>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Votre essai gratuit</h1>
              <p className="mt-1 text-gray-600">{aujourdhui(tousNiveaux, droits)}</p>
              <p className="mt-3 font-semibold text-gray-900">{risque(profile.procedure_type ?? null)}</p>
            </>
          )}
          <div className="carte mt-5 p-4 sm:p-5">
            {/* La liste passe sous la carte : le bouton reste visible sans défiler. */}
            <ChoixOffre source="offres" court />
          </div>
          <h2 className="mb-3 mt-8 text-lg font-bold text-gray-900">
            Dans {premium.nom} et {standard.nom}
          </h2>
          <ul className="space-y-2 text-gray-700">
            {INCLUS.map((x) => (
              <li key={x} className="flex gap-2">
                <Check className="mt-1 h-4 w-4 flex-none text-gray-900" aria-hidden="true" />
                {insecable(x)}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-lg font-bold text-gray-900">{abonne ? 'En option' : 'Sans abonnement'}</h2>
        <p className="mb-3 text-gray-600">Vous payez une seule fois.</p>
        <AchatsUnite
          source="offres"
          articles={abonne ? [niveaux] : packsDeFiches({ deux: profile.flashcards_2_themes === true, cinq: profile.flashcards_5_themes === true })}
        />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold text-gray-900">Vos questions</h2>
        <QuestionsReponses questions={QUESTIONS} />
      </section>

      {!abonne && profile.subscription_status !== 'past_due' && <ManageSubscriptionButton texte="Voir mes factures" />}
    </div>
  );
}

/** Les examens restants, relus à chaque visite : le profil en mémoire date d'avant le dernier examen. */
function useDroits(compte: string | undefined): DroitsExamens | null {
  const supabase = useSupabase();
  const [droits, setDroits] = useState<DroitsExamens | null>(null);
  useEffect(() => {
    if (!compte) return;
    // Sans réponse, la page se passe du compte d'examens : il n'est qu'une précision.
    chargerDroitsExamens(supabase, compte).then(setDroits, () => {});
  }, [compte, supabase]);
  return droits;
}

function aujourdhui(tousNiveaux: boolean, droits: DroitsExamens | null): string {
  const niveaux = tousNiveaux ? `tous les niveaux des ${GRATUIT.themes} thèmes` : `le niveau 1 des ${GRATUIT.themes} thèmes`;
  const debut = `Aujourd’hui, vous avez ${niveaux} et un mini examen.`;
  return droits?.achetes ? `${debut} ${resteEcrit(droits)}.` : debut;
}

function Abonnement({ formule, droits }: { formule: 'premium' | 'standard'; droits: DroitsExamens | null }) {
  const { nom, prix, periode, accroche } = FORMULES[formule];
  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Votre abonnement</h1>
      <div className="carte mt-4 p-5">
        <p className="flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="text-lg font-bold text-gray-900">{nom}</span>
          <span className="text-gray-900">
            {prix} {periode}
          </span>
        </p>
        <p className="mt-1 text-gray-600">Tous les niveaux, toutes les fiches de révision et {accroche}.</p>
        {droits && (
          <p className="mt-3 font-medium text-gray-900">
            {droits.disponibles > 0 ? `${resteEcrit(droits)}.` : `Vous avez passé vos examens blancs. ${retourDesExamens(droits)}`}
          </p>
        )}
        {droits?.enEssai && <p className="mt-1 text-gray-600">{finEssai(droits.finPeriode)}</p>}
        <div className="mt-4">
          <ManageSubscriptionButton />
        </div>
      </div>
    </section>
  );
}

/** « Vous êtes en essai gratuit jusqu'au vendredi 25 décembre à 14:30. » Le profil ne dit pas si l'essai est déjà arrêté. */
function finEssai(fin: string | null): string {
  const date = fin ? new Date(fin) : null;
  if (!date || Number.isNaN(date.getTime())) return 'Vous êtes en essai gratuit. L’abonnement commence ensuite, sauf si vous arrêtez avant.';
  const jour = date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const heure = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  return `Votre essai gratuit finit le ${jour} à ${heure}. L’abonnement commence ensuite, sauf si vous arrêtez avant.`;
}

function PaiementRefuse() {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">Votre abonnement</h1>
      <div className="carte mt-4 p-5">
        <p className="font-semibold text-gray-900">Votre dernier paiement n’est pas passé</p>
        <p className="mb-4 mt-1 text-gray-600">Mettez votre carte à jour pour retrouver votre abonnement.</p>
        <ManageSubscriptionButton texte="Changer ma carte" />
      </div>
      <h2 className="mt-8 text-lg font-bold text-gray-900">Ou reprenez une formule</h2>
    </>
  );
}
