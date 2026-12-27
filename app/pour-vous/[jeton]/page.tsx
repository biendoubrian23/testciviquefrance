import Link from 'next/link';
import type { ReactNode } from 'react';
import Clic from '@/components/ressources/Clic';
import LienOffre from '@/components/ressources/LienOffre';
import PagePrivee, { LienPerdu } from '@/components/ressources/PagePrivee';
import { parJeton } from '@/lib/contacts/base';
import { pointsFaibles, situation } from '@/lib/contacts/cerveau';
import { enJours, jourEntier } from '@/lib/contacts/dates';
import { PRIVEE } from '@/lib/contacts/page';
import { POIDS } from '@/lib/contacts/planning';
import { trouverCategorie } from '@/lib/data/categories';
import { conditions, ESSAI_BOUTON, EXAMEN, FORMULES } from '@/lib/offres';
import { CATEGORIE_DU_THEME, NOM_THEME } from '@/lib/questions';

export const metadata = PRIVEE;
export const dynamic = 'force-dynamic';

function Carre({ chiffre, texte, fond, encre, children }: { chiffre: string; texte: string; fond: string; encre: string; children?: ReactNode }) {
  return (
    <li className="flex min-h-[10rem] flex-col rounded-xl p-5" style={{ backgroundColor: fond, color: encre }}>
      <span className="text-4xl font-bold leading-none">{chiffre}</span>
      <span className="mt-auto pt-5 text-lg font-semibold leading-snug">{texte}</span>
      {children}
    </li>
  );
}

/** La page d'une personne : sa date, son point faible, ce que la formule ouvre. Le prix est entier, en petit, sous le bouton. */
export default async function PagePourVous({ params }: { params: Promise<{ jeton: string }> }) {
  const { jeton } = await params;
  const p = await parJeton(jeton);
  if (!p) return <LienPerdu />;
  const { reste, faites, justes } = situation(p, new Date());
  const [faible] = pointsFaibles(p);
  const theme = faible ?? 'principes';
  const c = trouverCategorie(CATEGORIE_DU_THEME[theme])!;
  const avenir = reste !== null && reste >= 0;
  const titre = reste === 0 ? 'C’est aujourd’hui' : avenir ? `Votre examen est dans ${enJours(reste)}` : 'Votre préparation';
  const { premium, standard, examen } = FORMULES;
  return (
    <PagePrivee large>
      <Clic offre={p.paye ? undefined : jeton} />
      <h1 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">
        {p.prenom && avenir ? `${p.prenom}, ${titre[0].toLowerCase()}${titre.slice(1)}` : titre}
      </h1>
      <ul className="mt-5 grid gap-3 sm:grid-cols-3">
        <Carre chiffre={avenir ? enJours(reste) : 'Pas de date'} texte={avenir ? `Examen le ${jourEntier(p.examenLe!)}` : 'Avec elle, tout se règle au bon rythme'} fond="#2563EB" encre="#ffffff">
          <Link prefetch={false} href={`/mes-emails/${jeton}?etat=date`} className="mt-1 py-1 font-semibold underline underline-offset-4">
            {avenir ? 'Changer ma date' : 'Indiquer ma date'}
          </Link>
        </Carre>
        <Carre chiffre={`${POIDS[theme]} sur ${EXAMEN.questions}`} texte={faible ? `Votre point faible : ${NOM_THEME[theme]}` : `Le thème le plus lourd : ${NOM_THEME[theme]}`} fond={c.couleur} encre={c.encre} />
        {faites > 0 ? (
          <Carre chiffre={`${justes} sur ${faites}`} texte={`Vos réponses au défi. Le jour J, il faut ${EXAMEN.seuil} sur ${EXAMEN.questions}`} fond="#1f2937" encre="#ffffff" />
        ) : (
          <Carre chiffre={`${EXAMEN.seuil} sur ${EXAMEN.questions}`} texte={`Ce qu’il faut le jour J, en ${EXAMEN.minutes} minutes`} fond="#1f2937" encre="#ffffff" />
        )}
      </ul>

      {p.paye ? (
        <Link prefetch={false} href="/dashboard/entrainement" className="bouton-plein mt-7 w-full py-3.5 text-lg">
          Continuer mon entraînement
        </Link>
      ) : (
        <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ce que vous ouvrez</h2>
            <ul className="mt-3 divide-y divide-gray-200 border-y border-gray-200">
              {[
                ['600', 'questions, tous les niveaux des 6 thèmes'],
                ['3', `examens blancs par semaine, ${EXAMEN.questions} questions en ${EXAMEN.minutes} minutes`],
                ['1', 'explication à chaque réponse'],
              ].map(([n, t]) => (
                <li key={t} className="flex items-center gap-4 py-3">
                  <span className="w-20 flex-none text-3xl font-bold text-primary-700">{n}</span>
                  <span className="text-gray-900">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-11">
            <LienOffre compte={p.compte}>{ESSAI_BOUTON}</LienOffre>
            <p className="mt-2 text-center text-sm text-gray-600">
              {premium.nom}. {conditions('premium')}
            </p>
            <ul className="mt-6 space-y-2 text-sm text-gray-700">
              {[standard, examen].map((f) => (
                <li key={f.id}>
                  <b>{f.nom}</b>, {f.accroche}. {f.essai ? conditions(f.id) : `${f.prix}, ${f.periode}.`}
                </li>
              ))}
            </ul>
            <Link prefetch={false} href={p.compte ? '/dashboard/examens/mini' : '/test-gratuit?c=pour-vous&m=site&e=bas'} className="bouton-discret mt-6 w-full py-3.5 text-base">
              Pas aujourd’hui, 10 questions gratuites
            </Link>
          </div>
        </div>
      )}
      <Link prefetch={false} href={`/mes-emails/${jeton}`} className="mt-8 inline-block py-2 text-sm text-gray-600 underline underline-offset-4">
        Régler ou arrêter mes e-mails
      </Link>
    </PagePrivee>
  );
}
