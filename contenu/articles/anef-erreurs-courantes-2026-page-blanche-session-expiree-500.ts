import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse. Réécrit par le robot éditorial
 * le 18/12/2026 (liste « à revérifier »), au format court et visuel, sur la
 * foire aux questions « séjour » de l'ANEF (lue le 18/12/2026 dans
 * assets/i18n/faq/sejour/fr.json, questions 11, 16, 18, 22, 23 et 26), la FAQ
 * ANEF transverse de la DGEF (27/01/2023) et la fiche R59398. Retirés faute de
 * source officielle : les « 12 erreurs classées par fréquence », leurs causes
 * et leurs délais, les navigateurs et réglages « recommandés », les tailles et
 * formats de fichiers, la résolution de 300 DPI, les « horaires de
 * maintenance officieux », le blocage d'adresse IP, le montant de 25 €, les
 * sites de compression privés. Trois ancres historiques sont gardées.
 * Couverture reprise de `anef-mon-compte-connexion-probleme-solution-2026`.
 */
const article: Article = {
  slug: "anef-erreurs-courantes-2026-page-blanche-session-expiree-500",
  titre: "Erreur sur l'ANEF, page blanche, code e-photo refusé : que faire, d'après l'aide officielle",
  titreSeo: "ANEF erreur ou page blanche : que faire ?",
  resume: "Page blanche, message d'erreur, e-photo ou timbre refusé sur l'ANEF : ce que dit l'aide officielle, et qui appeler (0 806 001 620) si rien ne marche.",
  chapo: "Une page blanche ou un message d'erreur sur l'ANEF (le site des démarches des étrangers) ? Faites une ==copie d'écran== où l'on voit l'adresse de la page, la date et l'heure. Envoyez-la par le formulaire « Contact » du site, ou appelez le centre de contact citoyens au 0 806 001 620. Pour l'e-photo et le timbre, les règles sont plus simples qu'on le croit.",
  publieLe: "2026-05-08",
  modifieLe: "2026-12-18",
  minutes: 4,
  theme: "Les erreurs et blocages sur l'ANEF (page blanche, erreur technique, code e-photo, timbre fiscal, pièce manquante) et les solutions données par l'aide officielle",
  motsCles: [
    "anef erreur",
    "anef page blanche",
    "anef erreur technique",
    "anef bug",
    "anef code e-photo non reconnu",
    "anef timbre fiscal refusé",
    "anef contact problème technique",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/anef-connexion-ordinateur.webp",
    alt: "Deux mains posées sur le clavier d'un ordinateur portable, sur un bureau",
    largeur: 1024,
    hauteur: 683,
    credit: "Image Catalog, via Flickr",
    licence: "CC0",
    source: "https://www.flickr.com/photos/132795455@N08/21713977623",
  },
  blocs: [
    { type: "h2", texte: "Que faire quand l'ANEF affiche une erreur ?", id: "douze-erreurs-tableau" },
    {
      type: "p",
      texte: "L'ANEF (administration numérique des étrangers en France), c'est le site du ministère de l'Intérieur pour les démarches des étrangers : titre de séjour, changement d'adresse, naturalisation. Son aide officielle ne donne pas la cause de chaque bug. Elle dit quoi faire, selon ce que vous voyez.",
    },
    {
      type: "p",
      texte: "Un mot revient souvent : le timbre fiscal. C'est la taxe que vous payez pour obtenir votre carte, achetée en ligne ou dans un bureau de tabac. Voici les cas les plus fréquents :",
    },
    {
      type: "tableau",
      entetes: ["Ce que vous voyez", "Ce que dit l'aide officielle"],
      lignes: [
        ["Page blanche, erreur technique, démarche bloquée", "Faites une copie d'écran (adresse, date, heure, message), puis écrivez par « Contact » ou appelez le 0 806 001 620."],
        ["Mot de passe refusé", "Cliquez sur « Mot de passe oublié » : le lien part à l'e-mail donné à la création du compte."],
        ["Code e-photo refusé", "Un code sert une seule fois, 6 mois au plus. Le transfert peut prendre 24 à 48 heures."],
        ["Timbre fiscal refusé", "Il faut un timbre électronique à 16 chiffres. Le timbre papier ne marche pas."],
        ["E-mail « pièce manquante »", "Ouvrez la notification sur votre compte et joignez le bon document."],
      ],
    },
    {
      type: "p",
      texte: "Source : [FAQ de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq), lue le 18/12/2026. Il vous manque un document demandé ? Vous pouvez joindre une lettre écrite à la main, photographiée ou scannée, qui explique votre situation.",
    },
    { type: "h2", texte: "Votre code e-photo ne passe pas ?", id: "bugs-connus-contournements" },
    {
      type: "p",
      texte: "L'e-photo, c'est la photo d'identité avec un code, faite chez un photographe ou dans une cabine agréée. Le code se tape à l'étape « Justificatifs ». Trois chiffres expliquent la plupart des refus :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "1", libelle: "seule démarche en ligne par code e-photo" },
        { valeur: "6 mois", libelle: "de validité du code, au plus" },
        { valeur: "24 à 48 h", libelle: "pour que la photo et la signature arrivent sur l'ANEF" },
      ],
      source: "[FAQ de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq), question « Mon code e-photo n'est pas reconnu », lue le 18/12/2026",
    },
    {
      type: "p",
      texte: "Après 48 heures, signalez le problème à la cabine (par la [carte des cabines et photographes](https://permisdeconduire.ants.gouv.fr/services/geolocaliser-les-photographes-habilites)) ou au photographe lui-même.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Un timbre fiscal papier est accepté sur l'ANEF.",
          vrai: false,
          explication: "Seul le timbre électronique, avec un numéro à 16 chiffres, est accepté (FAQ de l'ANEF).",
        },
        {
          texte: "Vous pouvez réutiliser l'e-photo de votre dernière demande.",
          vrai: false,
          explication: "Une fois la demande aboutie ou close, le code ne sert plus. Il faut une nouvelle e-photo (FAQ de l'ANEF).",
        },
      ],
    },
    { type: "h2", texte: "À qui demander de l'aide, dans l'ordre ?", id: "checklist-avant-soumission" },
    {
      type: "p",
      texte: "Si le blocage dure, ne recommencez pas la démarche dix fois : vous perdriez du temps. Suivez plutôt ces étapes, dans l'ordre :",
    },
    {
      type: "etapes",
      titre: "Votre recours en cas de blocage",
      etapes: [
        { titre: "Gardez une preuve", texte: "Une copie d'écran avec l'adresse de la page, la date, l'heure et le message." },
        { titre: "Écrivez au centre de contact", texte: "Bouton « Contact » en bas du site, avec vos copies d'écran." },
        { titre: "Ou appelez", texte: "Le centre de contact citoyens, au 0 806 001 620." },
        { titre: "Allez au point numérique", texte: "Si rien ne marche : e-MERAUDE, l'accueil numérique de votre préfecture.", quand: "en dernier" },
      ],
    },
    {
      type: "p",
      texte: "La préfecture, c'est le bureau de l'État dans votre département. Pour une question sur la règle elle-même, et non sur le site, appelez Allô service public au 3939 ou lisez service-public.fr.",
    },
    {
      type: "appli",
      titre: "Votre titre de séjour mènera peut-être à l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    { type: "h2", texte: "Et si le problème vient de la connexion ?" },
    {
      type: "p",
      texte: "Identifiant ou mot de passe refusé : lisez [que faire quand la connexion ANEF échoue](/articles/anef-mon-compte-connexion-probleme-solution-2026). Message d'erreur de FranceConnect : voyez [les codes d'erreur expliqués](/articles/anef-franceconnect-bloque-2026-erreur-connexion-solutions). Et préparez le [code de connexion demandé à partir du 4 janvier 2027](/articles/anef-code-connexion).",
    },
  ],
  faq: [
    {
      question: "Comment contacter l'ANEF en cas de problème technique ?",
      reponse: "Utilisez le formulaire « Contact » du site, en joignant une copie d'écran où l'on voit l'adresse de la page, la date, l'heure et le message d'erreur. Vous pouvez aussi appeler le centre de contact citoyens au 0 806 001 620.",
    },
    {
      question: "Pourquoi mon code e-photo n'est pas reconnu sur l'ANEF ?",
      reponse: "Un code sert pour une seule démarche et reste valable 6 mois. S'il a déjà servi ou s'il est trop ancien, refaites une e-photo. La photo peut aussi mettre 24 à 48 heures à arriver : après ce délai, signalez-le à la cabine ou au photographe.",
    },
    {
      question: "Que faire si la page de l'ANEF reste blanche ?",
      reponse: "L'aide officielle ne donne pas de cause précise. Faites une copie d'écran avec l'adresse, la date et l'heure, puis écrivez au centre de contact par le bouton « Contact », ou appelez le 0 806 001 620. Si le blocage dure, demandez le point d'accueil numérique de votre préfecture.",
    },
  ],
  sources: [
    {
      titre: "ANEF : foire aux questions sur le séjour (problème technique, e-photo, timbre fiscal, pièce manquante, mot de passe)",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/usagers/#/faq",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Direction générale des étrangers en France : FAQ ANEF Séjour, transverse (27/01/2023), publiée par la préfecture du Jura",
      url: "https://www.jura.gouv.fr/index.php/contenu/telechargement/26624/208719/file/FAQ%20ANEF%20transverse.pdf",
      type: "officiel",
      luLe: "2026-12-18",
    },
    {
      titre: "Service-public : faire une demande sur internet pour un titre de séjour ou un changement de situation (ANEF), fiche R59398 (vérifiée le 16/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R59398",
      type: "officiel",
      luLe: "2026-12-18",
    },
  ],
};

export default article;
