import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 sans changer d'adresse. Réécrit par le robot éditorial
 * le 17/12/2026 (liste « à revérifier »), au format court et visuel, sur l'aide
 * officielle de FranceConnect, sa page « Comptes disponibles » et la page de
 * connexion de l'ANEF (lues le 17/12/2026). Retirés faute de source, ou faux :
 * Yris (remplacé dans la liste officielle), les parts de connexion (« 62 % »,
 * « 24 % »), « 9 cas sur 10 », le déblocage automatique en 24 heures (la DGFiP
 * demande de passer au centre des Finances publiques), les délais de réponse,
 * les heures de maintenance, le code SMS, « pas de hotline ANEF » (il existe le
 * 0 806 001 620), « les vraies questions du QCM officiel ». Les ancres
 * historiques sont gardées, sauf « ameli-refuse » (section fondue).
 */
const article: Article = {
  slug: "anef-franceconnect-bloque-2026-erreur-connexion-solutions",
  titre: "FranceConnect bloqué sur l'ANEF : ce que veut dire votre code d'erreur, et que faire",
  titreSeo: "FranceConnect bloqué sur l'ANEF : que faire ?",
  resume: "Y010008, Y100011, compte impôts bloqué : ce que veut dire chaque erreur FranceConnect, qui contacter, et comment entrer sur l'ANEF sans FranceConnect.",
  chapo: "FranceConnect vous bloque ? ==Vous pouvez entrer sur l'ANEF sans lui==, avec votre numéro étranger et un mot de passe. L'ANEF est le site officiel des démarches de séjour. Pour réparer FranceConnect, regardez le code affiché : il dit d'où vient le problème, et qui peut le régler.",
  publieLe: "2026-05-08",
  modifieLe: "2026-12-17",
  minutes: 4,
  theme: "Les erreurs de FranceConnect à la connexion ANEF : codes d'erreur, compte bloqué, état civil, et connexion sans FranceConnect",
  motsCles: [
    "franceconnect bloqué",
    "anef franceconnect",
    "compte franceconnect bloqué combien de temps",
    "erreur y010008",
    "erreur y100011",
    "anef connexion impossible",
    "compte impôts bloqué",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/franceconnect-cadenas-ordinateur.webp",
    alt: "Un petit cadenas à code, ouvert, posé sur le clavier d'un ordinateur portable",
    largeur: 1024,
    hauteur: 670,
    credit: "Auteur inconnu, via rawpixel",
    licence: "CC0",
    source: "https://www.rawpixel.com/image/5908216/image-background-public-domain-laptop",
  },
  blocs: [
    { type: "h2", texte: "Pourquoi FranceConnect vous bloque ?", id: "comprendre-franceconnect-anef" },
    {
      type: "p",
      texte: "FranceConnect n'est pas un compte. C'est un ==bouton de l'État== qui réutilise un compte que vous avez déjà : impôts, ameli, MSA, L'Identité Numérique La Poste, France Identité, TrustMe ou l'appli carte Vitale ([liste officielle](https://franceconnect.gouv.fr/comptes-disponibles/)).",
    },
    {
      type: "p",
      texte: "À chaque connexion, il compare votre identité avec un fichier national d'état civil, le RNIPP. Si un détail change, l'accès est refusé. Cherchez votre code :",
    },
    {
      type: "tableau",
      entetes: ["Code affiché", "Ce qu'il veut dire", "Qui peut le régler"],
      lignes: [
        ["**Y010008**", "Identité non trouvée", "Votre compte (impôts, ameli…), puis votre caisse d'assurance maladie"],
        ["**Y010004**", "Identité incomplète ou différente", "Les mêmes"],
        ["**Y010006**", "Identité présente plusieurs fois", "Votre caisse d'assurance maladie (CPAM ou MSA)"],
        ["**Y010009**", "Données absentes ou mal écrites", "L'assistance du compte utilisé"],
        ["**Y100011**", "Vous avez bloqué ce compte", "Vous, sur votre tableau de bord FranceConnect"],
      ],
      legende: "Source : aide officielle de FranceConnect, lue le 17/12/2026.",
    },
    { type: "h2", texte: "Né à l'étranger : pourquoi l'identité n'est pas reconnue ?", id: "huit-erreurs-courantes" },
    {
      type: "p",
      texte: "Deux causes reviennent souvent. La première : un numéro de sécurité sociale ==provisoire==. Seules les personnes avec un numéro définitif sont dans le fichier ([FranceConnect](https://aide.franceconnect.gouv.fr/faq/erreurs-connexions/je-recois-une-erreur-y010004-ou-y010008-que-faire/)). La seconde : une faute dans l'état civil. Comparez votre compte avec votre acte de naissance :",
    },
    {
      type: "comparaison",
      titre: "Ce qui passe, ce qui bloque",
      colonnes: [
        {
          titre: "Reconnu",
          ton: "vert",
          items: ["Votre nom de famille", "Tous les prénoms, avec les tirets", "La ville de naissance", "L'alphabet latin"],
        },
        {
          titre: "Souvent refusé",
          ton: "rouge",
          items: ["Votre nom d'usage, seul", "Un prénom oublié ou mal écrit", "La ville où vous habitez", "Un nom en arabe ou en cyrillique"],
        },
      ],
      legende: "Source : aide officielle de FranceConnect, lue le 17/12/2026.",
    },
    {
      type: "p",
      texte: "Si la faute est dans le fichier national, demandez la correction à votre caisse d'assurance maladie. C'est la règle pour les personnes [nées à l'étranger](https://aide.franceconnect.gouv.fr/faq/erreur-etat-civil/je-suis-ne-a-l-etranger-et-je-constate-une-erreur-dans-mon-etat-civil/).",
    },
    { type: "h2", texte: "Compte impôts ou ameli bloqué : qui appeler ?", id: "impots-gouv-refuse" },
    {
      type: "p",
      texte: "FranceConnect ne connaît pas votre mot de passe. ==Il se change sur le site du compte utilisé.== Voici les cas les plus courants :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**Mot de passe impôts oublié** : sur impots.gouv.fr, entrez votre numéro fiscal, puis demandez un nouveau mot de passe. Un lien arrive par e-mail.",
        "**Compte impôts bloqué pour votre sécurité** : allez en personne dans votre centre des Finances publiques.",
        "**Mot de passe ameli oublié** : cliquez sur « Mot de passe oublié ? ». Le lien reçu est valable 30 minutes. Sans accès à l'e-mail, appelez le 36 46.",
        "**Code Y100011** : ouvrez votre tableau de bord FranceConnect avec un autre compte, puis « Gérer mes accès ».",
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Un compte impôts bloqué se débloque seul au bout de 24 heures.",
          vrai: false,
          explication: "Pour un blocage de sécurité, l'aide officielle demande de se rendre au centre des Finances publiques.",
        },
        {
          texte: "Sans bouton sur la page d'erreur, il faut écrire à FranceConnect.",
          vrai: false,
          explication: "Fermez complètement le navigateur, rouvrez-le, puis réessayez. C'est le conseil officiel.",
        },
      ],
    },
    { type: "h2", texte: "Comment entrer sur l'ANEF sans FranceConnect ?", id: "creer-compte-anef-email" },
    {
      type: "p",
      texte: "La [page de connexion de l'ANEF](https://administration-etrangers-en-france.interieur.gouv.fr/) propose deux entrées. Vous pouvez laisser FranceConnect de côté :",
    },
    {
      type: "etapes",
      titre: "Le chemin sans FranceConnect",
      etapes: [
        { titre: "Entrez votre identifiant", texte: "C'est votre numéro étranger. Si vous n'en avez pas, votre adresse e-mail." },
        { titre: "Entrez le mot de passe", texte: "Perdu ? Cliquez sur « Mot de passe oublié ? »." },
        { titre: "Pas encore de compte ?", texte: "Créez-le avec le numéro et les dates de votre visa ou titre de séjour, la carte qui vous autorise à vivre en France." },
        { titre: "Toujours bloqué ?", texte: "Appelez l'assistance de l'ANEF au 0 806 001 620.", quand: "du lundi au vendredi, 9 h à 17 h" },
      ],
    },
    {
      type: "appli",
      titre: "De retour sur votre dossier ? Pensez à l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    { type: "h2", texte: "Et si rien ne marche ?", id: "support-anef-dernier-recours" },
    {
      type: "p",
      texte: "Notez le code d'erreur et faites une capture d'écran : l'assistance en aura besoin. Voyez aussi [les autres blocages de connexion ANEF](/articles/anef-mon-compte-connexion-probleme-solution-2026), [la création du compte pas à pas](/articles/compte-anef-creer-2026-guide-pas-a-pas) et [le code de connexion prévu le 4 janvier 2027](/articles/anef-code-connexion). Ne donnez jamais vos mots de passe à une personne qui propose de « débloquer » votre compte.",
    },
  ],
  faq: [
    {
      question: "Compte FranceConnect bloqué : combien de temps ?",
      reponse: "L'aide officielle ne donne pas de durée. Si vous avez bloqué le compte vous-même (code Y100011), le déblocage est immédiat sur votre tableau de bord FranceConnect. Si les impôts ont bloqué votre espace par sécurité, il faut aller au centre des Finances publiques.",
    },
    {
      question: "Que veut dire l'erreur Y010008 sur FranceConnect ?",
      reponse: "Elle veut dire « identité non trouvée ». Vos informations ne correspondent pas au fichier national d'état civil, ou vous n'y êtes pas encore. C'est le cas avec un numéro de sécurité sociale provisoire. Vérifiez votre nom, vos prénoms, votre date et votre ville de naissance.",
    },
    {
      question: "Peut-on utiliser l'ANEF sans FranceConnect ?",
      reponse: "Oui. La page de connexion accepte aussi votre numéro étranger et un mot de passe. Si vous n'avez pas de compte, vous pouvez en créer un avec le numéro de votre visa ou de votre titre de séjour, et ses dates de validité.",
    },
  ],
  sources: [
    {
      titre: "FranceConnect : les comptes disponibles",
      url: "https://franceconnect.gouv.fr/comptes-disponibles/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Aide FranceConnect : erreurs Y010004 et Y010008 (identité non reconnue)",
      url: "https://aide.franceconnect.gouv.fr/faq/erreurs-connexions/je-recois-une-erreur-y010004-ou-y010008-que-faire/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Aide FranceConnect : erreurs lors de la connexion (Y010006, Y010009, Y100011)",
      url: "https://aide.franceconnect.gouv.fr/faq/erreurs-connexions/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Aide FranceConnect : mon compte impôts a été bloqué, que faire ?",
      url: "https://aide.franceconnect.gouv.fr/faq/comptes-identifiants/compte-impots/mon-compte-impots-a-ete-bloque-que-faire/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Aide FranceConnect : réinitialiser le mot de passe du compte ameli",
      url: "https://aide.franceconnect.gouv.fr/faq/comptes-identifiants/compte-ameli/comment-reinitialiser-le-mot-de-passe-du-compte-ameli/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Aide FranceConnect : né à l'étranger, corriger une erreur d'état civil",
      url: "https://aide.franceconnect.gouv.fr/faq/erreur-etat-civil/je-suis-ne-a-l-etranger-et-je-constate-une-erreur-dans-mon-etat-civil/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "ANEF : page de connexion et création de compte",
      url: "https://administration-etrangers-en-france.interieur.gouv.fr/",
      type: "officiel",
      luLe: "2026-12-17",
    },
    {
      titre: "Ministère de l'Intérieur (DGEF) : Renforcement de la sécurité des comptes ANEF (horaires du Centre de contact citoyen)",
      url: "https://www.immigration.interieur.gouv.fr/renforcement-de-securite-des-comptes-anef",
      type: "officiel",
      luLe: "2026-12-15",
    },
  ],
};

export default article;
