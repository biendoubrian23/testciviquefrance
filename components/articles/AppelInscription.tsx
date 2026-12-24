"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { suivre } from "@/lib/mesure";

/**
 * Les emplacements d'un article. Chacun se mesure à part. Les cinq premiers
 * sont posés par la page ; `appli` est le bouton du bloc `appli`, quand
 * l'article en écrit un (depuis le 01/12/2026).
 */
export type EmplacementAppel = "haut" | "milieu" | "colonne" | "fin" | "barre" | "appli";

/**
 * L'adresse d'un appel, avec la campagne de l'article. « Faire le test gratuit »
 * ouvre le test, sans compte ; seul `fin` (« Créer mon compte gratuit ») ouvre
 * l'inscription. Jusqu'au 24/12/2026 tous ouvraient l'inscription : on promettait
 * un test et on montrait un formulaire, que 65 % des visiteurs quittaient.
 */
const VERS_INSCRIPTION: EmplacementAppel[] = ["fin"];
const page = (e: EmplacementAppel) => (VERS_INSCRIPTION.includes(e) ? "signup" : "test-gratuit");
export function adresseAppel(slug: string, emplacement: EmplacementAppel): string {
  return `/${page(emplacement)}?c=${slug}&m=blog&e=${emplacement}`;
}

/**
 * Un appel d'article : le seul bouton par lequel ils passent tous.
 *
 * C'est un vrai lien vers `/test-gratuit` ou `/signup`, suivi de
 * `?c=<slug>&m=blog&e=<emplacement>` : avant l'hydratation, et pour qui
 * n'exécute pas de JavaScript, le clic suit l'adresse. Le test passe la
 * campagne à la page d'inscription, qui la joint à `signup_completed`
 * (`lib/mesure.ts`, `campagneDeLAdresse`).
 *
 * Chaque clic envoie `cta_clic` `{ source: '<slug>-<emplacement>',
 * destination: 'test-gratuit' ou 'inscription', slug, emplacement }`, les mêmes noms que Cosme
 * Check, MemoryPilot et RevealChat : le robot lit les quatre sites avec les
 * mêmes requêtes. L'événement part par balise (`sendBeacon`), seul transport
 * qui survit à la navigation.
 */
export function AppelInscription({
  slug,
  emplacement,
  className,
  children,
}: {
  slug: string;
  emplacement: EmplacementAppel;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link prefetch={false}
      href={adresseAppel(slug, emplacement)}
      className={className}
      data-appel={emplacement}
      rel="nofollow"
      onClick={() =>
        suivre(
          "cta_clic",
          { source: `${slug}-${emplacement}`, destination: VERS_INSCRIPTION.includes(emplacement) ? "inscription" : "test-gratuit", slug, emplacement },
          true,
        )
      }
    >
      {children}
    </Link>
  );
}
