'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import BoutonTest from '@/components/landing/BoutonTest';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import type { Article, Category } from '@/lib/data/articles';
import { createClient } from '@/lib/supabase/client';
import { cn } from '@/lib/utils/cn';

type Tri = 'recent' | 'popular';

/** Ce qui s'affiche avant « Voir plus ». Les autres liens restent dans la page, cachés, pour Google. */
const PAR_PAGE = 24;

/** Sans accents ni majuscules : « francais » trouve « Français ». */
const simple = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const jour = (date: string) => new Date(date.split('/').reverse().join('-')).getTime();

/**
 * La liste des articles : recherche, sujet et tri.
 *
 * Composant client : il ne reçoit que les cartes (sans le texte des articles),
 * calculées par la page serveur. Les vues viennent de la table Supabase
 * `article_views`. Pas d'image : les 195 photos se chargeaient d'un coup.
 */
export default function ListeArticles({ allArticles, categories }: { allArticles: Article[]; categories: Category[] }) {
  const [sujet, setSujet] = useState('tous');
  const [tri, setTri] = useState<Tri>('recent');
  const [recherche, setRecherche] = useState('');
  const [limite, setLimite] = useState(PAR_PAGE);
  const [vues, setVues] = useState<Record<string, number>>({});

  useEffect(() => {
    let parti = false;
    createClient()
      .from('article_views')
      .select('slug, views')
      .then(({ data }: { data: { slug: string; views: number | string }[] | null }) => {
        if (!parti && data) setVues(Object.fromEntries(data.map((l) => [l.slug, Number(l.views) || 0])));
      });
    return () => {
      parti = true;
    };
  }, []);

  const articles = useMemo(() => {
    const mots = simple(recherche).split(/\s+/).filter(Boolean);
    return allArticles
      .filter((a) => sujet === 'tous' || a.categorySlug === sujet)
      .filter((a) => {
        const texte = simple(`${a.title} ${a.excerpt}`);
        return mots.every((m) => texte.includes(m));
      })
      .sort((a, b) =>
        tri === 'popular' ? (vues[b.slug] ?? b.views) - (vues[a.slug] ?? a.views) : jour(b.date) - jour(a.date),
      );
  }, [allArticles, sujet, recherche, tri, vues]);

  const changer = (faire: () => void) => {
    faire();
    setLimite(PAR_PAGE);
  };

  const champ =
    'h-12 w-full rounded-lg border border-gray-300 bg-white px-3 text-gray-900 focus:border-primary-600 focus:outline-none focus:ring-1 focus:ring-primary-600';

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6 lg:pt-12">
        <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">Tout savoir sur l&apos;examen civique</h1>
        <p className="mt-3 text-gray-600 sm:text-lg">Démarches, inscription, thèmes de l&apos;examen et actualités.</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
          <input
            type="search"
            value={recherche}
            onChange={(e) => changer(() => setRecherche(e.target.value))}
            placeholder="Chercher un article"
            aria-label="Chercher un article"
            className={champ}
          />
          <select value={sujet} onChange={(e) => changer(() => setSujet(e.target.value))} aria-label="Sujet" className={champ}>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name} ({c.count})
              </option>
            ))}
          </select>
          <select value={tri} onChange={(e) => changer(() => setTri(e.target.value as Tri))} aria-label="Trier" className={champ}>
            <option value="recent">Les plus récents</option>
            <option value="popular">Les plus lus</option>
          </select>
        </div>

        {articles.length === 0 ? (
          <p className="mt-8 text-gray-600">Aucun article ne correspond. Essayez avec un seul mot.</p>
        ) : (
          <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {articles.map((a, i) => (
              <li key={a.slug} className={cn(i >= limite && 'hidden')}>
                <Link prefetch={false} href={`/articles/${a.slug}`} className="group block py-4">
                  <span className="text-sm text-gray-600">
                    {a.category}, {a.date}
                  </span>
                  <h2 className="mt-1 text-lg font-semibold leading-snug text-gray-900 underline-offset-4 group-hover:underline">
                    {a.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-gray-600">{a.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {articles.length > limite && (
          <button type="button" onClick={() => setLimite(limite + PAR_PAGE)} className="bouton-discret mt-6 w-full sm:w-auto">
            Voir plus d&apos;articles
          </button>
        )}

        <section className="carte mt-12 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Auriez-vous l&apos;examen aujourd&apos;hui&nbsp;?</h2>
            <p className="mt-1 text-gray-600">10 questions, 2 minutes, sans inscription.</p>
          </div>
          <BoutonTest source="articles" className="mt-4 w-full sm:mt-0 sm:w-auto sm:flex-none" />
        </section>

        {/* Les pages des rubriques : le filtre ci-dessus ne change que l'affichage, ces pages-là s'indexent (`lib/maillage.ts`). */}
        <nav aria-label="Articles par sujet" className="mt-12">
          <h2 className="text-lg font-bold text-gray-900">Par sujet</h2>
          <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-10">
            {categories
              .filter((c) => c.slug !== 'tous')
              .map((c) => (
                <li key={c.id}>
                  <Link
                    prefetch={false}
                    href={`/articles/rubrique/${c.slug}`}
                    className="block py-2.5 text-gray-700 underline underline-offset-4 hover:text-gray-900"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </>
  );
}
