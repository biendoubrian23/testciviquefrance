import { NextResponse } from 'next/server';
import { arreter } from '@/lib/contacts/base';
import { UUID } from '@/lib/rappels/reglages';

/** Le bouton « Se désabonner » que Gmail et les autres affichent en haut de l'e-mail (RFC 8058) : un seul appui, sans page. */
export async function POST(request: Request) {
  const jeton = new URL(request.url).searchParams.get('j') ?? '';
  if (!UUID.test(jeton)) return NextResponse.json({ error: 'Lien inconnu' }, { status: 400 });
  return NextResponse.json({ ok: await arreter(jeton, 'messagerie') });
}

/** Ouvert à la main : la page qui demande avant d'arrêter. Un antivirus qui visite les liens n'arrête donc rien. */
export function GET(request: Request) {
  const url = new URL(request.url);
  const jeton = url.searchParams.get('j') ?? '';
  return NextResponse.redirect(`${url.origin}/mes-emails/${UUID.test(jeton) ? jeton : 'inconnu'}`);
}
