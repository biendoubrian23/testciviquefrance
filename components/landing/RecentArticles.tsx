import Link from 'next/link';
import { allArticles } from '@/lib/data/articles';

/** Les six derniers articles. Composant serveur : le texte des articles ne part pas dans le navigateur. */
export default function RecentArticles() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Nos derniers articles</h2>
      <ul className="mt-6 grid gap-x-10 border-b border-gray-200 md:grid-cols-2">
        {allArticles.slice(0, 6).map((article) => (
          <li key={article.slug} className="border-t border-gray-200">
            <Link prefetch={false} href={`/articles/${article.slug}`} className="group block py-4">
              <span className="text-sm text-gray-600">
                {article.category}, {article.date}
              </span>
              <h3 className="mt-1 font-semibold text-gray-900 underline-offset-4 group-hover:underline">{article.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <Link prefetch={false} href="/articles" className="bouton-discret mt-6 w-full sm:w-auto">
        Voir tous les articles
      </Link>
    </section>
  );
}
