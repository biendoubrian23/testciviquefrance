import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import type { User } from '@supabase/supabase-js';
import { accueilAFaire } from '@/lib/accueil';
import { createClient } from '@/lib/supabase/server';
import { cheminLocal, COOKIE_SUITE } from '@/lib/suite';

const NOUVEAU_MOT_DE_PASSE = '/reinitialiser-mot-de-passe';
/** Au-delà, une nouvelle connexion du même compte n'est plus comptée comme une inscription. */
const INSCRIPTION = 10 * 60 * 1000;

/** Retour de Google, et des liens de mot de passe reçus par e-mail. */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const suite = cheminLocal(searchParams.get('next')) ?? '/dashboard';
  const vers = (chemin: string) => NextResponse.redirect(`${origin}${chemin}`);
  const motDePasse = suite.startsWith(NOUVEAU_MOT_DE_PASSE);

  // La page du mot de passe dit elle-même que le lien a expiré ; la connexion, que Google n'a pas abouti.
  const echec = () => vers(motDePasse ? NOUVEAU_MOT_DE_PASSE : '/login?error=auth');
  if (!code) return echec();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);
  if (error || !data.user) return echec();
  if (motDePasse) return vers(suite);

  const { data: profil } = await supabase.from('profiles').select('has_completed_onboarding').eq('id', data.user.id).maybeSingle();

  // L'âge vient du compte et non du profil : un téléphone lent met plus de dix
  // secondes à revenir de Google, et tombait sur un tableau de bord vide.
  if (!accueilAFaire(data.user.created_at, profil?.has_completed_onboarding)) {
    const temoin = await cookies();
    const voulue = new URL(cheminLocal(temoin.get(COOKIE_SUITE)?.value) ?? '/dashboard', origin);
    temoin.set(COOKIE_SUITE, '', { path: '/auth', maxAge: 0 });
    voulue.searchParams.set('ph', 'google_login');
    return NextResponse.redirect(voulue);
  }

  const inscription = Date.now() - new Date(data.user.created_at).getTime() < INSCRIPTION;
  if (inscription) await ajouterABrevo(data.user, origin);
  return vers(`/onboarding/quiz?ph=${inscription ? 'google_signup' : 'google_login'}`);
}

/** Un échec chez Brevo ne retient jamais une inscription. */
async function ajouterABrevo(user: User, origin: string): Promise<void> {
  const [prenom = '', ...reste] = String(user.user_metadata?.full_name || user.user_metadata?.name || '').split(' ');
  try {
    const reponse = await fetch(`${origin}/api/brevo/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email ?? '', prenom, nom: reste.join(' ') }),
    });
    if (!reponse.ok) console.error('Brevo (inscription Google) :', reponse.status);
  } catch (e) {
    console.error('Brevo (inscription Google) :', e);
  }
}
