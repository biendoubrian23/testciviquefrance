import { NextResponse } from 'next/server';
import { arreter, effacer, noterDate, noterResultat, reprendre } from '@/lib/contacts/base';
import { dateExamen, UUID } from '@/lib/rappels/reglages';
import { checkRateLimit, getIdentifier, RATE_LIMITS, rateLimitResponse } from '@/lib/utils/rate-limit';

/** Ce que la personne décide depuis `/mes-emails/<jeton>` : la date, le résultat, l'arrêt, la reprise, tout effacer. */
export async function POST(request: Request) {
  const limite = checkRateLimit(`contacts-${getIdentifier(request)}`, RATE_LIMITS.general);
  if (!limite.success) return rateLimitResponse(limite.resetTime);
  const { jeton, action, examenLe, resultat } = ((await request.json().catch(() => null)) ?? {}) as { jeton?: string; action?: string; examenLe?: string; resultat?: string };
  if (typeof jeton !== 'string' || !UUID.test(jeton)) return NextResponse.json({ ok: false, error: 'Lien inconnu' }, { status: 400 });
  const date = dateExamen(examenLe);
  const faire = async (): Promise<boolean | null> => {
    switch (action) {
      case 'arreter': return arreter(jeton, 'lien');
      case 'continuer': return reprendre(jeton);
      case 'effacer': return effacer(jeton);
      case 'date': return date ? noterDate(jeton, date) : null;
      case 'resultat': return resultat === 'reussi' || resultat === 'rate' ? noterResultat(jeton, resultat) : null;
      default: return null;
    }
  };
  try {
    const fait = await faire();
    return fait === null ? NextResponse.json({ ok: false, error: 'Demande illisible' }, { status: 400 }) : NextResponse.json({ ok: fait });
  } catch (e) {
    console.error('Contacts, réglage :', e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
