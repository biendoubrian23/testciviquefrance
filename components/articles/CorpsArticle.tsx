import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import type { Bloc, EcranAppli, TonColonne, TonEncadre } from "@/contenu/articles";
import { ancres, insecables, petiteImage, placeRessource, placesDesAppels, texteBrut } from "@/lib/article";
import { AppelInscription } from "./AppelInscription";
import { QuestionEntrainement, VraiOuFaux } from "./ArticleInteractif";
import { TexteRiche } from "./TexteRiche";

/**
 * Le corps d'un article, bloc par bloc.
 *
 * Avant le 20/10/2026, le texte des articles était une chaîne de markdown
 * mêlée de HTML, découpée au rendu par des expressions régulières et posée
 * avec `dangerouslySetInnerHTML`, et trois articles avaient leur propre
 * composant. Un composant, une seule façon de rendre un bloc.
 *
 * Les titres portent leur ancre (`lib/article`, la même que lit le sommaire).
 * Les appels du haut et du milieu se glissent avant les titres que désigne
 * `placesDesAppels` ; un bloc `cta` écrit dans l'article prend la place du
 * milieu. Le corps ne connaît pas ces deux boutons : la page les dessine, par
 * `appel`. Le bloc `appli`, lui, porte son propre bouton (emplacement `appli`),
 * d'où le `slug`. `ressource` : la ressource gratuite de la rubrique, posée une seule fois,
 * loin des autres boutons (`placeRessource`).
 */
export function CorpsArticle({
  blocs,
  slug,
  appel,
  ressource,
}: {
  blocs: readonly Bloc[];
  slug: string;
  appel: (emplacement: "haut" | "milieu", texte?: string, bouton?: string) => ReactNode;
  ressource: ReactNode;
}) {
  const ids = ancres(blocs);
  const places = placesDesAppels(blocs);
  const placeDeLaRessource = placeRessource(blocs);

  return (
    <>
      {blocs.map((b, i) => (
        <Fragment key={i}>
          {i === places.haut && appel("haut")}
          {i === places.milieu && appel("milieu")}
          {i === placeDeLaRessource && ressource}
          {b.type === "cta" ? (
            appel("milieu", b.texte, b.bouton)
          ) : b.type === "appli" ? (
            <BlocAppli bloc={b} slug={slug} />
          ) : (
            <Rendu bloc={b} id={ids[i]} />
          )}
        </Fragment>
      ))}
    </>
  );
}

const t = insecables;

/** Un encadré est gris, quel que soit son ton : seul un avertissement change de bord. */
const TONS: Record<TonEncadre, string> = {
  bleu: "border-gray-200 bg-gray-50",
  vert: "border-gray-200 bg-gray-50",
  ambre: "border-gray-300 bg-gray-50",
  rouge: "border-red-300 bg-white",
  violet: "border-gray-200 bg-gray-50",
};

const PASTILLES = {
  coches: { signe: "✓", classe: "text-[15px] text-green-700" },
  alertes: { signe: "!", classe: "text-[15px] text-red-700" },
} as const;

/**
 * Les colonnes d'une `comparaison` : le signe de chaque ligne double la couleur,
 * la différence se lit donc aussi sans la voir.
 */
const COLONNES: Record<TonColonne, { signe: string; classe: string }> = {
  vert: { signe: "✓", classe: "text-green-700" },
  rouge: { signe: "✕", classe: "text-red-700" },
  bleu: { signe: "•", classe: "text-gray-500" },
  ambre: { signe: "•", classe: "text-gray-500" },
  violet: { signe: "•", classe: "text-gray-500" },
  gris: { signe: "•", classe: "text-gray-500" },
};

/** Le petit titre d'un schéma, au-dessus de lui (comme celui d'un encadré). */
function Libelle({ texte }: { texte?: string }) {
  if (!texte) return null;
  return (
    <figcaption className="flex items-center gap-2 text-sm font-semibold text-gray-900">
      <span>{t(texte)}</span>
    </figcaption>
  );
}

