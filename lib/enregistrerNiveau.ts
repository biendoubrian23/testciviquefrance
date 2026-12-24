import type { SupabaseClient } from '@supabase/supabase-js';
import { estReussi } from '@/lib/progression';
import { NIVEAUX_PAR_THEME } from '@/lib/questions/programme';

type Resultat = {
  /** L'identifiant de la partie : la même partie envoyée deux fois ne compte qu'une fois. */
  id: string;
  userId: string;
  categorieId: string;
  niveau: number;
  score: number;
  total: number;
  secondes: number;
  tousNiveaux: boolean;
};

const DEJA_ENREGISTREE = '23505';

/** Enregistre un niveau terminé. Rend `false` si le résultat n'est pas parti : l'écran propose de réessayer. */
export async function enregistrerNiveau(supabase: SupabaseClient, r: Resultat): Promise<boolean> {
  const maintenant = new Date();
  const { error } = await supabase.from('sessions_quiz').insert({
    id: r.id,
    user_id: r.userId,
    categorie_id: r.categorieId,
    niveau: r.niveau,
    score: r.score,
    total_questions: r.total,
    temps_total: r.secondes,
    completed: true,
    started_at: new Date(maintenant.getTime() - r.secondes * 1000).toISOString(),
    completed_at: maintenant.toISOString(),
  });
  if (error && error.code !== DEJA_ENREGISTREE) return false;

  // Déjà enregistrée : les totaux l'ont comptée, on ne les ajoute pas une deuxième fois.
  await Promise.all([error ? null : ajouterAuxStatistiques(supabase, r, maintenant), ouvrirNiveauSuivant(supabase, r, maintenant)]);
  return true;
}

async function ajouterAuxStatistiques(supabase: SupabaseClient, r: Resultat, maintenant: Date) {
  const { data, error } = await supabase
    .from('statistiques')
    .select('total_questions_repondues, total_bonnes_reponses, temps_total_etude')
    .eq('user_id', r.userId)
    .limit(1);
  if (error) return;
  const avant = data[0];
  const totaux = {
    total_questions_repondues: (avant?.total_questions_repondues ?? 0) + r.total,
    total_bonnes_reponses: (avant?.total_bonnes_reponses ?? 0) + r.score,
    temps_total_etude: (avant?.temps_total_etude ?? 0) + r.secondes,
    derniere_activite: maintenant.toISOString(),
    updated_at: maintenant.toISOString(),
  };
  if (avant) await supabase.from('statistiques').update(totaux).eq('user_id', r.userId);
  else await supabase.from('statistiques').insert({ user_id: r.userId, ...totaux });
}

/** À 80 %, ou à 50 % avec l'option « tous les niveaux » : la même règle que `etatDuTheme`. */
async function ouvrirNiveauSuivant(supabase: SupabaseClient, r: Resultat, maintenant: Date) {
  const ouvre = estReussi(r.score, r.total) || (r.tousNiveaux && r.score / r.total >= 0.5);
  if (!ouvre || r.niveau >= NIVEAUX_PAR_THEME) return;
  const { data, error } = await supabase
    .from('progression_niveaux')
    .select('niveau_actuel')
    .eq('user_id', r.userId)
    .eq('categorie_id', r.categorieId)
    .limit(1);
  if (error) return;
  if (!data[0]) {
    await supabase
      .from('progression_niveaux')
      .upsert({ user_id: r.userId, categorie_id: r.categorieId, niveau_actuel: r.niveau + 1 }, { onConflict: 'user_id,categorie_id', ignoreDuplicates: true });
  } else if (r.niveau >= data[0].niveau_actuel) {
    await supabase
      .from('progression_niveaux')
      .update({ niveau_actuel: r.niveau + 1, updated_at: maintenant.toISOString() })
      .eq('user_id', r.userId)
      .eq('categorie_id', r.categorieId);
  }
}
