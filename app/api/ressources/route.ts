import { after, NextResponse } from 'next/server';
import { livrer, placePourLivrer, ranger } from '@/lib/contacts/base';
import { estRessource } from '@/lib/contacts/ressources';
import { checkRateLimit, getIdentifier, rateLimitResponse } from '@/lib/utils/rate-limit';

const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,24}$/i;
const non = (error: string, status = 400) => NextResponse.json({ error }, { status });

/**
 * Une ressource demandée. La réponse est la même pour une adresse neuve, connue, ou qui a dit stop : rien ici ne
 * révèle si quelqu'un est inscrit. L'e-mail part après la réponse ; s'il échoue, le passage de l'heure le reprend.
 */
export async function POST(request: Request) {
  const limite = checkRateLimit(`ressources-${getIdentifier(request)}`, { windowMs: 3_600_000, max: 15 });
  if (!limite.success) return rateLimitResponse(limite.resetTime);
  const corps = ((await request.json().catch(() => null)) ?? {}) as { ressource?: unknown; email?: unknown; donnees?: unknown; accord?: unknown; page?: unknown; site?: unknown };
  // Un champ que personne ne voit : seul un robot le remplit. Il croit avoir réussi.
  if (corps.site) return NextResponse.json({ etat: 'envoye' });
  const email = typeof corps.email === 'string' ? corps.email.trim().toLowerCase() : '';
  if (!EMAIL.test(email) || email.length > 200) return non('Vérifiez votre adresse e-mail.');
  if (!estRessource(corps.ressource) || typeof corps.accord !== 'boolean' || JSON.stringify(corps.donnees ?? {}).length > 1000) return non('Rechargez la page et réessayez.');
  const page = typeof corps.page === 'string' && /^\/[\w/-]{0,180}$/.test(corps.page) ? corps.page : '/';
  try {
    const demande = await ranger({ ressource: corps.ressource, email, donnees: corps.donnees, accord: corps.accord, page });
    if (demande === 'illisible') return non('Rechargez la page et réessayez.');
    const plein = (await placePourLivrer()) <= 0;
    if (demande !== 'trop' && !plein) after(() => livrer(demande.id));
    return NextResponse.json({ etat: plein ? 'plus_tard' : 'envoye' });
  } catch (e) {
    console.error('Ressource :', e instanceof Error ? e.message : e);
    return non('Nous n’avons pas pu enregistrer votre demande. Réessayez dans quelques minutes.', 503);
  }
}
