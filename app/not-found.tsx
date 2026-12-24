import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import BoutonTest from '@/components/landing/BoutonTest';

const PAGES = [
  { href: '/articles', nom: 'Les articles' },
  { href: '/eligibilite-examen-civique', nom: 'Suis-je concerné par l\'examen ?' },
  { href: '/cours', nom: 'Les cours' },
  { href: '/tarifs', nom: 'Les tarifs' },
  { href: '/faq', nom: 'Les questions fréquentes' },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto min-h-[60vh] max-w-xl px-4 py-12 sm:py-20">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Cette page n&apos;existe pas</h1>
        <p className="mt-3 text-gray-600">Elle a été déplacée ou l&apos;adresse est fausse.</p>
        <BoutonTest source="404" className="mt-6 w-full sm:w-auto" />
        <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link prefetch={false} href={p.href} className="block py-3 text-gray-900 hover:text-primary-700">
                {p.nom.replace(' ?', '\u00a0?')}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
