import { NextResponse } from 'next/server';
import { passer } from '@/lib/rappels/envoi';

/** Le passage de chaque heure, appelé par le cron du Worker (`cloudflare/worker.mjs`) avec `Authorization: Bearer CRON_SECRET`. */
export async function POST(request: Request) {
  if (!process.env.CRON_SECRET || request.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const bilan = await passer();
    // Que des échecs : le cron doit le voir comme une panne.
    const panne = bilan.erreurs > 0 && Object.keys(bilan.envoyes).length === 0;
    return NextResponse.json(bilan, { status: panne ? 502 : 200 });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
