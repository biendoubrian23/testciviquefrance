import { NextResponse } from 'next/server';
import { cliquer, noterOffreVue } from '@/lib/contacts/base';
import { UUID } from '@/lib/rappels/reglages';

/** Un lien d'e-mail vraiment ouvert : la page l'envoie une fois affichée (`components/ressources/Clic.tsx`). Jamais en GET. */
export async function POST(request: Request) {
  const { clic, offre } = ((await request.json().catch(() => null)) ?? {}) as { clic?: string; offre?: string };
  try {
    if (typeof clic === 'string') await cliquer(clic);
    if (typeof offre === 'string' && UUID.test(offre)) await noterOffreVue(offre);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error('Clic :', e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
