'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AlertTriangle, ChevronDown } from 'lucide-react';
import Modale from '@/components/ui/Modale';
import { suivre } from '@/lib/mesure';
import {
  NATIONALITES,
  DEMARCHES,
  MENTIONS_CSP,
  DISPENSES,
  evaluer,
  type Nationalite,
  type Demarche,
  type MentionCsp,
  type Reponses,
  type Resultat,
} from '@/lib/data/eligibilite-examen-civique';

interface EtatFormulaire {
  nationalite: Nationalite | '';
  demarche: Demarche | '';
  mentionCsp: MentionCsp | '';
  age65: boolean;
  protection: boolean;
  santeEmpeche: boolean;
}

const ETAT_INITIAL: EtatFormulaire = {
  nationalite: '',
  demarche: '',
  mentionCsp: '',
  age65: false,
  protection: false,
  santeEmpeche: false,
};

export default function EligibiliteSimulateur() {
  const [form, setForm] = useState<EtatFormulaire>(ETAT_INITIAL);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [resultat, setResultat] = useState<Resultat | null>(null);

  const besoinMention = form.demarche === 'carte_pluriannuelle';
  // Pour un ressortissant européen, la nationalité suffit à conclure.
  const horsChamp = form.nationalite === 'ue' || form.nationalite === 'britannique';

  const maj = <K extends keyof EtatFormulaire>(cle: K, valeur: EtatFormulaire[K]) => {
    setForm((prec) => {
      const suivant = { ...prec, [cle]: valeur };
      // La mention n'a de sens que pour une première carte pluriannuelle.
      if (cle === 'demarche' && valeur !== 'carte_pluriannuelle') suivant.mentionCsp = '';
      return suivant;
    });
    setErreurs((prec) => {
      const copie = { ...prec };
      delete copie[cle];
      delete copie.global;
      return copie;
    });
  };

  const soumettre = (e: React.FormEvent) => {
    e.preventDefault();

    const nouvelles: Record<string, string> = {};
    if (!form.nationalite) nouvelles.nationalite = 'Sélectionnez votre nationalité.';
    if (!horsChamp && !form.demarche) nouvelles.demarche = 'Sélectionnez votre démarche.';
    if (!horsChamp && besoinMention && !form.mentionCsp) {
      nouvelles.mentionCsp = 'Sélectionnez la mention de votre titre.';
    }

    if (Object.keys(nouvelles).length > 0) {
      setErreurs(nouvelles);
      const premier = document.getElementById(`champ-${Object.keys(nouvelles)[0]}`);
      premier?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const reponses: Reponses = {
      nationalite: form.nationalite as Nationalite,
      demarche: (form.demarche || undefined) as Demarche | undefined,
      mentionCsp: (form.mentionCsp || undefined) as MentionCsp | undefined,
      age65: form.age65,
      santeEmpeche: form.santeEmpeche,
      protection: form.protection ? 'protection_internationale' : 'aucune',
    };

    let verdict: Resultat | null = null;
    try {
      verdict = evaluer(reponses);
    } catch (err) {
      console.error('[eligibilite] erreur du moteur de décision', err);
    }

    // Ne jamais échouer en silence : l'utilisateur doit toujours voir quelque chose.
    if (!verdict) {
      setErreurs({
        global:
          "Nous n'avons pas pu analyser cette combinaison. Vérifiez vos réponses ou réinitialisez le formulaire.",
      });
      return;
    }

    setResultat(verdict);
    suivre('eligibilite_simulee', {
      verdict: verdict.verdict,
      nationalite: reponses.nationalite,
      demarche: reponses.demarche,
    });
  };

  const reinitialiser = () => {
    setResultat(null);
    setForm(ETAT_INITIAL);
    setErreurs({});
    document.getElementById('champ-nationalite')?.scrollIntoView({ block: 'center' });
  };

  return (
    <>
      <form onSubmit={soumettre} noValidate className="carte overflow-hidden">
        <div className="space-y-8 p-5 sm:p-8">
          {/* ---------- 1. Nationalité (radio) ---------- */}
          <fieldset id="champ-nationalite">
            <legend className="text-lg font-bold text-gray-900 mb-1">
              <span className="mr-2 text-primary-700">1.</span>
              Quelle est votre nationalité&nbsp;?
            </legend>
            <div className="mt-3 grid sm:grid-cols-2 gap-3">
              {NATIONALITES.map((option) => {
                const actif = form.nationalite === option.valeur;
                return (
                  <label
                    key={option.valeur}
                    className={`flex cursor-pointer gap-3 rounded-lg border p-3.5 hover:border-gray-400 ${
                      actif ? 'border-primary-600 ring-1 ring-primary-600' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="nationalite"
                      value={option.valeur}
                      checked={actif}
                      onChange={() => maj('nationalite', option.valeur)}
                      className="mt-1 w-4 h-4 shrink-0 text-primary-600 border-gray-300 focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="min-w-0">
                      <span className="block font-semibold text-gray-900">
                        {option.label}
                      </span>
                      {option.description && (
                        <span className="mt-0.5 block text-sm text-gray-600">
                          {option.description}
                        </span>
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
            {erreurs.nationalite && <MessageErreur texte={erreurs.nationalite} />}
          </fieldset>

          {/* Note pour les ressortissants hors champ */}
          {horsChamp && (
            <p className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-gray-700">
              Votre nationalité suffit pour répondre. Vous pouvez valider tout de suite.
            </p>
          )}

          {/* ---------- 2. Démarche (liste déroulante) ---------- */}
          <fieldset id="champ-demarche" className={horsChamp ? 'opacity-50' : ''}>
            <legend className="text-lg font-bold text-gray-900 mb-1">
              <span className="mr-2 text-primary-700">2.</span>
              Quelle démarche préparez-vous&nbsp;?
            </legend>
            <SelectChamp
              id="demarche"
              value={form.demarche}
              onChange={(v) => maj('demarche', v as Demarche)}
              placeholder="Choisissez votre démarche"
              options={DEMARCHES}
              invalide={Boolean(erreurs.demarche)}
            />
            {erreurs.demarche && <MessageErreur texte={erreurs.demarche} />}
          </fieldset>

          {/* ---------- 3. Mention du titre (conditionnel) ---------- */}
          {besoinMention && !horsChamp && (
            <fieldset id="champ-mentionCsp">
              <legend className="text-lg font-bold text-gray-900 mb-1">
                <span className="mr-2 text-primary-700">3.</span>
                Quelle est la mention de votre titre&nbsp;?
              </legend>
              <div className="mt-3 space-y-3">
                {MENTIONS_CSP.map((option) => {
                  const actif = form.mentionCsp === option.valeur;
                  return (
                    <label
                      key={option.valeur}
                      className={`flex cursor-pointer gap-3 rounded-lg border p-3.5 hover:border-gray-400 ${
                        actif ? 'border-primary-600 ring-1 ring-primary-600' : 'border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="mentionCsp"
                        value={option.valeur}
                        checked={actif}
                        onChange={() => maj('mentionCsp', option.valeur)}
                        className="mt-1 w-4 h-4 shrink-0 text-primary-600 border-gray-300 focus:ring-primary-500 focus:ring-2"
                      />
                      <span className="min-w-0">
                        <span className="block font-semibold text-gray-900">
                          {option.label}
                        </span>
                        {option.description && (
                          <span className="mt-0.5 block text-sm text-gray-600">
                            {option.description}
                          </span>
                        )}
                      </span>
                    </label>
                  );
                })}
              </div>
              {erreurs.mentionCsp && <MessageErreur texte={erreurs.mentionCsp} />}
            </fieldset>
          )}

          {/* ---------- 4. Dispenses (cases à cocher) ---------- */}
          <fieldset className={horsChamp ? 'opacity-50' : ''}>
            <legend className="text-lg font-bold text-gray-900 mb-1">
              <span className="mr-2 text-primary-700">{besoinMention && !horsChamp ? '4.' : '3.'}</span>
              Êtes-vous dans l&apos;un de ces cas&nbsp;?
            </legend>
            <p className="mb-3 text-gray-600">Ne cochez rien si rien ne correspond.</p>

            <div className="space-y-3">
              {DISPENSES.map((dispense) => {
                const actif = form[dispense.id];
                return (
                  <label
                    key={dispense.id}
                    className={`flex cursor-pointer gap-3 rounded-lg border p-3.5 hover:border-gray-400 ${
                      actif ? 'border-primary-600 ring-1 ring-primary-600' : 'border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      name={dispense.id}
                      checked={actif}
                      onChange={(e) => maj(dispense.id, e.target.checked)}
                      className="mt-1 w-4 h-4 shrink-0 text-primary-600 border-gray-300 focus:ring-primary-500 focus:ring-2"
                    />
                    <span className="min-w-0">
                      <span className="block font-semibold text-gray-900">
                        {dispense.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-gray-600">
                        {dispense.description}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* ---------- Validation ---------- */}
        <div className="border-t border-gray-200 p-5 sm:px-8">
          {erreurs.global && (
            <p className="mb-4 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">
              {erreurs.global}
            </p>
          )}
          <button type="submit" className="bouton-plein w-full py-3.5 text-lg">
            Voir ma réponse
          </button>
        </div>
      </form>

      <p className="mt-4 text-sm text-gray-600">
        Une indication fondée sur les textes en vigueur. En cas de doute, demandez à votre préfecture.
      </p>

      {resultat && <FenetreResultat resultat={resultat} onFermer={() => setResultat(null)} onRecommencer={reinitialiser} />}
    </>
  );
}

// ---------------------------------------------------------------------------
// Sous-composants
// ---------------------------------------------------------------------------

function MessageErreur({ texte }: { texte: string }) {
  return (
    <p className="flex items-center gap-1.5 mt-3 text-sm text-red-600" role="alert">
      <AlertTriangle className="w-4 h-4 shrink-0" />
      {texte}
    </p>
  );
}

function SelectChamp({
  id,
  value,
  onChange,
  placeholder,
  options,
  invalide,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: { valeur: string; label: string }[];
  invalide?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-3 w-full cursor-pointer appearance-none rounded-lg border bg-white px-4 py-3.5 pr-12 focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600 ${
          invalide ? 'border-red-400' : 'border-gray-300 hover:border-gray-400'
        } ${value ? 'text-gray-900' : 'text-gray-600'}`}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.valeur} value={option.valeur}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="w-5 h-5 text-gray-400 absolute bottom-4 right-4 pointer-events-none" />
    </div>
  );
}

function FenetreResultat({
  resultat,
  onFermer,
  onRecommencer,
}: {
  resultat: Resultat;
  onFermer: () => void;
  onRecommencer: () => void;
}) {
  const dispense = resultat.verdict !== 'concerne' && resultat.verdict !== 'a_confirmer';
  const suite = (destination: string) => () => suivre('cta_clic', { source: `eligibilite-${resultat.verdict}`, destination });

  return (
    <Modale
      ouverte
      large
      onFermer={onFermer}
      titre={resultat.titre}
      texte={resultat.resume}
      pied={
        <>
          <Link
            prefetch={false}
            href="/test-gratuit?c=eligibilite&m=site&e=resultat"
            onClick={suite('test-gratuit')}
            className={`${dispense ? 'bouton-discret' : 'bouton-plein'} w-full py-3.5 text-lg`}
          >
            {dispense ? 'Me tester quand même' : 'Voir si j’aurais l’examen'}
          </Link>
          <p className="mt-2 text-center text-sm text-gray-600">10 questions, 2 minutes, sans inscription</p>
        </>
      }
    >
      <h3 className="font-semibold text-gray-900">Pourquoi</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-gray-700 marker:text-gray-400">
        {resultat.motifs.map((motif, i) => (
          <li key={i}>{motif}</li>
        ))}
      </ul>
      {resultat.avertissement && (
        <p className="mt-5 rounded-lg border border-gray-300 bg-gray-50 p-4 text-gray-800">
          <strong className="font-semibold">À savoir&nbsp;: </strong>
          {resultat.avertissement}
        </p>
      )}
      <div className="mt-5 divide-y divide-gray-200 border-t border-gray-200">
        <Link
          prefetch={false}
          href={
            dispense
              ? '/articles/dispense-examen-civique-2026-qui-est-exempte-age-refugie-accords'
              : '/articles/inscription-test-civique-2026-ou-quand-comment-sinscrire'
          }
          onClick={suite('article')}
          className="block py-3 text-primary-700 underline underline-offset-4"
        >
          {dispense ? 'Comprendre les dispenses' : 'Comment s’inscrire à l’examen officiel'}
        </Link>
        <button type="button" onClick={onRecommencer} className="block w-full py-3 text-left text-gray-700 underline underline-offset-4">
          Recommencer
        </button>
      </div>
      <p className="text-sm text-gray-500">Source&nbsp;: {resultat.reference}</p>
    </Modale>
  );
}
