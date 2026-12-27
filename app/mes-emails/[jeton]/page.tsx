import Clic from '@/components/ressources/Clic';
import { LienPerdu } from '@/components/ressources/PagePrivee';
import { parJeton } from '@/lib/contacts/base';
import { PRIVEE } from '@/lib/contacts/page';
import MesEmails, { type Ecran } from './MesEmails';

export const metadata = PRIVEE;
export const dynamic = 'force-dynamic';

const ECRANS: Ecran[] = ['date', 'reussi', 'rate', 'continuer', 'effacer'];

type Props = { params: Promise<{ jeton: string }>; searchParams: Promise<{ etat?: string | string[] }> };
/** Où mènent les liens « Arrêter ces e-mails » et « Quel jour passez-vous l'examen ? » d'une personne sans compte. */
export default async function PageMesEmails({ params, searchParams }: Props) {
  const [{ jeton }, { etat }] = await Promise.all([params, searchParams]);
  const p = await parJeton(jeton);
  if (!p) return <LienPerdu />;
  const [nom, domaine] = p.email.split('@');
  return (
    <>
      <Clic />
      <MesEmails
        jeton={jeton}
        ecran={ECRANS.includes(etat as Ecran) ? (etat as Ecran) : 'reglages'}
        actif={(p.accordLe !== null && !p.arrete) || p.rappels}
        accord={p.accordLe !== null}
        examenLe={p.examenLe}
        compte={p.compte}
        paye={p.paye}
        adresse={`${nom.slice(0, 2)}…@${domaine}`}
      />
    </>
  );
}
