import Link from 'next/link';
import BoutonTest from '@/components/landing/BoutonTest';
import Carrousel from '@/components/landing/Carrousel';
import { EXAMEN } from '@/lib/offres';

/** Le premier écran : ce qu'il faut le jour J, et le test pour savoir où on en est. */
export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-6 sm:px-6 lg:grid-cols-[1fr_minmax(0,30rem)] lg:items-center lg:gap-16 lg:px-8 lg:py-16">
      <div>
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl lg:leading-tight">
          Réussissez votre test civique français
        </h1>
        <p className="mt-3 text-gray-600 sm:text-lg lg:mt-5">
          Le jour de l&apos;examen, il faut {EXAMEN.seuil} bonnes réponses sur {EXAMEN.questions}. Combien en auriez-vous
          aujourd&apos;hui&nbsp;?
        </p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-8">
          <div>
            <BoutonTest source="accueil-haut" className="w-full py-3.5 text-lg" />
            <p className="mt-2 text-center text-sm text-gray-600">10 questions, 2 minutes, sans inscription</p>
          </div>
          <Link prefetch={false} href="/cours" className="bouton-discret py-3.5 sm:self-start sm:px-6 sm:text-lg">
            Voir les cours
          </Link>
        </div>
      </div>
      <Carrousel />
    </section>
  );
}
