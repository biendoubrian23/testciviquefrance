import Link from 'next/link';
import Barre from '@/components/ressources/Barre';
import Clic from '@/components/ressources/Clic';
import JourDefi from '@/components/ressources/JourDefi';
import PagePrivee, { LienPerdu } from '@/components/ressources/PagePrivee';
import { lireJour, parJeton } from '@/lib/contacts/base';
import { cases, JOURS } from '@/lib/contacts/defi';
import { PRIVEE } from '@/lib/contacts/page';

export const metadata = PRIVEE;
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ jeton: string; jour: string }>; searchParams: Promise<{ r?: string | string[] }> };
/** Une question du défi, ouverte depuis l'e-mail. `?r=` : la réponse touchée ; elle ne s'enregistre qu'une fois la page affichée. */
export default async function PageJourDefi({ params, searchParams }: Props) {
  const [{ jeton, jour: texte }, { r }] = await Promise.all([params, searchParams]);
  const jour = JOURS.find((j) => String(j) === texte);
  const p = jour ? await parJeton(jeton) : null;
  if (!jour || !p) return <LienPerdu />;
  const l = await lireJour(p, jour);
  return (
    <PagePrivee>
      <Clic />
      {l ? (
        <JourDefi key={jour} jeton={jeton} jour={jour} question={l.question} deja={l.rendu} touchee={typeof r === 'string' && /^[0-3]$/.test(r) ? Number(r) : null} compte={p.compte} />
      ) : (
        <>
          <h1 className="mb-4 mt-5 text-2xl font-bold text-gray-900">La question {jour} n’est pas encore ouverte</h1>
          <Barre cases={cases(p.defi, Math.max(0, ...p.defi.map((d) => d.jour)) + 1)} />
          <p className="mt-3 text-gray-700">Elle se choisit d’après vos réponses précédentes, et elle arrive par e-mail.</p>
          <Link prefetch={false} href={p.compte ? '/dashboard/entrainement' : '/test-gratuit?c=defi-7-jours&m=site&e=attente'} className="bouton-plein mt-5 w-full py-3.5 text-lg">
            {p.compte ? 'Continuer mon entraînement' : 'En attendant, faire le test gratuit'}
          </Link>
        </>
      )}
    </PagePrivee>
  );
}
