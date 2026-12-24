import Link from 'next/link';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import FormulaireContact from './FormulaireContact';

const CONTACT = 'notification@testciviquefrance.fr';

const REPONSES = [
  { href: '/faq#examen', texte: "L'examen civique" },
  { href: '/faq#preparation', texte: 'Se préparer' },
  { href: '/faq#formules', texte: 'Formules et abonnement' },
  { href: '/faq#compte', texte: 'Compte et paiement' },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">Contactez-nous</h1>
        <p className="mt-2 text-gray-600">Nous vous répondons par e-mail.</p>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
          <FormulaireContact />

          <aside>
            <h2 className="font-semibold text-gray-900">La réponse est peut-être déjà là</h2>
            <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
              {REPONSES.map((r) => (
                <li key={r.href}>
                  <Link prefetch={false} href={r.href} className="block py-3 text-primary-700 hover:underline">
                    {r.texte}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-gray-600">
              Vous pouvez aussi écrire à{' '}
              <a href={`mailto:${CONTACT}`} className="break-words underline underline-offset-4">
                {CONTACT}
              </a>
            </p>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
