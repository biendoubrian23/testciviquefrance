import { Metadata } from 'next';
import { IMAGE_PARTAGE } from '@/lib/seo/constants';

export const metadata: Metadata = {
  title: { absolute: 'À Propos - Test Civique France 2026 | Préparation Naturalisation & Titre de Séjour' },
  description: "Test Civique France, site privé de préparation à l'examen civique 2026 : qui nous sommes, nos sources, notre financement. Naturalisation, carte de séjour pluriannuelle, carte de résident.",
  keywords: [
    'à propos test civique france', 'qui sommes nous', 'plateforme test civique',
    'préparation naturalisation', 'équipe test civique',
    'formation test civique', 'cours naturalisation française',
    // Nouvelle loi immigration
    'loi immigration 2024', 'nouvelle loi immigration', 'réforme immigration france',
    // Titres de séjour
    'préparation titre séjour', 'aide carte séjour', 'accompagnement naturalisation',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/a-propos',
  },
  openGraph: {
    title: 'À Propos - Test Civique France 2026',
    description: "Qui nous sommes, nos sources et notre financement : un site privé pour préparer l'examen civique.",
    url: 'https://www.testciviquefrance.fr/a-propos',
    type: 'website',
    siteName: 'Test Civique France',
    images: [IMAGE_PARTAGE],
  },
};

export default function AProposLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
