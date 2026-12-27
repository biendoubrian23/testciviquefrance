import type { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';

const SITE = 'https://www.testciviquefrance.fr';

/** Les balises d'une page de ressource : les mêmes champs que `/test-gratuit`. */
export function balises(chemin: string, titre: string, description: string): Metadata {
  const url = SITE + chemin;
  return {
    title: { absolute: titre },
    description,
    alternates: { canonical: url },
    openGraph: { title: titre, description, url, type: 'website', siteName: 'Test Civique France', images: [IMAGE_PARTAGE] },
    twitter: { card: 'summary_large_image', title: titre, description, images: [IMAGE_PARTAGE.url] },
  };
}

/** Une page privée, ouverte depuis un e-mail : ni moteur de recherche, ni adresse transmise à un autre site. */
export const PRIVEE: Metadata = { title: { absolute: 'Test Civique France' }, robots: { index: false, follow: false }, referrer: 'no-referrer' };

/** La ressource et le chemin jusqu'à elle, pour les moteurs. */
export const schemaRessource = (chemin: string, nom: string, description: string, type: string, plus: object = {}) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LearningResource',
      '@id': `${SITE}${chemin}#ressource`,
      name: nom,
      description,
      url: SITE + chemin,
      inLanguage: 'fr-FR',
      isAccessibleForFree: true,
      learningResourceType: type,
      about: { '@type': 'Thing', name: 'Examen civique' },
      provider: { '@id': `${SITE}/#organization` },
      dateModified: '2026-12-27',
      ...plus,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
        ...(chemin === '/ressources-gratuites' ? [] : [{ '@type': 'ListItem', position: 2, name: 'Ressources gratuites', item: `${SITE}/ressources-gratuites` }]),
        { '@type': 'ListItem', position: chemin === '/ressources-gratuites' ? 2 : 3, name: nom, item: SITE + chemin },
      ],
    },
  ],
});
