import { NextResponse } from 'next/server';
import { accepter, arreter, dateExamen, lire, noterDate, noterPaiementOuvert, noterResultat, refuser, reprendre, UUID, type Qui } from '@/lib/rappels/reglages';
import { createClient } from '@/lib/supabase/server';
import { checkRateLimit, getIdentifier, RATE_LIMITS, rateLimitResponse } from '@/lib/utils/rate-limit';

/** Les réglages des rappels. Avec un jeton (lien d'un e-mail), on règle ce qui existe ; donner son accord la première fois demande une session. */
const compteConnecte = async () => (await (await createClient()).auth.getUser()).data.user?.id ?? null;

async function quiDemande(jeton: unknown): Promise<Qui | null> {
  if (typeof jeton === 'string' && UUID.test(jeton)) return { jeton };
  const compte = await compteConnecte();
  return compte ? { compte } : null;
}

export async function GET(request: Request) {
  const qui = await quiDemande(new URL(request.url).searchParams.get('j'));
  if (!qui) return non('Non authentifié', 401);
  const etat = await lire(qui);
  if (!etat && 'jeton' in qui) return non('Lien inconnu', 404);
  return NextResponse.json(etat ?? { actif: false, examenLe: null });
}

export async function POST(request: Request) {
  const limite = checkRateLimit(`rappels-${getIdentifier(request)}`, RATE_LIMITS.general);
  if (!limite.success) return rateLimitResponse(limite.resetTime);

  const corps = ((await request.json().catch(() => null)) ?? {}) as { action?: string; jeton?: string; examenLe?: string; resultat?: string; origine?: string };
  const qui = await quiDemande(corps.jeton);
  if (!qui) return non('Non authentifié', 401);
  const compte = 'compte' in qui ? qui.compte : null;
  const examenLe = dateExamen(corps.examenLe);

  const faire = async (): Promise<boolean | null> => {
    switch (corps.action) {
      case 'accepter':
        return compte ? accepter(compte, corps.origine === 'parametres' ? 'parametres' : 'accueil', examenLe) : reprendre(qui);
      case 'refuser':
        return compte ? refuser(compte) : null;
      case 'arreter':
        return arreter(qui, compte ? 'parametres' : 'lien');
      case 'date':
        return examenLe ? noterDate(qui, examenLe) : null;
      case 'resultat':
        return corps.resultat === 'reussi' || corps.resultat === 'rate' ? noterResultat(qui, corps.resultat) : null;
      case 'paiement':
        return compte ? noterPaiementOuvert(compte) : null;
      default:
        return null;
    }
  };
  const fait = await faire();
  return fait === null ? non('Demande illisible', 400) : NextResponse.json({ ok: fait });
}

const non = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
