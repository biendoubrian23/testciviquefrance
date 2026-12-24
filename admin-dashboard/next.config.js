/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Optimisations de performance
  poweredByHeader: false,
  compress: true,
  // Les en-têtes de sécurité que posait Vercel (vercel.json et le HSTS du domaine).
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ];
  },
  // Desactiver les requetes vers vite/dev-sw (proviennent d'un autre projet)
  async rewrites() {
    return [
      // Bloquer les requetes Vite qui viennent d'ailleurs
      {
        source: '/@vite/:path*',
        destination: '/api/not-found',
      },
      {
        source: '/dev-sw.js',
        destination: '/api/not-found',
      },
    ];
  },
};

module.exports = nextConfig;
