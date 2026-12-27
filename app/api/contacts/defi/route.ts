import { NextResponse } from 'next/server';
import { repondre } from '@/lib/contacts/base';
import { JOURS_DEFI } from '@/lib/contacts/cerveau';
import { banqueDuDefi } from '@/lib/questions';
import { QUESTION_PUBLIQUE } from '@/lib/contacts/defi';
import { UUID } from '@/lib/rappels/reglages';
import { checkRateLimit, getIdentifier, RATE_LIMITS, rateLimitResponse } from '@/lib/utils/rate-limit';

/** Une réponse au défi. Sans jeton : la question publique du jour 1, corrigée sans rien garder. */
export async function POST(request: Request) {
  const limite = checkRateLimit(`defi-${getIdentifier(request)}`, RATE_LIMITS.general);
  if (!limite.success) return rateLimitResponse(limite.resetTime);
  const { jeton, jour, choix } = ((await request.json().catch(() => null)) ?? {}) as { jeton?: string; jour?: number; choix?: number };
  const illisible = () => NextResponse.json({ error: 'Rechargez la page et réessayez.' }, { status: 400 });
  if (!Number.isInteger(choix) || choix! < 0 || choix! > 3) return illisible();
  if (jeton === undefined) {
    const q = (await banqueDuDefi()).get(QUESTION_PUBLIQUE)!;
    return NextResponse.json({ bonne: q.bonne, explication: q.explication });
  }
  if (!UUID.test(jeton) || !Number.isInteger(jour) || jour! < 1 || jour! > JOURS_DEFI) return illisible();
  try {
    const rendu = await repondre(jeton, jour!, choix!);
    return rendu ? NextResponse.json({ rendu }) : illisible();
  } catch (e) {
    console.error('Défi :', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'Votre réponse n’a pas été enregistrée. Touchez-la une nouvelle fois.' }, { status: 503 });
  }
}
