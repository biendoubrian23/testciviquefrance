import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { questionsDesRappels } from '@/lib/questions';
import Correction from './Correction';

export const metadata: Metadata = { title: 'La question du jour', robots: { index: false, follow: true } };
export const dynamicParams = false;
export const generateStaticParams = async () => (await questionsDesRappels()).map((_, i) => ({ numero: String(i + 1) }));

/** La correction d'une question reçue par e-mail : la réponse touchée est dans l'adresse (`?r=2`), sans connexion. */
export default async function PageQuestion({ params }: { params: Promise<{ numero: string }> }) {
  const numero = Number((await params).numero);
  const question = (await questionsDesRappels())[numero - 1];
  if (!question) notFound();
  return (
    <Suspense>
      <Correction question={question} numero={numero} />
    </Suspense>
  );
}
