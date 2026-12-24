import { createClient } from '@supabase/supabase-js';

/** La base avec la clé de service, qui passe au-dessus des règles d'accès : sur le serveur seulement, après avoir vérifié qui demande. */
export const createAdminClient = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
