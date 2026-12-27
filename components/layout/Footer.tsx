import Link from 'next/link';
import ManageCookiesButton from '@/components/consent/ManageCookiesButton';

const COLONNES = [
  {
    titre: 'Se préparer',
    liens: [
      { href: '/test-gratuit', texte: 'Test gratuit' },
      { href: '/ressources-gratuites', texte: 'Ressources gratuites' },
      { href: '/cours', texte: 'Cours' },
      { href: '/articles', texte: 'Articles' },
      { href: '/eligibilite-examen-civique', texte: 'Suis-je concerné\u00a0?' },
      { href: '/tarifs', texte: 'Tarifs' },
    ],
  },
  {
    titre: 'Aide',
    liens: [
      { href: '/faq', texte: 'FAQ' },
      { href: '/contact', texte: 'Contact' },
      { href: '/a-propos', texte: 'À propos' },
    ],
  },
  {
    titre: 'Légal',
    liens: [
      { href: '/mentions-legales', texte: 'Mentions légales' },
      { href: '/politique-confidentialite', texte: 'Confidentialité' },
      { href: '/cgu', texte: 'CGU' },
      { href: '/cgv', texte: 'CGV' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 max-w-sm lg:col-span-1">
            <p className="text-lg font-bold text-white">Test Civique France</p>
            <p className="mt-2">
              Un site privé pour préparer l&apos;examen civique. Nous ne sommes pas un service de l&apos;État.
            </p>
          </div>
          {COLONNES.map((c) => (
            <div key={c.titre}>
              <p className="font-semibold text-white">{c.titre}</p>
              <ul className="mt-2">
                {c.liens.map((l) => (
                  <li key={l.href}>
                    <Link prefetch={false} href={l.href} className="inline-block py-2 hover:text-white">
                      {l.texte}
                    </Link>
                  </li>
                ))}
                {c.titre === 'Légal' && (
                  <li className="py-2">
                    <ManageCookiesButton />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-gray-800 pt-6 text-sm">&copy; {new Date().getFullYear()} Test Civique France</p>
      </div>
    </footer>
  );
}
