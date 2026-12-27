import Link from 'next/link';
import Barre from '@/components/ressources/Barre';
import CarresRessources from '@/components/ressources/CarresRessources';
import Clic from '@/components/ressources/Clic';
import PagePrivee, { LienPerdu } from '@/components/ressources/PagePrivee';
import PlanningEntier from '@/components/ressources/PlanningEntier';
import { defiParCourriel, lireLivraison, parJeton, type Fiche } from '@/lib/contacts/base';
import { cases, JOURS, ouverte } from '@/lib/contacts/defi';
import { PRIVEE } from '@/lib/contacts/page';
import { comptePdf, nomDemarche } from '@/lib/contacts/ressources';
import { LISTES } from '@/lib/questions/officielles';
import { aParis } from '@/lib/rappels/decision';

export const metadata = PRIVEE;
export const dynamic = 'force-dynamic';

/** Ce que la personne a demandé. Pour une adresse déjà connue, l'ouvrir confirme la demande (`Clic`, avec `puis`). */
export default async function PageMaRessource({ params }: { params: Promise<{ livraison: string }> }) {
  const { livraison } = await params;
  const l = await lireLivraison(livraison);
  const p = l && (await parJeton(l.jeton));
  if (!l || !p) return <LienPerdu />;
  const auj = aParis(new Date()).jour;
  const d = l.donnees;
  return (
    <PagePrivee>
      <Clic puis={!l.appliquee} />
      {l.ressource === 'pdf' && (
        <>
          <h1 className="mt-5 text-3xl font-bold text-gray-900">Votre PDF est prêt</h1>
          <p className="mt-2 text-gray-700">
            {comptePdf(d.demarche)} questions officielles pour {nomDemarche(d.demarche)}, avec les réponses et leur source.
          </p>
          <a href={LISTES[d.demarche].pdf} target="_blank" rel="noopener" className="bouton-plein mt-5 w-full py-3.5 text-lg">
            Ouvrir le PDF
          </a>
          <p className="mt-2 text-center text-sm text-gray-600">{LISTES[d.demarche].date.replace(/^./, (c) => c.toUpperCase())}.</p>
          <ol className="mt-7 grid gap-3 sm:grid-cols-3">
            {['Cachez la réponse', 'Dites-la à voix haute', 'Cochez si c’est juste'].map((t, i) => (
              <li key={t} className="flex items-center gap-3 rounded-lg bg-gray-100 p-4 font-semibold text-gray-900 sm:flex-col sm:items-start">
                <span className="text-3xl font-bold text-primary-700">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </>
      )}
      {l.ressource === 'planning' && <PlanningEntier livraison={livraison} donnees={d} auj={auj} />}
      {l.ressource === 'defi' && <h1 className="mt-5 text-3xl font-bold text-gray-900">Votre défi 7 jours</h1>}
      {(l.ressource === 'defi' || l.accord) && <Defi p={p} jeton={l.jeton} auj={auj} seul={l.ressource !== 'defi'} />}
      <div className="mt-10 border-t border-gray-200 pt-6 print:hidden">
        <h2 className="mb-4 text-xl font-bold text-gray-900">Gratuit aussi</h2>
        <CarresRessources sauf={l.ressource} />
        <Link prefetch={false} href="/test-gratuit?c=ma-ressource&m=site" className="bouton-discret mt-4 w-full py-3.5 text-base">
          Faire le test de 10 questions
        </Link>
      </div>
    </PagePrivee>
  );
}

/** Où en est le défi, et la question qui attend. */
function Defi({ p, jeton, auj, seul }: { p: Fiche; jeton: string; auj: string; seul: boolean }) {
  const repondu = (j: number) => p.defi.some((d) => d.jour === j && d.choix !== null);
  const ouvert = JOURS.find((j) => !repondu(j) && ouverte(p, j, auj));
  const fini = JOURS.every(repondu);
  const prochain = Math.min(7, Math.max(0, ...p.defi.map((d) => d.jour)) + 1);
  // Avec un autre document, la première question arrive demain : elle ne passe pas devant ce qu'on vient chercher.
  const attend = seul && p.defi.length === 0 && defiParCourriel(p);
  return (
    <section className="mt-6 print:hidden">
      {seul && <h2 className="mb-3 text-xl font-bold text-gray-900">Votre défi 7 jours</h2>}
      <Barre cases={cases(p.defi, fini ? null : (ouvert ?? prochain))} />
      {fini ? (
        <Link prefetch={false} href={`/pour-vous/${jeton}`} className="bouton-plein mt-4 w-full py-3.5 text-lg">
          Voir ma préparation
        </Link>
      ) : ouvert && !attend ? (
        <Link prefetch={false} href={`/defi/${jeton}/${ouvert}`} className="bouton-plein mt-4 w-full py-3.5 text-lg">
          Répondre à la question {ouvert}
        </Link>
      ) : (
        <p className="mt-3 text-gray-700">La question {prochain} arrive dans votre boîte{attend || prochain > 1 ? ' demain' : ''}.</p>
      )}
    </section>
  );
}
