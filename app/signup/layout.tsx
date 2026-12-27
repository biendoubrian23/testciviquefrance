import { Metadata } from 'next';
import Clic from '@/components/ressources/Clic';

export const metadata: Metadata = {
  title: 'Inscription - Test Civique France',
  robots: { index: false, follow: false },
};

export default function SignupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Clic />
      {children}
    </>
  );
}
