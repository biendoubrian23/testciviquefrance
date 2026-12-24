import { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';

export const metadata: Metadata = {
  title: { absolute: 'FAQ Test Civique 2026 : 40 QCM, Seuil 80%, Naturalisation & Titre de Séjour' },
  description: 'Réponses claires sur le test civique 2026 : combien de questions, comment réussir à 80%, qui est concerné (naturalisation, carte de résident, titre séjour). Faites le test gratuit.',
  keywords: [
    'FAQ test civique', 'questions fréquentes naturalisation', 'comment passer test civique',
    'combien questions test civique', 'seuil réussite test civique', 'durée test civique',
    'où passer test civique', 'inscription test civique', 'résultats test civique',
    'attestation test civique', 'quand passer test civique', 'difficulté test civique',
    // Nouvelle loi immigration
    'FAQ loi immigration 2024', 'questions nouvelle loi immigration', 'changements immigration',
    // Titres de séjour
    'FAQ titre séjour', 'questions carte séjour', 'renouvellement titre séjour',
    'FAQ carte résident', 'questions naturalisation française',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/faq',
  },
  openGraph: {
    title: 'FAQ - Test Civique France 2026',
    description: 'Questions fréquentes : test civique, nouvelle loi immigration, titre de séjour, naturalisation.',
    url: 'https://www.testciviquefrance.fr/faq',
    type: 'website',
    siteName: 'Test Civique France',
    images: [IMAGE_PARTAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQ Test Civique France 2026',
    description: 'Réponses à toutes vos questions sur le test civique, la loi immigration et les titres de séjour.',
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}
