import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getAuthorBySlug, getAllAuthors } from '@/lib/data/authors';
import { allArticles } from '@/lib/data/articles';
import { SEO_CONFIG } from '@/lib/seo/constants';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllAuthors().map((author) => ({
    slug: author.slug,
  }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return { title: 'Auteur non trouvé' };
  }

  const canonicalUrl = `${SEO_CONFIG.siteUrl}/auteurs/${author.slug}`;

  return {
    title: `${author.name}, ${author.role} | ${SEO_CONFIG.siteName}`,
    description: author.bio.substring(0, 160),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: `${author.name}, ${author.role}`,
      description: author.bio.substring(0, 160),
      url: canonicalUrl,
      siteName: SEO_CONFIG.siteName,
      type: 'profile',
    },
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  // Articles écrits par cet auteur (tous les articles actuels)
  const authorArticles = allArticles.slice(0, 20);

  // JSON-LD Person schema
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    url: `${SEO_CONFIG.siteUrl}/auteurs/${author.slug}`,
    jobTitle: author.role,
    description: author.bio,
    worksFor: {
      '@type': 'Organization',
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
    },
    knowsAbout: author.expertise,
    ...(author.linkedin && { sameAs: [author.linkedin] }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Header />
      <main className="mx-auto min-h-screen max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
        <h1 className="text-[1.75rem] font-bold leading-tight text-gray-900 sm:text-4xl">{author.name}</h1>
        <p className="mt-1 text-gray-500">{author.role}</p>
        <p className="mt-4 leading-relaxed text-gray-700">{author.bio}</p>
        {author.linkedin && (
          <a
            href={author.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block font-medium text-primary-700 underline underline-offset-4"
          >
            LinkedIn
          </a>
        )}

        <h2 className="mt-8 font-semibold text-gray-900">Ses sujets</h2>
        <p className="mt-1 leading-relaxed text-gray-700">{author.expertise.join(', ')}.</p>

        <h2 className="mt-12 text-xl font-bold text-gray-900 sm:text-2xl">Ses articles récents</h2>
        <ul className="mt-4 divide-y divide-gray-200 border-y border-gray-200">
          {authorArticles.map((article) => (
            <li key={article.slug}>
              <Link prefetch={false} href={`/articles/${article.slug}`} className="group block py-4">
                <span className="text-sm text-gray-500">{article.category}</span>
                <h3 className="font-semibold text-gray-900 group-hover:text-primary-700">{article.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">{article.excerpt}</p>
                <p className="mt-1.5 text-sm text-gray-400">{article.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
