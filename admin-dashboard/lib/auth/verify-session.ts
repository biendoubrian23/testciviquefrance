import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import crypto from 'crypto';
import { createAdminClient } from '@/lib/supabase/admin';

export interface AdminSession {
  id: string;
  adminId: string;
  username: string;
  expiresAt: Date;
}

/**
 * Vérifie la session admin depuis une API route
 * Retourne null si non authentifié
 */
export async function verifyAdminSession(req: NextRequest): Promise<AdminSession | null> {
  return lireSession(req.cookies.get('admin_session')?.value);
}

/**
 * À appeler en tête de chaque page serveur qui lit la base avec la clé de service :
 * sans session valide, renvoie vers /login. Le middleware le fait déjà ; ce second
 * contrôle évite qu'une page s'ouvre si le middleware est un jour contourné.
 */
export async function exigerSession(): Promise<AdminSession> {
  const session = await lireSession((await cookies()).get('admin_session')?.value);
  if (!session) redirect('/login');
  return session;
}

async function lireSession(sessionToken: string | undefined): Promise<AdminSession | null> {
  if (!sessionToken) {
    return null;
  }

  const supabase = createAdminClient();
  const tokenHash = crypto.createHash('sha256').update(sessionToken).digest('hex');

  const { data: session, error } = await supabase
    .from('admin_sessions')
    .select('id, admin_id, expires_at, admin_users(username)')
    .eq('token_hash', tokenHash)
    .gt('expires_at', new Date().toISOString())
    .single();

  if (error || !session) {
    return null;
  }

  return {
    id: session.id,
    adminId: session.admin_id,
    username: (session.admin_users as any)?.username || '',
    expiresAt: new Date(session.expires_at),
  };
}

/**
 * Helper pour retourner une erreur 401 si non authentifié
 */
export function unauthorizedResponse() {
  return new Response(JSON.stringify({ error: 'Non autorisé' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}
