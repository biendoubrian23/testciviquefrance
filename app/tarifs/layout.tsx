import { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';
import { TarifsSchemas } from './TarifsSchemas';

const TITRE = 'Tarifs - Test Civique France 2026';
const DESCRIPTION =
  "Préparez l'examen civique : 1 jour gratuit pour tout essayer, puis Standard à 2,99 € ou Premium à 6,99 € par semaine. Pack Examen à 2,50 €, sans abonnement.";

export const metadata: Metadata = {
  title: { absolute: 'Tarifs - Test Civique France 2026 | Préparation Naturalisation & Titre de Séjour' },
  description: DESCRIPTION,
  keywords: [
    'prix test civique france', 'tarifs préparation naturalisation', 'coût test civique',
    'abonnement test civique', 'offre premium test civique',
    'préparation pas cher naturalisation', 'test civique gratuit',
    'préparation examen civique prix', 'examen blanc test civique',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/tarifs',
  },
  openGraph: {
    title: TITRE,
    description: DESCRIPTION,
    url: 'https://www.testciviquefrance.fr/tarifs',
    type: 'website',
    siteName: 'Test Civique France',
    images: [IMAGE_PARTAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITRE,
    description: DESCRIPTION,
    images: [IMAGE_PARTAGE.url],
  },
};

export default function TarifsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TarifsSchemas />
      {children}
    </>
  );
}
