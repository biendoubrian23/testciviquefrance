import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026, sans changer d'adresse. Réécrit en entier par le robot
 * éditorial le 06/12/2026 (liste « à revérifier » de `docs/seo/MOTS-CLES.md`),
 * au format court et visuel. La version migrée donnait des chiffres sans
 * source (« 35 000 déboutés », « 40 % des refus », « 18 % des recours »,
 * « 5 000 dossiers par an »), un recours « gracieux » au lieu du recours
 * obligatoire au ministre, l'irrecevabilité sur l'article 21-15, un niveau B1,
 * des plafonds d'aide juridictionnelle et des honoraires sans source, et elle
 * promettait une « attestation officielle » de l'examen civique sur Test Civique
 * France, qui ne délivre aucune attestation.
 * Réécrit sur service-public F2467 (accès aux documents administratifs,
 * vérifiée le 13/08/2026, lue le 06/12), F2213 (vérifiée le 16/07/2026, lue le
 * 06/12) et le décret n° 93-1362 (articles 45 et 49, lus le 25/11, déjà sources
 * de `naturalisation-francaise-refusee-…`).
 */
const article: Article = {
  slug: "dossier-naturalisation-refuse-sans-motif-2026-recours-cada-tribunal",
  titre: "Naturalisation refusée : comment obtenir votre dossier, sans perdre le délai de recours",
  titreSeo: "Naturalisation refusée : obtenir son dossier",
  resume: "Refus de naturalisation mal compris ? Demandez votre dossier, saisissez la CADA si besoin, et faites le recours au ministre dans les 2 mois.",
  chapo: "Après un refus de naturalisation, vous pouvez demander à lire votre dossier : c'est un droit, et c'est gratuit si vous le consultez sur place ou le recevez par mail. Mais cette demande ne remplace pas le recours : vous avez ==2 mois== pour le faire auprès du ministre. Faites les deux en même temps.",
  publieLe: "2026-05-10",
  modifieLe: "2026-12-06",
  minutes: 4,
  theme: "Naturalisation refusée : demander son dossier, saisir la CADA, et faire le recours au ministre dans les délais",
  motsCles: [
    "naturalisation refusée sans motif",
    "CADA naturalisation dossier",
    "demande accès dossier naturalisation",
    "refus naturalisation recours",
    "saisir la CADA",
    "délai recours naturalisation",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/dossier-administratif-archives.webp",
    alt: "Une main ouvre un classeur bleu devant des étagères remplies de classeurs de couleur, dans une salle d'archives",
    largeur: 1024,
    hauteur: 681,
    credit: "EU-Ukraine cooperation, via Flickr",
    licence: "CC BY-SA 2.0",
    source: "https://www.flickr.com/photos/149400054@N04/54436400609",
  },
  blocs: [
    {
      type: "encadre",
      titre: "Article corrigé le 6 décembre 2026",
      texte: "La version précédente donnait des chiffres sans source. Elle conseillait une lettre au préfet au lieu du recours obligatoire au ministre. Elle parlait aussi d'une attestation d'examen civique délivrée par notre site, qui n'en délivre pas. Cet article est réécrit sur service-public et sur le décret qui encadre la naturalisation.",
      ton: "ambre",
    },
    {
      type: "h2",
      texte: "Un refus de naturalisation doit-il être expliqué ?",
    },
    {
      type: "p",
      texte: "Oui. Toute décision d'irrecevabilité, d'ajournement ou de rejet doit être ==motivée==, c'est-à-dire expliquer pourquoi ([décret n° 93-1362](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000699753), article 49). Si les motifs vous semblent trop courts, vous pouvez demander les pièces de votre dossier. Voici les quatre délais à connaître :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "2 mois", libelle: "pour faire le recours au ministre, après la notification du refus" },
        { valeur: "1 mois", libelle: "pour que l'administration vous transmette les documents demandés" },
        { valeur: "2 mois", libelle: "pour saisir la CADA si elle refuse ou ne répond pas" },
        { valeur: "1 mois", libelle: "pour que la CADA rende son avis" },
      ],
      source: "Service-public [F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213) et [F2467](https://www.service-public.gouv.fr/particuliers/vosdroits/F2467), lues le 06/12/2026",
    },
    {
      type: "h2",
      texte: "Comment demander votre dossier ?",
    },
    {
      type: "p",
      texte: "Votre dossier contient des documents administratifs, c'est-à-dire des papiers produits ou reçus par un service public. Vous avez le droit de les lire. Écrivez au service qui a instruit votre demande : la préfecture, ou le ministère chargé des naturalisations. Votre demande peut être écrite (courrier ou mail) et n'a pas besoin d'être justifiée ([F2467](https://www.service-public.gouv.fr/particuliers/vosdroits/F2467)).",
    },
    {
      type: "etapes",
      titre: "Obtenir vos documents, étape par étape",
      etapes: [
        { titre: "Demandez les documents", texte: "Dites si vous voulez les consulter sur place ou les recevoir par mail ou courrier.", quand: "dès le refus" },
        { titre: "Attendez la réponse", texte: "Sans réponse en 1 mois, le silence vaut refus.", quand: "1 mois" },
        { titre: "Saisissez la CADA", texte: "Gratuit : formulaire en ligne, mail ou courrier.", quand: "sous 2 mois" },
        { titre: "Recevez l'avis", texte: "La CADA dit si les documents doivent vous être transmis.", quand: "1 mois" },
      ],
    },
    {
      type: "p",
      texte: "La CADA, c'est la Commission d'accès aux documents administratifs. Elle donne un avis quand une administration refuse de transmettre un document. Il faut la saisir avant d'aller devant le juge sur ce point. La consultation sur place et l'envoi par mail sont gratuits ; une copie papier coûte au plus 0,18 € la page (F2467).",
    },
    {
      type: "h2",
      texte: "Pourquoi faire le recours sans attendre le dossier ?",
    },
    {
      type: "p",
      texte: "Le recours au ministre chargé des naturalisations doit être fait dans les 2 mois après la notification, c'est-à-dire le jour où vous avez reçu la décision. Il est ==obligatoire== avant le tribunal (décret n° 93-1362, article 45). Le dossier peut arriver après ce délai : n'attendez pas.",
    },
    {
      type: "comparaison",
      titre: "Deux démarches, deux buts",
      colonnes: [
        { titre: "Demande de documents", ton: "bleu", items: ["**Pour comprendre** la décision.", "Au service qui a le dossier.", "CADA si refus, sous 2 mois."] },
        { titre: "Recours au ministre", ton: "ambre", items: ["**Pour contester** la décision.", "Sous 2 mois après la notification.", "Obligatoire avant le tribunal de Nantes."] },
      ],
      legende: "Sources : F2467 et F2213 (service-public), décret n° 93-1362, article 45, lus les 25/11 et 06/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Une lettre au préfet suffit avant d'aller au tribunal.",
          vrai: false,
          explication: "Le seul recours possible est celui au ministre, dans les 2 mois (décret n° 93-1362, article 45).",
        },
        {
          texte: "Saisir la CADA est payant.",
          vrai: false,
          explication: "La saisine de la CADA est gratuite (F2467).",
        },
        {
          texte: "Vous devez expliquer pourquoi vous voulez vos documents.",
          vrai: false,
          explication: "La demande n'a pas besoin d'être motivée (F2467).",
        },
      ],
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Si vous avez déposé votre demande en ligne, le recours se fait sur le même téléservice (F2213).",
        "Envoyez le recours dans le délai avec ce que vous avez, puis complétez quand le dossier arrive.",
      ],
    },
    {
      type: "appli",
      titre: "Votre décision parle des valeurs ou des institutions ? Entraînez-vous avant de redemander",
      points: [
        "Révisez gratuitement les cours des 5 thématiques officielles de l'examen civique.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
        "Faites le test de niveau gratuit pour voir votre score par thème.",
      ],
      bouton: "M'entraîner gratuitement",
      lien: "cours",
    },
    {
      type: "h2",
      texte: "Et après le recours ?",
    },
    {
      type: "p",
      texte: "Si le ministre rejette le recours, ou ne répond pas pendant plus de 4 mois, vous pouvez saisir le tribunal administratif de Nantes. Tout est expliqué dans [notre guide du recours après un refus](/articles/naturalisation-francaise-refusee-2026-raisons-cachees-contester-recours). Pour comprendre les motifs, lisez [les erreurs qui font refuser une naturalisation](/articles/refus-naturalisation-7-erreurs-90-pourcent-candidats) et [l'examen civique exigé pour la naturalisation](/articles/examen-civique-naturalisation).",
    },
    {
      type: "p",
      texte: "Pour votre cas personnel, faites-vous aider : un avocat, une association comme La Cimade ou le Gisti, une permanence d'accès au droit, ou [le Défenseur des droits](/articles/defenseur-des-droits).",
    },
  ],
  faq: [
    {
      question: "Comment obtenir son dossier de naturalisation ?",
      reponse: "Écrivez au service qui a instruit la demande, la préfecture ou le ministère, par courrier ou par mail, sans avoir à vous justifier. Il a 1 mois pour vous transmettre les documents. S'il refuse ou ne répond pas, vous avez 2 mois pour saisir gratuitement la CADA, qui rend son avis en 1 mois.",
    },
    {
      question: "La demande à la CADA repousse-t-elle le délai de recours ?",
      reponse: "Ne comptez pas dessus. Le recours au ministre doit être fait dans les 2 mois après la notification du refus, et il est obligatoire avant le tribunal. Envoyez-le dans ce délai, même sans votre dossier, puis complétez-le avec les documents reçus ensuite.",
    },
    {
      question: "Un refus de naturalisation doit-il être motivé ?",
      reponse: "Oui. Le décret n° 93-1362 (article 49) impose que toute décision d'irrecevabilité, d'ajournement ou de rejet soit motivée. Lisez chaque motif écrit dans la lettre : votre recours au ministre doit répondre à chacun, avec des preuves. Un avocat ou une association peut vous aider à le rédiger.",
    },
  ],
  sources: [
    {
      titre: "Service-public.gouv.fr : accès aux documents administratifs (F2467), vérifiée le 13/08/2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2467",
      type: "officiel",
      luLe: "2026-12-06",
    },
    {
      titre: "Service-public.gouv.fr : naturalisation par décret (F2213), vérifiée le 16/07/2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213",
      type: "officiel",
      luLe: "2026-12-06",
    },
    {
      titre: "Légifrance : décret n° 93-1362 du 30 décembre 1993, articles 45 (recours au ministre) et 49 (motivation)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000699753",
      type: "juridique",
      luLe: "2026-11-25",
    },
  ],
};

export default article;
