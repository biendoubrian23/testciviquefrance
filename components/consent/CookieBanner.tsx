'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const CONSENT_KEY = 'tcf_cookie_consent_v1';

type ConsentPrefs = { analytics: boolean; ads: boolean; savedAt: number };

// Appelle la fonction gtag globale définie dans layout.tsx (Google Consent Mode v2).
// gtag() est une fonction déclarée dans un <script> du <head> → disponible sur window.
function updateConsentMode(analytics: boolean, ads: boolean) {
  if (typeof window === 'undefined') return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') {
    gtag('consent', 'update', {
      analytics_storage: analytics ? 'granted' : 'denied',
      ad_storage: ads ? 'granted' : 'denied',
      ad_user_data: ads ? 'granted' : 'denied',
      ad_personalization: ads ? 'granted' : 'denied',
    });
  }
}

/**
 * Une bande basse et courte : la page reste visible et utilisable au-dessus.
 * Refuser demande le même geste qu'accepter, et rien n'est coché d'avance (RGPD).
 */
export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [adsEnabled, setAdsEnabled] = useState(false);
  const bande = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) {
        setVisible(true);
      } else {
        const prefs: ConsentPrefs = JSON.parse(raw);
        updateConsentMode(prefs.analytics, prefs.ads);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  // Permet de rouvrir le bandeau depuis n'importe où (ex. bouton "Gérer les cookies" du footer)
  useEffect(() => {
    const handleOpen = () => {
      setVisible(true);
      setShowDetails(false);
      setAnalyticsEnabled(false);
      setAdsEnabled(false);
    };
    window.addEventListener('tcf:open-cookie-banner', handleOpen);
    return () => window.removeEventListener('tcf:open-cookie-banner', handleOpen);
  }, []);

  // La page gagne en bas la hauteur de la bande : tout reste atteignable en
  // défilant. Un bouton collé en bas de l'écran se pose dessus avec
  // `bottom: var(--bande-cookies, 0px)`.
  useEffect(() => {
    if (!visible || !bande.current) return;
    const racine = document.documentElement;
    const mesurer = () => {
      const hauteur = `${bande.current?.offsetHeight ?? 0}px`;
      racine.style.setProperty('--bande-cookies', hauteur);
      document.body.style.paddingBottom = hauteur;
    };
    const observateur = new ResizeObserver(mesurer);
    observateur.observe(bande.current);
    return () => {
      observateur.disconnect();
      racine.style.removeProperty('--bande-cookies');
      document.body.style.paddingBottom = '';
    };
  }, [visible]);

  const saveConsent = (analytics: boolean, ads: boolean) => {
    const prefs: ConsentPrefs = { analytics, ads, savedAt: Date.now() };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(prefs));
    } catch {
      // storage plein — on continue sans persistence
    }
    updateConsentMode(analytics, ads);
    window.dispatchEvent(new CustomEvent('tcf:consent-updated', { detail: { analytics, ads } }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    // Au-dessus de la barre du bas de l'espace membre (z-index 9999), qui cachait ses boutons.
    <div ref={bande} role="region" aria-label="Choix des cookies" className="fixed inset-x-0 bottom-0 z-[10000] border-t border-gray-300 bg-white text-sm">
      <div
        className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 pt-3 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
      >
        <div className="min-w-0 flex-1">
          <p className="text-gray-700">
            Des cookies pour la mesure d&apos;audience et la publicité&nbsp;?{' '}
            <Link prefetch={false} href="/politique-confidentialite" className="underline underline-offset-2">
              En savoir plus
            </Link>
          </p>
          {showDetails && (
            <div className="mt-2 divide-y divide-gray-200 border-y border-gray-200">
              <p className="py-2.5 text-gray-600">
                <span className="font-semibold text-gray-900">Nécessaires</span>, toujours actifs&nbsp;: connexion et sécurité.
              </p>
              <Choix titre="Mesure d'audience" texte="Google Analytics, PostHog, Ahrefs." coche={analyticsEnabled} onChange={setAnalyticsEnabled} />
              <Choix titre="Publicité" texte="Annonces personnalisées par Google AdSense." coche={adsEnabled} onChange={setAdsEnabled} />
            </div>
          )}
        </div>

        <div className="flex flex-none gap-2">
          <button type="button" onClick={() => saveConsent(false, false)} className="bouton-discret flex-1 px-4 lg:flex-none">
            Refuser
          </button>
          {showDetails ? (
            <button type="button" onClick={() => saveConsent(analyticsEnabled, adsEnabled)} className="bouton-discret flex-1 px-4 lg:flex-none">
              Valider
            </button>
          ) : (
            <button type="button" onClick={() => setShowDetails(true)} className="bouton-discret flex-1 px-4 lg:flex-none">
              Choisir
            </button>
          )}
          <button type="button" onClick={() => saveConsent(true, true)} className="bouton-discret flex-1 px-4 lg:flex-none">
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}

function Choix({ titre, texte, coche, onChange }: { titre: string; texte: string; coche: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-2.5">
      <span className="text-gray-600">
        <span className="font-semibold text-gray-900">{titre}</span>&nbsp;: {texte}
      </span>
      <input type="checkbox" checked={coche} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 flex-none accent-primary-600" />
    </label>
  );
}
