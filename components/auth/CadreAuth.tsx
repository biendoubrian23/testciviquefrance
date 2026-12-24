import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = {
  titre: string;
  texte?: ReactNode;
  children?: ReactNode;
  /** Les liens sous le cadre : « Déjà un compte ? »… */
  pied?: ReactNode;
};

/** La page des écrans de compte : plein écran sur téléphone, un bloc centré sur ordinateur. */
export default function CadreAuth({ titre, texte, children, pied }: Props) {
  return (
    <div className="min-h-dvh bg-white sm:fond-page">
      <div className="mx-auto w-full max-w-md px-5 pb-10 pt-5 sm:pt-14">
        <main className="sm:carte sm:p-8">
          <Link prefetch={false} href="/" className="inline-block">
            <Image src="/logo.png" alt="Test Civique France, accueil" width={585} height={287} priority className="-ml-2 h-[60px] w-auto" />
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{titre}</h1>
          {texte && <div className="mt-1.5 text-gray-600">{texte}</div>}
          {children && <div className="mt-5">{children}</div>}
        </main>
        {pied && <div className="mt-6 space-y-1 border-t border-gray-200 pt-4 text-gray-600 sm:border-0 sm:pt-0 sm:text-center">{pied}</div>}
      </div>
    </div>
  );
}

/** Un lien de texte assez grand pour le doigt. */
export const LIEN = 'inline-block py-2 font-semibold text-primary-700 underline-offset-4 hover:underline';
