'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

/**
 * Les annonces automatiques de Google, sur les articles seulement (24/12/2026).
 * Avant, le script se chargeait partout : au test, à l'inscription, devant les
 * offres et chez les abonnés, où une annonce ferait partir la personne.
 */
export default function PublicitesArticles() {
  const chemin = usePathname();
  if (!chemin.startsWith('/articles/')) return null;
  return (
    <Script
      id="adsense-auto-ads"
      strategy="lazyOnload"
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3632266086082682"
      crossOrigin="anonymous"
    />
  );
}
