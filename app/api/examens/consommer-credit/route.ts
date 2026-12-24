import { NextResponse } from 'next/server';
import { createClient as createAdminClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import { DUREE_EXAMEN } from '@/lib/examens';
import { EXAMEN } from '@/lib/offres';
import { NB_EXAMENS } from '@/lib/questions';
import { examensParSemaine } from '@/lib/utils/examCredits';

/**
 * Ouvre un examen blanc pour l'utilisateur connecté et le compte une fois.
 *
 * Depuis le durcissement du 20/07 (trigger `protect_profile_entitlements`),
 * un utilisateur ne peut plus modifier `exam_credits` ni
 * `subscription_exams_used` depuis le navigateur : le débit passe donc ici,
 * avec la clé service, pour l'utilisateur de la session uniquement.
 *
 * La copie est créée ici aussi, **avant** le débit, puis effacée s'il échoue
 * (24/12/2026). Avant, le navigateur débitait puis créait la copie : une
 * coupure entre les deux coûtait un examen, et reprendre un examen en cours en
 * débitait un deuxième. Une copie en cours est maintenant rendue telle quelle.
 *
 * Chaque débit est conditionné à l'ancienne valeur : deux clics simultanés ne
 * peuvent pas consommer un seul crédit deux fois.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return refus('Non authentifié', 401);

  const corps = (await request.json().catch(() => null)) as { numero?: unknown } | null;
  const numero = corps?.numero;
  if (typeof numero !== 'number' || !Number.isInteger(numero) || numero < 1 || numero > NB_EXAMENS) {
    return refus('Examen inconnu', 400);
  }

  const admin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
  const copieEnCours = async () => {
    const { data } = await admin
      .from('examens_blancs')
      .select('id')
      .eq('user_id', user.id)
      .eq('exam_number', numero)
      .eq('is_completed', false)
      .limit(1);
    return data?.[0]?.id as string | undefined;
  };

  const dejaOuverte = await copieEnCours();
  if (dejaOuverte) return NextResponse.json({ success: true, id: dejaOuverte, reprise: true });

  const { data: profil, error } = await admin
    .from('profiles')
    .select('exam_credits, subscription_exams_used, stripe_price_id, subscription_status')
    .eq('id', user.id)
    .single();
  if (error || !profil) return refus('Profil introuvable', 404);

  // D'abord les examens de l'abonnement (essai compris), perdus en fin de semaine, puis ceux du
  // Pack Examen, qui restent (24/12/2026 : l'ordre inverse coûtait ses examens achetés à un abonné).
  const achetes = profil.exam_credits || 0;
  const utilises = profil.subscription_exams_used || 0;
  const source = utilises < examensParSemaine(profil.subscription_status, profil.stripe_price_id) ? 'abonnement'
    : achetes > 0 ? 'pack' : null;
  if (!source) return refus('Aucun crédit disponible', 402);

  const maintenant = new Date().toISOString();
  const { data: copie, error: erreurCopie } = await admin
    .from('examens_blancs')
    .insert({
      user_id: user.id,
      exam_number: numero,
      score: 0,
      total_questions: EXAMEN.questions,
      is_completed: false,
      current_answers: [],
      current_question_index: 0,
      time_remaining: DUREE_EXAMEN,
      started_at: maintenant,
      last_saved_at: maintenant,
    })
    .select('id')
    .single();
  if (erreurCopie || !copie) {
    // L'index unique n'accepte qu'une copie en cours par examen : un double clic retrouve la première.
    const autre = await copieEnCours();
    if (autre) return NextResponse.json({ success: true, id: autre, reprise: true });
    console.error('Copie d’examen non créée:', erreurCopie?.message);
    return refus('Examen non créé', 500);
  }

  const colonne = source === 'pack' ? 'exam_credits' : 'subscription_exams_used';
  const avant = profil[colonne];
  const debit = admin.from('profiles').update({ [colonne]: source === 'pack' ? achetes - 1 : utilises + 1 }).eq('id', user.id);
  const { data: debite } = await (avant === null ? debit.is(colonne, null) : debit.eq(colonne, avant)).select('id');
  if (debite?.length !== 1) {
    await admin.from('examens_blancs').delete().eq('id', copie.id);
    return refus('Conflit, réessayez', 409);
  }

  return NextResponse.json({ success: true, id: copie.id, source });
}

const refus = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });
