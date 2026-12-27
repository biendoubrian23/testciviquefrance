import posthog from "posthog-js";

/**
 * La mesure de la lecture des articles, et le seul fichier qui en parle à
 * PostHog pour eux.
 *
 * Portée de Cosme Check (`CosmetWiki/lib/mesure.ts`), de MemoryPilot et de
 * RevealChat, pour la même raison : le robot éditorial du matin
 * (`docs/seo/ROBOT.md`) doit lire, article par article, combien de gens
 * arrivent, jusqu'où ils lisent et s'ils touchent l'appel à s'inscrire. Les
 * noms d'événements sont **les mêmes** que sur les trois autres sites : le
 * robot les interroge avec les mêmes requêtes.
 *
 * | événement | quand | propriétés |
 * |---|---|---|
 * | `$pageview`, `$pageleave` | chaque page, et sa sortie (profondeur de défilement) | celles de PostHog (`components/analytics/PostHogProvider.tsx`) |
 * | `cta_clic` | un appel d'article est touché | `source` (`<slug>-<emplacement>`), `destination` (`inscription`), `slug`, `emplacement` |
 * | `section_atteinte` | un `h2` d'article entre à l'écran, une fois par visite | `slug`, `section` (son ancre), `index` (à partir de 1), `total` |
 *
 * L'entonnoir se poursuit avec les événements du site : `signup_completed`
 * (qui porte `campagne` et `emplacement` quand l'inscription vient d'un
 * article), `checkout_started`, puis le paiement relevé dans Stripe.
 *
 * ## Le consentement d'abord
 *
 * Le site a un bandeau cookies (`components/consent/CookieBanner.tsx`, clé
 * `tcf_cookie_consent_v1`). **Sans consentement aux cookies analytiques**
 * (refus, ou pas encore de réponse), PostHog tourne **sans cookie** :
 * `cookieless_mode: 'always'`, rien n'est écrit dans le navigateur, pas de
 * session replay, pas de carte de chaleur, pas de profil. Le visiteur est
 * compté par une empreinte calculée sur les serveurs de PostHog, dont le sel
 * change chaque jour : c'est une mesure d'audience, pas un pistage. **Avec
 * consentement**, la mesure complète d'avant reprend (cookie, replay masqué,
 * identité de l'utilisateur connecté), au chargement suivant.
 *
 * ⚠️ Le réglage « Cookieless server hash mode » du projet PostHog (112119)
 * doit rester actif : sans lui, PostHog jette ces événements sans rien dire.
 */

const CLE_CONSENTEMENT = "tcf_cookie_consent_v1";

/** `true` si le visiteur a accepté les cookies analytiques dans le bandeau. */
export function consentementAnalytique(): boolean {
  try {
    const brut = window.localStorage.getItem(CLE_CONSENTEMENT);
    if (!brut) return false;
    return JSON.parse(brut).analytics === true;
  } catch {
    // Navigation privée stricte, stockage bloqué : pas de consentement.
    return false;
  }
}

/**
 * Le parcours d'un visiteur, dans l'ordre (24/12/2026). Un nouvel écran qui
 * compte ajoute son événement ici, sinon personne ne saura où les gens partent.
 *
 * | étape | événements |
 * |---|---|
 * | page publique | `cta_clic` { source: `accueil-haut`, destination: `test-gratuit` } |
 * | test sans compte | `test_gratuit_debut`, `test_gratuit_reponse` { numero, theme, juste }, `test_gratuit_fini` { score, total }, `test_gratuit_inscription` { score }, `test_partage` { score } |
 * | inscription | `signup_form_started`, `signup_submitted`, `signup_failed` { error }, `signup_completed` { method, test_fait } |
 * | connexion | `login_failed` { error }, `login_aide` { choix } |
 * | accueil | `quiz_started`, `quiz_question_answered`, `quiz_completed`, `accueil_resultat` { score, total }, `accueil_profil` { question, reponse }, `accueil_offre` { test_deadline }, `accueil_suite` { choix: essai, gratuit } |
 * | entraînement | `niveau_debut`, `training_quiz_completed` { niveau, score, percentage, reussi }, `niveau_suite` { choix }, `niveau_bloque` { niveau } |
 * | examen | `extrait_debut`, `extrait_fini` { score }, `exam_started`, `exam_completed`, `examen_bloque` { numero } |
 * | offre | `offre_vue` { source }, `offre_choisie` { source, plan }, `offre_clic` { source }, `checkout_started` { source, plan, price }, `checkout_erreur` { source, message }, `checkout_retour` { source } (« Précédent » depuis Stripe), `reprise_refusee` { plan } |
 * | paiement | `paiement_confirme` { plan, source }, `paiement_tarde` { plan } (le webhook n'est pas arrivé en 30 s) |
 * | rappels par e-mail | `accueil_profil` { question: rappels, reponse: oui, non, date }, `question_email` { numero, theme, juste }, `examen_resultat` { resultat }, `examen_date`, `rappels_reglage` { actif, source }. Une visite venue d'un e-mail porte `utm_source=rappel` et `utm_campaign=<modèle>` ; les envois et les clics sont dans la vue `rappels_bilan` |
 * | ressources gratuites | `ressource_clic` { source, ressource }, `planning_essaye`, `defi_reponse` { jour, juste, lieu: page ou email }, `ressource_demandee` { ressource, accord, page }, `planning_jour_coche`, `planning_agenda`. Les envois, clics, comptes et achats sont dans la vue `contacts_bilan` |
 * | simulateur | `eligibilite_simulee` { verdict, nationalite, demarche }, `cta_clic` { source: `eligibilite-<verdict>` } |
 */
const PAGE_PRIVEE = /\/(defi|pour-vous|mes-emails|ma-ressource)\/[0-9a-f]{8}-[0-9a-f-]{27}/gi;
const JETON = /([?&])(clic|j)=[0-9a-f]{8}-[0-9a-f-]{27}/gi;
/** Avant tout envoi à PostHog : les jetons des e-mails sortent des adresses. Qui les a peut lire et régler la fiche d'une personne. */
export function sansJetons<E extends { event: string }>(evenement: E | null): E | null {
  if (!evenement) return null;
  if (evenement.event === "$snapshot") return typeof location !== "undefined" && location.pathname.search(PAGE_PRIVEE) === 0 ? null : evenement;
  const brut = JSON.stringify(evenement);
  const propre = brut.replace(PAGE_PRIVEE, "/$1/jeton").replace(JETON, "$1$2=jeton");
  if (propre === brut) return evenement;
  return { ...evenement, ...(JSON.parse(propre) as E) };
}

type Attente = { nom: string; proprietes: Record<string, unknown> };
const attente: Attente[] = [];

/**
 * Envoie un événement nommé. PostHog démarre jusqu'à trois secondes après la
 * page (`PostHogProvider`) : un événement plus rapide attend son tour au lieu
 * d'être perdu.
 *
 * `immediat` sert aux clics qui quittent la page : le navigateur coupe les
 * requêtes en cours à la navigation, et `sendBeacon` est le seul transport
 * qui survit.
 */
export function suivre(nom: string, proprietes: Record<string, unknown> = {}, immediat = false): void {
  // Sans clé PostHog (développement, préversion), rien n'est initialisé.
  if (typeof window === "undefined" || !process.env.NEXT_PUBLIC_POSTHOG_KEY) return;
  if (!(posthog as unknown as { __loaded?: boolean }).__loaded) {
    if (attente.length < 50) attente.push({ nom, proprietes });
    return;
  }
  try {
    posthog.capture(nom, proprietes, immediat ? { send_instantly: true, transport: "sendBeacon" } : undefined);
  } catch {
    // La mesure ne casse jamais une page.
  }
}

/** Appelé par `PostHogProvider` quand PostHog est prêt. */
export function envoyerLAttente(): void {
  for (const { nom, proprietes } of attente.splice(0)) suivre(nom, proprietes);
}

/**
 * La campagne d'un article, lue dans l'adresse de la page d'inscription
 * (`/signup?c=<slug>&m=blog&e=<emplacement>`) : elle part avec
 * `signup_completed` pour relier une inscription à l'article et à
 * l'emplacement qui l'ont amenée.
 */
const CLE_CAMPAGNE = "tcf_campagne_v1";

/** La campagne de l'adresse, gardée le temps d'un aller-retour chez Google. */
export function garderCampagne(plus: Record<string, unknown> = {}): void {
  try {
    sessionStorage.setItem(CLE_CAMPAGNE, JSON.stringify({ ...campagneDeLAdresse(), ...plus }));
  } catch {
    // Stockage refusé : l'inscription Google sera comptée sans sa campagne.
  }
}

/** Lue une seule fois, au retour de Google. */
export function reprendreCampagne(): Record<string, unknown> {
  try {
    const c = JSON.parse(sessionStorage.getItem(CLE_CAMPAGNE) ?? "{}") as Record<string, unknown>;
    sessionStorage.removeItem(CLE_CAMPAGNE);
    return c;
  } catch {
    return {};
  }
}

export function campagneDeLAdresse(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const propre = (v: string | null) => (v && /^[a-z0-9-]{1,120}$/.test(v) ? v : null);
  const c = propre(p.get("c"));
  if (!c) return {};
  return {
    campagne: c,
    ...(propre(p.get("m")) ? { medium: propre(p.get("m")) as string } : {}),
    ...(propre(p.get("e")) ? { emplacement: propre(p.get("e")) as string } : {}),
  };
}