function Rendu({ bloc, id }: { bloc: Exclude<Bloc, { type: "cta" } | { type: "appli" }>; id?: string }) {
  switch (bloc.type) {
    case "h2":
      return (
        <h2 id={id} className="mt-12 scroll-mt-28 text-balance text-[24px] font-bold leading-tight tracking-tight text-gray-900 sm:text-[27px]">
          {t(bloc.texte)}
        </h2>
      );
    case "h3":
      return (
        <h3 id={id} className="mt-8 scroll-mt-28 text-[19px] font-bold leading-snug tracking-tight text-gray-900">
          {t(bloc.texte)}
        </h3>
      );
    case "p":
      return (
        <p className="mt-4 text-[17px] leading-[1.75] text-gray-800">
          <TexteRiche texte={t(bloc.texte)} />
        </p>
      );
    case "liste": {
      const style = bloc.style ?? "puces";
      if (style === "numeros") {
        return (
          <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-[16.5px] leading-relaxed text-gray-800 marker:font-semibold marker:text-primary-600">
            {bloc.items.map((item, k) => (
              <li key={k} className="pl-1">
                <TexteRiche texte={t(item)} />
              </li>
            ))}
          </ol>
        );
      }
      if (style === "puces") {
        return (
          <ul className="mt-4 space-y-2.5 text-[16.5px] leading-relaxed text-gray-800">
            {bloc.items.map((item, k) => (
              <li key={k} className="flex gap-3">
                <span aria-hidden className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                <span>
                  <TexteRiche texte={t(item)} />
                </span>
              </li>
            ))}
          </ul>
        );
      }
      const p = PASTILLES[style];
      return (
        <ul className="mt-4 space-y-2.5 text-[16.5px] leading-relaxed text-gray-800">
          {bloc.items.map((item, k) => (
            <li key={k} className="flex gap-2.5">
              <span aria-hidden className={`mt-0.5 inline-flex w-4 shrink-0 justify-center font-bold ${p.classe}`}>
                {p.signe}
              </span>
              <span>
                <TexteRiche texte={t(item)} />
              </span>
            </li>
          ))}
        </ul>
      );
    }
    case "citation":
      return (
        <blockquote className="my-8 text-[19px] font-semibold leading-relaxed text-gray-900">
          <TexteRiche texte={t(bloc.texte)} />
          {bloc.source && (
            <cite className="mt-2 block text-[13px] font-normal not-italic text-gray-500">
              <TexteRiche texte={t(bloc.source)} />
            </cite>
          )}
        </blockquote>
      );
    case "encadre":
      return (
        <aside className={`mt-6 rounded-lg border p-4 text-gray-900 sm:p-5 ${TONS[bloc.ton ?? "bleu"]}`}>
          {bloc.titre && <p className="text-sm font-semibold">{t(bloc.titre)}</p>}
          {bloc.texte.split("\n").map((ligne, k) => (
            <p key={k} className={`${bloc.titre || k > 0 ? "mt-1.5" : ""} text-[16px] leading-relaxed text-gray-800`}>
              <TexteRiche texte={t(ligne)} />
            </p>
          ))}
        </aside>
      );
    case "tableau":
      return (
        <figure className="mt-5">
          {/* Jusqu'à trois colonnes, le tableau tient dans l'écran d'un téléphone.
              Au-delà, il défile dans son cadre, jamais la page entière. */}
          <div className="overflow-x-auto rounded-lg ring-1 ring-gray-200">
            <table className={`w-full hyphens-auto text-[14px] sm:text-[15px] ${bloc.entetes.length > 3 ? "min-w-[560px]" : ""}`}>
              <thead className="bg-gray-50 text-left">
                <tr>
                  {bloc.entetes.map((e, k) => (
                    <th key={k} scope="col" className="px-3 py-3 font-semibold text-gray-900 sm:px-4">
                      <TexteRiche texte={t(e)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {bloc.lignes.map((ligne, k) => (
                  <tr key={k}>
                    {ligne.map((cellule, j) => (
                      <td key={j} className="px-3 py-3 align-top text-gray-800 sm:px-4">
                        <TexteRiche texte={t(cellule)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bloc.legende && (
            <figcaption className="mt-2 text-[13px] text-gray-500">
              <TexteRiche texte={t(bloc.legende)} />
            </figcaption>
          )}
        </figure>
      );
    case "qcm":
      return (
        <QuestionEntrainement
          thematique={bloc.thematique}
          question={<TexteRiche texte={t(bloc.question)} />}
          choix={bloc.choix.map((c, k) => (
            <TexteRiche key={k} texte={t(c)} />
          ))}
          reponse={bloc.reponse}
          explication={<TexteRiche texte={t(bloc.explication)} />}
        />
      );
    case "image":
      return (
        <figure className="my-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bloc.src}
            srcSet={/^https?:/.test(bloc.src) ? undefined : `${petiteImage(bloc.src)} 700w, ${bloc.src} ${bloc.largeur}w`}
            sizes="(max-width: 800px) 92vw, 720px"
            alt={bloc.alt}
            width={bloc.largeur}
            height={bloc.hauteur}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-lg bg-gray-100 ring-1 ring-gray-200"
          />
          <figcaption className="mt-3 text-center text-[13px] text-gray-500">
            {bloc.legende && (
              <span className="italic">
                <TexteRiche texte={t(bloc.legende)} />{" "}
              </span>
            )}
            <Credit credit={bloc.credit} licence={bloc.licence} source={bloc.source} />
          </figcaption>
        </figure>
      );
    case "etapes": {
      const n = bloc.etapes.length;
      // En ligne à partir de `sm` jusqu'à 3 étapes ; 4 étapes en carré ; au-delà, en colonne.
      const grille = n <= 1 ? "" : n === 2 ? "sm:grid-cols-2" : n === 3 ? "sm:grid-cols-3" : n === 4 ? "sm:grid-cols-2" : "";
      return (
        <figure className="mt-8">
          <Libelle texte={bloc.titre} />
          <ol className={`mt-3 grid gap-3 ${grille}`}>
            {bloc.etapes.map((e, k) => (
              // Trois étapes en ligne : le numéro passe au-dessus du texte, qui garde toute la largeur de sa colonne.
              <li key={k} className={`schema-apparait relative flex gap-3 rounded-lg bg-white p-4 ring-1 ring-gray-200 ${n === 3 ? "sm:flex-col sm:gap-2.5" : ""}`}>
                <span aria-hidden className="w-5 shrink-0 text-[20px] font-bold leading-snug text-primary-600">
                  {k + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[15.5px] font-semibold leading-snug text-gray-900">
                    <span className="sr-only">Étape {k + 1} : </span>
                    <TexteRiche texte={t(e.titre)} />
                  </p>
                  {e.texte && (
                    <p className="mt-1 text-[14.5px] leading-relaxed text-gray-700">
                      <TexteRiche texte={t(e.texte)} />
                    </p>
                  )}
                  {e.quand && (
                    <p className="mt-1.5 text-[13.5px] font-semibold text-primary-700">
                      <TexteRiche texte={t(e.quand)} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </figure>
      );
    }
    case "frise":
      return (
        <figure className="mt-8">
          <Libelle texte={bloc.titre} />
          <ol className="relative ml-2 mt-4 space-y-5 border-l border-gray-200 pl-6">
            {bloc.dates.map((d, k) => (
              <li key={k} className="schema-apparait relative">
                <span
                  aria-hidden
                  className={`absolute -left-[30px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${d.fort ? "bg-primary-600" : "bg-gray-300"}`}
                />
                <p className={`text-sm font-semibold ${d.fort ? "text-primary-700" : "text-gray-500"}`}>
                  <TexteRiche texte={t(d.date)} />
                </p>
                <p className={`mt-0.5 text-[15.5px] leading-snug ${d.fort ? "font-semibold text-gray-900" : "text-gray-800"}`}>
                  <TexteRiche texte={t(d.texte)} />
                </p>
              </li>
            ))}
          </ol>
        </figure>
      );
    case "comparaison":
      return (
        <figure className="mt-8">
          <Libelle texte={bloc.titre} />
          <div className={`mt-3 grid gap-3 ${bloc.colonnes.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
            {bloc.colonnes.map((c, k) => {
              const ton = COLONNES[c.ton ?? "bleu"];
              return (
                <div key={k} className={`schema-apparait overflow-hidden rounded-lg bg-white ring-1 ring-gray-200`}>
                  <p className="border-b border-gray-200 bg-gray-50 px-4 py-2.5 text-[15px] font-bold leading-snug text-gray-900">{t(c.titre)}</p>
                  <ul className="space-y-2.5 p-4 text-[15px] leading-snug text-gray-800">
                    {c.items.map((item, j) => (
                      <li key={j} className="flex gap-2.5">
                        <span aria-hidden className={`mt-0.5 inline-flex w-4 shrink-0 justify-center text-[15px] font-bold ${ton.classe}`}>
                          {ton.signe}
                        </span>
                        <span>
                          <TexteRiche texte={t(item)} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          {bloc.legende && (
            <p className="mt-2 text-[13px] text-gray-500">
              <TexteRiche texte={t(bloc.legende)} />
            </p>
          )}
        </figure>
      );
    case "chiffres": {
      const n = bloc.chiffres.length;
      return (
        <figure className="mt-8">
          <Libelle texte={bloc.titre} />
          <div className={`mt-3 grid grid-cols-2 gap-3 ${n === 3 ? "sm:grid-cols-3" : n >= 4 ? "sm:grid-cols-4" : ""}`}>
            {bloc.chiffres.map((c, k) => (
              <div key={k} className="schema-apparait rounded-lg bg-white p-4 ring-1 ring-gray-200">
                <p className="text-[26px] font-extrabold leading-none tracking-tight text-primary-700 sm:text-[30px]">{t(c.valeur)}</p>
                <p className="mt-2 text-[13.5px] leading-snug text-gray-700">
                  <TexteRiche texte={t(c.libelle)} />
                </p>
              </div>
            ))}
          </div>
          {bloc.source && (
            <p className="mt-2 text-[13px] text-gray-500">
              Source : <TexteRiche texte={t(bloc.source)} />
            </p>
          )}
        </figure>
      );
    }
    case "vraiFaux":
      return (
        <figure className="mt-8 rounded-lg bg-gray-50 p-4 ring-1 ring-gray-200 sm:p-5">
          <Libelle texte={bloc.titre ?? "Vrai ou faux ?"} />
          <ul className="mt-3 space-y-3">
            {bloc.affirmations.map((x, k) => (
              <VraiOuFaux key={k} texte={<TexteRiche texte={t(x.texte)} />} vrai={x.vrai} explication={<TexteRiche texte={t(x.explication)} />} />
            ))}
          </ul>
        </figure>
      );
  }
}

/** Le bouton des appels, le même que celui de la page. */
const BOUTON =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-[14.5px] font-semibold text-white transition hover:bg-primary-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-300";

/** Les liens du bloc `appli` qui ne demandent pas d'inscription. */
const LIENS_APPLI = {
  eligibilite: { href: "/eligibilite-examen-civique", texte: "Êtes-vous concerné par l'examen ?" },
  cours: { href: "/cours", texte: "Voir les cours" },
} as const;

/**
 * L'écran du bloc `appli` quand l'article n'en écrit pas : une question type
 * sûre, prise à la Constitution (article 2).
 */
const ECRAN_PAR_DEFAUT: EcranAppli = {
  thematique: "Principes et valeurs de la République",
  question: "Quelle est la devise de la République française ?",
  choix: ["Liberté, Égalité, Fraternité", "Unité, Travail, Progrès", "Paix, Justice, Union"],
  reponse: 0,
  explication: "Elle est écrite à l'article 2 de la Constitution.",
};

/**
 * Ce que Test Civique France fait pour le lecteur, sur le sujet de l'article :
 * un titre, 2 ou 3 points, un bouton vers l'inscription gratuite (emplacement
 * `appli`, mesuré à part) et un aperçu dessiné de l'entraînement. L'aperçu est
 * une maquette en HTML (aucune image à charger) : une question type, la bonne
 * réponse qui s'allume quand l'écran entre dans la page.
 */
function BlocAppli({ bloc, slug }: { bloc: Extract<Bloc, { type: "appli" }>; slug: string }) {
  const lien = bloc.lien ? LIENS_APPLI[bloc.lien] : null;
  return (
    <aside
      aria-label="Ce que Test Civique France fait pour vous"
      className="mt-10 overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-5 sm:p-7"
    >
      {/* Sur téléphone : le texte, l'aperçu, puis le bouton. À partir de `sm` : le texte et le bouton à gauche, l'aperçu à droite. */}
      <div className="grid items-center gap-x-7 gap-y-6 sm:grid-cols-[minmax(0,1fr)_200px]">
        <div className="min-w-0 sm:col-start-1 sm:row-start-1">
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            Ce que Test Civique France fait pour vous
          </p>
          <p className="mt-3 text-balance text-[21px] font-bold leading-tight tracking-tight text-gray-900 sm:text-[23px]">{t(bloc.titre)}</p>
          <ul className="mt-4 space-y-2.5 text-[15.5px] leading-snug text-gray-800">
            {bloc.points.map((p, k) => (
              <li key={k} className="flex gap-2.5">
                <span aria-hidden className="mt-0.5 inline-flex w-4 shrink-0 justify-center text-[15px] font-bold text-green-700">
                  ✓
                </span>
                <span>
                  <TexteRiche texte={t(p)} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sm:col-start-2 sm:row-span-2 sm:row-start-1">
          <Ecran ecran={bloc.ecran ?? ECRAN_PAR_DEFAUT} />
        </div>
        <div className="min-w-0 self-start sm:col-start-1 sm:row-start-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <AppelInscription slug={slug} emplacement="appli" className={BOUTON}>
              {t(bloc.bouton ?? "Essayer gratuitement")} <span aria-hidden>→</span>
            </AppelInscription>
            {lien && (
              <Link prefetch={false} href={lien.href} className="text-[14px] font-semibold text-primary-700 underline-offset-2 hover:underline">
                {lien.texte}
              </Link>
            )}
          </div>
          <p className="mt-2.5 text-[12.5px] text-gray-500">10 questions, gratuites, sans inscription.</p>
        </div>
      </div>
    </aside>
  );
}

/** Le téléphone dessiné du bloc `appli`. Une image pour les lecteurs d'écran, qui en lisent la description. */
function Ecran({ ecran }: { ecran: EcranAppli }) {
  return (
    <div
      role="img"
      aria-label={`Aperçu de l'entraînement sur Test Civique France : une question type, « ${texteBrut(ecran.question)} », et sa bonne réponse`}
      className="mx-auto w-[200px] select-none"
    >
      <div aria-hidden className="appli-telephone rounded-[30px] bg-gray-900 p-2 shadow-xl ring-1 ring-gray-800">
        <div className="relative overflow-hidden rounded-[23px] bg-white px-3 pb-4 pt-6">
          <span className="absolute left-1/2 top-2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-gray-200" />
          <p className="text-[9px] font-semibold uppercase leading-tight tracking-wider text-primary-700">{ecran.thematique}</p>
          <div className="mt-1.5 flex items-center justify-between text-[9px] text-gray-500">
            <span>Niveau 1</span>
            <span>Question 3 / 10</span>
          </div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
            <div className="appli-barre h-full w-[30%] rounded-full bg-primary-500" />
          </div>
          <p className="mt-3 text-[11.5px] font-semibold leading-snug text-gray-900">{t(texteBrut(ecran.question))}</p>
          <ul className="mt-2.5 space-y-1.5">
            {ecran.choix.map((c, k) => (
              <li
                key={k}
                className={`flex items-start gap-1 rounded-lg px-2 py-1.5 text-[10.5px] leading-snug ring-1 ${
                  k === ecran.reponse ? "appli-juste bg-green-50 font-semibold text-green-800 ring-green-300" : "text-gray-700 ring-gray-200"
                }`}
              >
                <span className="font-semibold text-gray-400">{String.fromCharCode(65 + k)}.</span>
                <span className="min-w-0 flex-1">{t(texteBrut(c))}</span>
                {k === ecran.reponse && <span className="appli-coche font-bold text-green-700">✓</span>}
              </li>
            ))}
          </ul>
          {ecran.explication && (
            <p className="appli-explication mt-2.5 rounded-lg bg-blue-50 px-2 py-1.5 text-[9.5px] leading-snug text-blue-900">
              <span className="font-semibold">Explication. </span>
              {t(texteBrut(ecran.explication))}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/** Le crédit d'une image, en petit ; un lien vers l'original quand il existe. */
export function Credit({ credit, licence, source }: { credit: string; licence: string; source?: string }) {
  const texte = `${credit}, ${licence}`;
  return (
    <span className="text-[11.5px] text-gray-500">
      {source ? (
        <a href={source} target="_blank" rel="noopener noreferrer" className="underline decoration-gray-300 underline-offset-2 hover:text-gray-700">
          {texte}
        </a>
      ) : (
        texte
      )}
    </span>
  );
}
