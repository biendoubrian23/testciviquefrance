import { NextResponse } from 'next/server';
import { CATEGORIE_DU_THEME } from '@/lib/questions';
import { destination } from '@/lib/rappels/modeles';
import { UUID } from '@/lib/rappels/reglages';
import { createAdminClient } from '@/lib/supabase/admin';

/** Le lien d'un bouton d'e-mail : note le clic, puis ouvre la bonne page. Une base en panne n'empêche pas d'y arriver. */
export async function GET(request: Request, { params }: { params: Promise<{ envoi: string; cible: string }> }) {
  const { envoi, cible } = await params;
  const { origin, searchParams } = new URL(request.url);
  const j = searchParams.get('j');

  let modele = '';
  if (UUID.test(envoi)) {
    const { data } = await createAdminClient()
      .from('rappels_envois')
      .update({ clic_le: new Date().toISOString() })
      .eq('id', envoi)
      .select('modele')
      .maybeSingle()
      .then((r) => r, () => ({ data: null }));
    modele = data?.modele ?? '';
  }

  const chemin = destination(cible, j && UUID.test(j) ? j : null, CATEGORIE_DU_THEME) ?? '/test-gratuit';
  const vers = new URL(chemin, origin);
  vers.searchParams.set('utm_source', 'rappel');
  vers.searchParams.set('utm_medium', 'email');
  if (modele) vers.searchParams.set('utm_campaign', modele);
  const reponse = NextResponse.redirect(vers, 302);
  reponse.headers.set('cache-control', 'no-store');
  reponse.headers.set('x-robots-tag', 'noindex');
  return reponse;
}
