// Plus de service worker PWA (20/11/2026) : il téléchargeait d'avance environ 230 fichiers
// (tous les chunks et les images d'articles) chez chaque visiteur, et de nouveau à chaque
// déploiement. C'était l'essentiel des 2,2 M de requêtes CDN Vercel sur 30 jours.
// `public/sw.js` le désinstalle chez les visiteurs qui l'ont encore.

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true, // Activer la compression gzip

  // Optimisation des images
  images: {
    // In dev behind corporate/self-signed TLS, let the browser fetch remote images directly.
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.testciviquefrance.fr',
        pathname: '/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Next 16 n'accepte plus que les qualités déclarées (80 : components/ui/OptimizedBackgroundImage.tsx).
    qualities: [75, 80],
    minimumCacheTTL: 31536000, // 1 an
    contentDispositionType: 'attachment',
  },

  // Redirections SEO
  async redirects() {
    return [
      // Le domaine nu vers www, en permanent. ⚠️ Au 20/10/2026, cette règle ne
      // joue pas : la réponse 307 sur testciviquefrance.fr vient du réglage de
      // domaine de Vercel (Settings > Domains > testciviquefrance.fr > « Redirect
      // to www »), qui répond avant l'application. Elle prend le relais si ce
      // réglage est retiré ; le bon geste reste de le passer en 308 permanent.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'testciviquefrance.fr' }],
        destination: 'https://www.testciviquefrance.fr/:path*',
        permanent: true,
      },
      // Les doublons fusionnés (docs/seo/JOURNAL.md, gestes `fusionne`) : 301, comme le demande la doctrine.
      // Une seule liste, `scripts/seo/anciennes-adresses.json > redirigees`, que le banc relit aussi
      // (scripts/verifier.mjs) : une fusion s'y ajoute, jamais ici, et toujours vers l'article gardé final
      // (pas de chaîne de redirections).
      ...Object.entries(require('./scripts/seo/anciennes-adresses.json').redirigees).map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301,
      })),
      {
        source: '/prix',
        destination: '/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture',
        permanent: true,
      },
      {
        source: '/tarifs-test-civique',
        destination: '/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture',
        permanent: true,
      },
      {
        source: '/prix-test-civique',
        destination: '/articles/prix-test-civique-2026-cout-tarif-titre-sejour-prefecture',
        permanent: true,
      },
      // Anciennes adresses en 2026 vers l'article en ligne ; trois d'entre elles visent directement l'article gardé des fusions du 20/10/2026, sans chaîne
      {
        source: '/articles/naturalisation-francaise-conditions-demarches-2026',
        destination: '/articles/naturalisation-francaise-2026-delais-conditions-pieges-dossier-complet',
        permanent: true,
      },
      {
        source: '/articles/carte-sejour-pluriannuelle-guide-complet-2026',
        destination: '/articles/carte-sejour-pluriannuelle-guide-complet-2025',
        permanent: true,
      },
      {
        source: '/articles/carte-resident-10-ans-obtention-2026',
        destination: '/articles/carte-resident-10-ans-france-2026-conditions-obtention-refus-prefecture',
        permanent: true,
      },
      {
        source: '/articles/titre-sejour-etudiant-france-guide-2026',
        destination: '/articles/titre-sejour-etudiant-france-guide-2025',
        permanent: true,
      },
      {
        source: '/articles/regroupement-familial-france-procedure-2026',
        destination: '/articles/regroupement-familial-france-2026-guide-complet-conditions-documents-delais',
        permanent: true,
      },
      {
        source: '/articles/questions-frequentes-test-civique-2026',
        destination: '/articles/questions-frequentes-test-civique-2025',
        permanent: true,
      },
      // Redirects anti-thin-content : slugs doublons vers articles riches (AdSense compliance)
      {
        source: '/articles/histoire-france-50-dates-importantes',
        destination: '/articles/histoire-france-dates-cles-test-civique',
        permanent: true,
      },
      {
        source: '/articles/laicite-france-definition-principes-loi-1905',
        destination: '/articles/laicite-france-principe-loi-1905',
        permanent: true,
      },
    ];
  },

  // Headers pour cache et sécurité
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://www.youtube.com https://s.ytimg.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://adservice.google.com https://adservice.google.fr https://fundingchoicesmessages.google.com https://analytics.ahrefs.com https://eu.i.posthog.com https://eu-assets.i.posthog.com",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https: blob: https://www.googletagmanager.com https://www.google-analytics.com https://img.youtube.com https://i.ytimg.com https://www.google.com https://www.google.fr https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://www.gstatic.com https://adservice.google.com https://adservice.google.fr",
              "connect-src 'self' https: wss://*.supabase.co wss://ws-us3.pusher.com",
              "frame-src 'self' https://js.stripe.com https://hooks.stripe.com https://www.googletagmanager.com https://www.youtube.com https://www.youtube-nocookie.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://fundingchoicesmessages.google.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
              "upgrade-insecure-requests"
            ].join('; ')
          }
        ]
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Les PDF se trouvent par leur page, qui dit la date des listes : un PDF seul dans Google vieillirait sans rien dire.
        source: '/ressources/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex' },
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ]
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Cache pour les fonts auto-hébergées par next/font
        source: '/_next/static/media/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Cache pour les fichiers WebP/images locales publiques
        source: '/:path*.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // Cache pour le manifest PWA
        source: '/manifest.json',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400'
          }
        ]
      },
      {
        // Cache pour les fichiers PNG (logo, favicons, og-image)
        source: '/:path*.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        // sw.js désinstalle l'ancien service worker : le navigateur doit toujours relire la dernière version
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-cache'
          }
        ]
      },
      {
        // ads.txt : doit être accessible sans cache agressif pour Google AdSense
        source: '/ads.txt',
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8'
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400'
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*'
          }
        ]
      }
    ]
  },

  compiler: {
    // Les erreurs restent : sans elles, une panne en ligne ne laisse aucune trace dans les journaux du Worker.
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  typescript: {
    // Ignorer les erreurs TypeScript pendant le build si nécessaire
    ignoreBuildErrors: false,
  },

  // Optimisations de performance
  experimental: {
    optimizePackageImports: ['lucide-react', '@heroicons/react', 'posthog-js', '@supabase/ssr', '@supabase/supabase-js'],
  },
};

module.exports = nextConfig;
