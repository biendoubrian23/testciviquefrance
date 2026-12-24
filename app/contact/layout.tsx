import { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';

export const metadata: Metadata = {
  title: 'Contact - Test Civique France 2026 | Assistance Naturalisation & Immigration',
  description: 'Contactez Test Civique France pour toute question sur la préparation au test civique 2026. Support 7j/7. Aide naturalisation, titre de séjour, étudiants étrangers, nouvelle loi immigration.',
  keywords: [
    'contact test civique france', 'assistance naturalisation', 'aide test civique',
    'support préparation examen', 'question naturalisation', 'email test civique',
    // Immigration et étudiants
    'aide étudiant étranger', 'question titre séjour', 'aide immigration france',
    'contact préfecture', 'aide dossier naturalisation', 'question loi immigration',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/contact',
  },
  openGraph: {
    title: 'Contact - Test Civique France 2026',
    description: 'Contactez notre équipe pour toute question sur le test civique, la naturalisation et les titres de séjour.',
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
