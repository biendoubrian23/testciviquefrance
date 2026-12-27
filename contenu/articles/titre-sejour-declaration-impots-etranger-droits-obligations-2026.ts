import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 (texte d'origine du 31/03/2026), puis réécrit en entier
 * le 27/12/2026 à la demande de Brian, au format court et visuel
 * (`docs/seo/ROBOT.md`) : même adresse, même titre.
 *
 * Retiré parce que faux ou sans source officielle : l'idée que le titre de
 * séjour décide de la résidence fiscale, les tableaux de droits « par titre »,
 * la perte du titre en cas de non-déclaration, des pénalités de 80 % pour un
 * simple oubli et leur « amnistie », le seuil de 188 700 €, l'activité
 * d'auto-entrepreneur avec un visa étudiant, une exonération de 5 ans pour le
 * passeport talent.
 *
 * Sources lues le 27/12/2026 : service-public F358 (vérifiée le 20/11/2026),
 * F34175 (05/06/2026), F17359 (01/12/2026), F2208 (01/07/2026), F11166
 * (01/12/2026), F34746 (01/01/2026), F19778 (01/04/2026), F2882 (01/12/2026),
 * F12006 et F1563 (01/07/2026).
 */
const article: Article = {
  slug: "titre-sejour-declaration-impots-etranger-droits-obligations-2026",
  titre: "Titre de séjour et déclaration d'impôts : droits sociaux, CAF, renouvellement, naturalisation, guide 2026",
  titreSeo: "Titre de séjour et impôts : quel lien ?",
  resume: "Votre titre de séjour ne décide pas de vos impôts, mais la préfecture peut demander vos avis d'imposition. Quand, lesquels, et que faire après un oubli.",
  chapo: "Ce n'est pas votre titre de séjour qui oblige à déclarer vos revenus : c'est le fait de vivre en France. La déclaration est due ==même sans revenu==. Elle vous sert ensuite de preuve : l'avis d'imposition est demandé pour un regroupement familial ou une naturalisation, et pour certaines aides.",
  publieLe: "2026-03-31",
  modifieLe: "2026-12-27",
  minutes: 5,
  theme: "Le lien entre titre de séjour et impôts : qui déclare, quand la préfecture demande l'avis d'imposition, aides de la CAF, naturalisation, retard de déclaration",
  motsCles: [
    "titre de séjour impôts",
    "titre de séjour déclaration d'impôts",
    "avis d'imposition titre de séjour",
    "avis de non-imposition étranger",
    "avis d'imposition renouvellement titre de séjour",
    "avis d'imposition naturalisation",
    "bordereau de situation fiscale P237",
    "avis d'imposition regroupement familial",
    "étranger déclaration impôts sans revenu",
    "CAF avis de non-imposition étranger",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/ressources-naturalisation-fiche-de-paie.webp",
    alt: "Une personne note des chiffres sur un bloc de papier, devant son ordinateur portable",
    largeur: 1023,
    hauteur: 681,
    credit: "Ivan Radic, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/26344495@N05/47971740066",
  },
  blocs: [
    {
      type: "h2",
      texte: "Le titre de séjour oblige-t-il à déclarer ses impôts ?",
      id: "titre-de-sejour-et-impots",
    },
    {
      type: "p",
      texte: "Non. Le titre de séjour est la carte qui vous autorise à vivre en France. Les impôts regardent autre chose : vous déclarez vos revenus si vous résidez en France, ou si votre domicile fiscal y est ([service-public, F358](https://www.service-public.gouv.fr/particuliers/vosdroits/F358)). Le domicile fiscal, c'est le pays où les impôts vous considèrent comme installé.",
    },
    {
      type: "comparaison",
      titre: "Qui doit déclarer ses revenus ?",
      colonnes: [
        {
          titre: "Vous déclarez",
          ton: "vert",
          items: [
            "Vous vivez en France, avec ou sans revenu.",
            "Votre domicile fiscal est en France.",
            "Vous vivez à l'étranger, mais vous touchez des revenus de France.",
          ],
        },
        {
          titre: "Ce qui ne change rien",
          ton: "gris",
          items: [
            "Votre nationalité.",
            "Le nom écrit sur votre carte : étudiant, salarié, vie privée et familiale.",
          ],
        },
      ],
      legende: "Source : service-public F358, vérifiée le 20/11/2026, lue le 27/12/2026.",
    },
    {
      type: "p",
      texte: "Les critères du domicile fiscal, le formulaire et la première déclaration sur papier sont dans notre [guide de la déclaration d'impôts pour les étrangers](/articles/declaration-impots-etranger-france-2026-obligations-seuils-risques).",
    },
    {
      type: "h2",
      texte: "Quand vous demande-t-on l'avis d'imposition ?",
      id: "avis-imposition-prefecture",
    },
    {
      type: "p",
      texte: "L'avis d'imposition est le papier que les impôts vous envoient après la déclaration. Si vous n'avez rien à payer, il s'appelle avis de non-imposition. La préfecture, c'est le service de l'État qui délivre les titres de séjour. La carte de résident, c'est un titre valable 10 ans. Voici quatre démarches où ce papier compte :",
    },
    {
      type: "tableau",
      entetes: ["Démarche", "Ce que demande service-public", "Fiche"],
      lignes: [
        ["Carte de résident longue durée-UE", "L'avis est cité parmi les preuves de vos 5 ans de séjour et de vos ressources.", "[F17359](https://www.service-public.gouv.fr/particuliers/vosdroits/F17359)"],
        ["Carte de résident de 10 ans", "Dans certains cas, l'avis est cité parmi les preuves de 3 ans de résidence.", "[F2208](https://www.service-public.gouv.fr/particuliers/vosdroits/F2208)"],
        ["Regroupement familial", "Le dernier avis d'imposition ou de non-imposition.", "[F11166](https://www.service-public.gouv.fr/particuliers/vosdroits/F11166)"],
        ["Naturalisation", "Les avis des 3 dernières années, et un bordereau de situation fiscale.", "[F34746](https://www.service-public.gouv.fr/particuliers/vosdroits/F34746)"],
      ],
      legende: "Fiches de service-public lues le 27/12/2026.",
    },
    {
      type: "p",
      texte: "Pour un renouvellement, les pièces changent selon votre carte. Suivez la liste officielle de la vôtre : notre guide du [renouvellement du titre de séjour](/articles/renouvellement-titre-sejour-2026-anef-prefecture-documents-delais) explique la démarche.",
    },
    {
      type: "h2",
      texte: "Quelles aides dépendent de votre titre et de vos revenus ?",
      id: "caf-droits-sociaux",
    },
    {
      type: "p",
      texte: "La CAF (la caisse d'allocations familiales) verse plusieurs aides. L'avis de non-imposition est nécessaire pour certaines d'entre elles, par exemple l'aide au logement (F358). Votre titre de séjour compte aussi, mais la règle change selon l'aide :",
    },
    {
      type: "comparaison",
      titre: "Étranger hors Union européenne : la condition de titre",
      colonnes: [
        {
          titre: "RSA et prime d'activité",
          ton: "ambre",
          items: [
            "Un titre qui permet de travailler, depuis au moins 5 ans.",
            "Exceptions, notamment : carte de résident, réfugié, protection subsidiaire, apatride.",
          ],
        },
        {
          titre: "Aide au logement (APL)",
          ton: "bleu",
          items: [
            "Un titre de séjour en cours de validité.",
            "Étudiant : seulement avec une bourse sur critères sociaux, un travail ou une alternance.",
          ],
        },
      ],
      legende: "Sources : service-public [F19778](https://www.service-public.gouv.fr/particuliers/vosdroits/F19778), [F2882](https://www.service-public.gouv.fr/particuliers/vosdroits/F2882), [F12006](https://www.service-public.gouv.fr/particuliers/vosdroits/F12006) et [F1563](https://www.service-public.gouv.fr/particuliers/vosdroits/F1563), lues le 27/12/2026.",
    },
    {
      type: "p",
      texte: "Les autres conditions sont dans notre article sur les [aides sociales des étrangers en France](/articles/aides-sociales-etrangers-france-2026-caf-rsa-apl-prime-activite).",
    },
    {
      type: "h2",
      texte: "Vous avez oublié de déclarer : que faire ?",
      id: "oubli-declaration",
    },
    {
      type: "p",
      texte: "Déclarez sans attendre une lettre des impôts : la majoration est plus faible avant. La fiche [F34175](https://www.service-public.gouv.fr/particuliers/vosdroits/F34175) prévoit une hausse de l'impôt dû. La mise en demeure est la lettre officielle qui vous demande de déclarer.",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "10 %", libelle: "de plus si vous déclarez en retard, sans mise en demeure" },
        { valeur: "20 %", libelle: "si vous déclarez dans les 30 jours après la mise en demeure" },
        { valeur: "40 %", libelle: "si rien n'est déposé 30 jours après cette lettre" },
      ],
      source: "[Service-public F34175](https://www.service-public.gouv.fr/particuliers/vosdroits/F34175), vérifiée le 05/06/2026, lue le 27/12/2026. Des intérêts de 0,20 % par mois s'ajoutent.",
    },
    {
      type: "etapes",
      titre: "Remettre ses papiers en ordre",
      etapes: [
        { titre: "Déclarez l'année oubliée", texte: "Contactez votre service des impôts des particuliers (SIP), qui vous dira comment faire.", quand: "dès maintenant" },
        { titre: "Gardez chaque avis", texte: "Classez vos avis d'imposition ou de non-imposition, année par année." },
        { titre: "Demandez le bordereau P. 237", texte: "Pour une naturalisation : il porte sur 3 ans et doit dater de moins de 3 mois au dépôt (F34746).", quand: "juste avant le dépôt" },
      ],
    },
    {
      type: "appli",
      titre: "Votre prochaine démarche demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, dont les droits et les devoirs.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Que faut-il retenir ?",
      id: "a-retenir",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Déclarez chaque année, même sans revenu. La prochaine déclaration débute en avril 2027 (F358).",
        "Conservez au moins vos avis des 3 dernières années si vous pensez à la naturalisation.",
        "Lisez aussi [les 7 points qui font refuser une naturalisation](/articles/refus-naturalisation-7-erreurs-90-pourcent-candidats) avant de déposer.",
        "Pour votre cas personnel, demandez au centre des impôts, à la préfecture ou à une association comme La Cimade.",
      ],
    },
  ],
  faq: [
    {
      question: "Faut-il déclarer ses impôts avec un titre de séjour étudiant ?",
      reponse: "Oui, si vous vivez en France. Service-public indique que la déclaration est due même avec de faibles ressources, ou aucune. Vous recevez alors un avis de non-imposition. Ce papier peut servir pour certaines aides et pour vos démarches en préfecture.",
    },
    {
      question: "Peut-on renouveler son titre de séjour sans avis d'imposition ?",
      reponse: "Cela dépend de la carte. Chaque titre a sa liste de pièces, et l'avis d'imposition n'est pas demandé partout. Suivez la liste officielle de votre carte. Si l'avis y figure et que vous n'avez pas déclaré, contactez d'abord votre service des impôts.",
    },
    {
      question: "Quels papiers d'impôts faut-il pour une naturalisation ?",
      reponse: "Selon service-public, un salarié fournit ses avis d'imposition ou de non-imposition des 3 dernières années. Il ajoute un bordereau de situation fiscale, le modèle P. 237, qui porte sur ces 3 ans. Ce bordereau doit dater de moins de 3 mois au dépôt du dossier.",
    },
    {
      question: "Que risque-t-on si on oublie de déclarer ses revenus ?",
      reponse: "Service-public prévoit une majoration de l'impôt dû : 10 % pour un retard, 20 % dans les 30 jours après une mise en demeure, 40 % au-delà. Des intérêts de 0,20 % par mois s'ajoutent. Et sans déclaration, il vous manque l'avis demandé pour d'autres démarches.",
    },
  ],
  sources: [
    { titre: "Service-public : impôt sur le revenu, déclaration de revenus annuelle (F358), vérifiée le 20/11/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F358", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : quelles sanctions en cas de déclaration en retard ? (F34175), vérifiée le 05/06/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34175", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : carte de résident longue durée-UE (F17359), vérifiée le 01/12/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17359", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : carte de résident de 10 ans (F2208), vérifiée le 01/07/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2208", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : regroupement familial (F11166), vérifiée le 01/12/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F11166", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : naturalisation, justificatifs de revenus et d'impôts (F34746), vérifiée le 01/01/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34746", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : RSA (F19778), vérifiée le 01/04/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F19778", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : prime d'activité (F2882), vérifiée le 01/12/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2882", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : aide personnalisée au logement (F12006), vérifiée le 01/07/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12006", type: "officiel", luLe: "2026-12-27" },
    { titre: "Service-public : aide au logement d'un étudiant (F1563), vérifiée le 01/07/2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1563", type: "officiel", luLe: "2026-12-27" },
  ],
  aLireAussi: [
    { slug: "declaration-impots-etranger-france-2026-obligations-seuils-risques", ancre: "Déclarer ses impôts quand on est étranger" },
    { slug: "residance-fiscale-france-etranger-imposabilite-test-2026", ancre: "La résidence fiscale" },
    { slug: "dossier-naturalisation-2026-documents-delais-prefecture-anef", ancre: "Le dossier de naturalisation" },
    { slug: "renouvellement-titre-sejour-2026-anef-prefecture-documents-delais", ancre: "Renouveler son titre de séjour" },
  ],
};

export default article;
