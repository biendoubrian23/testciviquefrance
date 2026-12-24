import { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';

export const metadata: Metadata = {
  title: { absolute: 'Contact - Test Civique France 2026 | Assistance Naturalisation & Immigration' },
  description: 'Écrivez à Test Civique France : une question sur la préparation au test civique 2026, votre compte, un paiement ou un article du site.',
  keywords: [
    'contact test civique france', 'assistance naturalisation', 'aide test civique',
    'support préparation examen', 'question naturalisation', 'email test civique',
    // Immigration
    'question titre séjour', 'aide immigration france',
    'contact préfecture', 'aide dossier naturalisation', 'question loi immigration',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/contact',
  },
  openGraph: {
    title: 'Contact - Test Civique France 2026',
    description: 'Une question sur la préparation au test civique, votre compte ou un paiement : écrivez-nous.',
    url: 'https://www.testciviquefrance.fr/contact',
    type: 'website',
    siteName: 'Test Civique France',
    images: [IMAGE_PARTAGE],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
