'use client';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ErreurChargement from '@/components/entrainement/ErreurChargement';
import LigneNiveau from '@/components/entrainement/LigneNiveau';
import ModaleOffre from '@/components/offres/ModaleOffre';
import { useAcces } from '@/hooks/useAcces';
import { useProgression } from '@/hooks/useProgression';
import { trouverCategorie } from '@/lib/data/categories';
import { suivre } from '@/lib/mesure';
import type { EtatTheme } from '@/lib/progression';
import { NIVEAUX_PAR_THEME, titreDuNiveau } from '@/lib/questions/programme';

/** Pourquoi ce niveau est fermé, et ce que l'essai change, d'après ce qu'il a déjà fait ici. */
function phraseNiveau(etat: EtatTheme): string {
  const premier = etat.niveaux[0];
  return premier.reussi && premier.meilleur
    ? `Vous avez fait ${premier.meilleur.score} sur ${premier.meilleur.total} au niveau 1. L'essai ouvre le niveau 2, puis les suivants.`
    : "Le niveau 1 est gratuit. L'essai ouvre les suivants, un par un.";
}

export default function ThemePage() {
  const { categorieId } = useParams<{ categorieId: string }>();
  const demande = Number(useSearchParams().get('niveau'));
  const router = useRouter();
  const { abonne, tousNiveaux } = useAcces();
  const { etats, erreur, reessayer } = useProgression();
  const [bloque, setBloque] = useState<number | null>(null);
  const categorie = trouverCategorie(categorieId);
  const etat = etats?.[categorieId];
  const gratuit = !abonne && !tousNiveaux;

  useEffect(() => {
    if (!categorie) router.replace('/dashboard/entrainement');
  }, [categorie, router]);

  const montrerOffre = (niveau: number) => {
    suivre('niveau_bloque', { categorieId, niveau });
    setBloque(niveau);
  };

  // Arrivé par l'adresse d'un quiz réservé : l'offre s'ouvre ici, à sa place dans la liste.
  const renvoye = etat && gratuit && demande >= 2 && demande <= NIVEAUX_PAR_THEME ? demande : null;
  useEffect(() => {
    if (renvoye === null) return;
    suivre('niveau_bloque', { categorieId, niveau: renvoye });
    setBloque(renvoye);
  }, [renvoye, categorieId]);

  if (!categorie) return null;

  return (
    <div className="mx-auto max-w-3xl">
      <Link prefetch={false} href="/dashboard/entrainement" className="-ml-1 inline-flex items-center gap-1 py-2 text-sm font-medium text-gray-600 hover:text-gray-900">
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        Tous les thèmes
      </Link>
      <h1 className="text-2xl font-bold text-gray-900">{categorie.court}</h1>
      <p className="mt-1 text-gray-600">{etat ? `${etat.reussis} niveau${etat.reussis > 1 ? 'x réussis' : ' réussi'} sur ${NIVEAUX_PAR_THEME}` : '\u00a0'}</p>

      <div className="mt-4">
        {erreur ? (
          <ErreurChargement onReessayer={reessayer} />
        ) : etat ? (
          <ol className="carte divide-y divide-gray-200 overflow-hidden">
            {etat.niveaux.map((n) => (
              <li key={n.niveau}>
                <LigneNiveau
                  categorieId={categorieId}
                  etat={n}
                  aFaire={n.niveau === etat.prochain}
                  reserve={gratuit && !n.ouvert}
                  proposerEssai={gratuit && etat.prochain === null && n.niveau === 2}
                  onReserve={() => montrerOffre(n.niveau)}
                />
              </li>
            ))}
          </ol>
        ) : (
          <div className="carte h-[30.5rem]" role="status" aria-label="Chargement" />
        )}
      </div>

      {etat && (
        <ModaleOffre
          ouverte={bloque !== null}
          onFermer={() => setBloque(null)}
          source="niveau"
          titre={bloque ? `Niveau ${bloque}\u00a0: ${titreDuNiveau(categorieId, bloque)}` : ''}
          texte={phraseNiveau(etat)}
        />
      )}
    </div>
  );
}
