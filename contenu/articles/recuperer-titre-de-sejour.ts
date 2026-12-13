import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 13/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Pas de règle des 24 heures ce jour (JORF n° 0290 et 0291
 * des 12 et 13/12 : aucun texte sur nos sujets). Famille guides pratiques et
 * démarches du moment. Requêtes visées : « rendez vous retrait titre de
 * séjour » (1 k à 10 k recherches par mois, + 900 % sur trois mois),
 * « préfecture rendez vous titre de séjour » (1 k à 10 k, + 900 %),
 * « rdv recuperer titre de sejour » (100 à 1 k, + 900 %) ; Planificateur de
 * mots clés, France, « Trouver de nouveaux mots clés » du 13/12/2026
 * (`docs/seo/VOLUMES.md`). Angle : « retrait » veut dire ici aller chercher sa
 * carte, pas le retrait-sanction de `retrait-titre-de-sejour`.
 * Sources lues le 13/12/2026 : service-public F2209 (vérifiée le 06/11/2026 :
 * « Réceptionner la carte de séjour une fois qu'elle est disponible »,
 * rendez-vous, justificatif de paiement à la remise, certificat médical de
 * l'OFII) et A18881 (mise à jour le 12/05/2026 : SMS, montants, achat du
 * timbre quand la demande est acceptée).
 */
const article: Article = {
  slug: "recuperer-titre-de-sejour",
  titre: "Retrait de votre titre de séjour : que faire après le SMS de la préfecture ?",
  titreSeo: "Retrait du titre de séjour : SMS, RDV et timbre",
  resume: "Votre carte de séjour est prête ? Le SMS, le timbre à acheter (350 € ou 250 €), le rendez-vous en préfecture et les pièces à apporter, étape par étape.",
  chapo: "Quand votre demande est acceptée, la préfecture (le bureau de l'État dans votre département) vous prévient, souvent ==par SMS==. Vous achetez alors le timbre fiscal (la taxe à payer), vous prenez rendez-vous si votre préfecture le demande, et vous allez chercher votre carte. Voici les étapes, dans l'ordre.",
  publieLe: "2026-12-13",
  modifieLe: "2026-12-13",
  minutes: 4,
  theme: "Aller chercher son titre de séjour en préfecture une fois qu'il est prêt : le SMS de disponibilité, le timbre fiscal, le rendez-vous, les pièces à apporter",
  motsCles: [
    "rendez vous retrait titre de séjour",
    "retrait titre de séjour",
    "préfecture rendez vous titre de séjour",
    "récupérer titre de séjour",
    "sms titre de séjour disponible",
    "timbre fiscal titre de séjour",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/recuperer-titre-de-sejour.webp",
    alt: "Façade de la préfecture de la Savoie à Chambéry, avec ses colonnes, son drapeau français et un jardin devant",
    largeur: 1200,
    hauteur: 900,
    credit: "Florian Pépellin, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Pr%C3%A9fecture_de_la_Savoie.JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que veut dire « retrait du titre de séjour » ?",
    },
    {
      type: "p",
      texte: "Le titre de séjour est la carte qui vous autorise à vivre en France. Ici, « retrait » veut dire **aller chercher votre carte** quand elle est prête. Ce n'est pas la sanction qui reprend une carte : celle-là a [son propre article](/articles/retrait-titre-de-sejour).",
    },
    {
      type: "etapes",
      titre: "De l'accord à la carte en main",
      etapes: [
        { titre: "Le message de la préfecture", texte: "Votre titre est disponible, avec le montant à payer.", quand: "souvent par SMS" },
        { titre: "Le timbre fiscal", texte: "Achetez-le sur timbres.impots.gouv.fr ou chez un buraliste.", quand: "après l'accord" },
        { titre: "Le rendez-vous", texte: "Prenez-le sur le site de votre préfecture, si elle le demande." },
        { titre: "La remise", texte: "Vous recevez la carte et donnez le justificatif de paiement.", quand: "au guichet" },
      ],
    },
    {
      type: "p",
      texte: "Service-public le dit ainsi : la carte vous est remise par la préfecture ou la sous-préfecture de votre domicile, et « dans la plupart des préfectures, vous devez prendre rendez-vous » ([F2209](https://www.service-public.gouv.fr/particuliers/vosdroits/F2209)).",
    },
    {
      type: "h2",
      texte: "Combien payer, et quand ?",
    },
    {
      type: "p",
      texte: "Le timbre se paie en ligne ou chez un buraliste. Pour un titre de séjour, il s'achète ==quand la demande est acceptée==, pas au dépôt du dossier ([A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881)). Les montants depuis le 1er mai 2026 :",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "350 €", libelle: "première carte, tarif normal" },
        { valeur: "250 €", libelle: "renouvellement, tarif normal" },
        { valeur: "150 €", libelle: "première carte, tarif minoré (étudiant, par exemple)" },
        { valeur: "100 €", libelle: "renouvellement, tarif minoré" },
      ],
      source: "[service-public, A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881), mise à jour le 12/05/2026, lue le 13/12/2026",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le timbre se paie le jour où vous déposez votre demande.",
          vrai: false,
          explication: "Il s'achète quand la demande est acceptée, pour la délivrance de la carte (A18881).",
        },
        {
          texte: "Le budget 2027 double déjà ces montants.",
          vrai: false,
          explication: "Le Sénat l'a voté. Le 11/12/2026, le Gouvernement l'a retiré de son texte, et la loi n'est pas finie. Ces montants s'appliquent aujourd'hui.",
        },
      ],
    },
    {
      type: "p",
      texte: "Le détail, cas par cas (duplicata, tarif minoré), est dans [notre article sur les taxes des titres de séjour](/articles/hausse-taxes-titres-sejour-mai-2026-nouveaux-tarifs-prefecture-loi-finances). Pour le budget 2027, suivez [notre page sur le timbre à 1 000 €](/articles/timbre-naturalisation-1000-euros-senat).",
    },
    {
      type: "h2",
      texte: "Que prendre le jour du rendez-vous ?",
    },
    {
      type: "p",
      texte: "Relisez d'abord le message ou la convocation de la préfecture : les pièces demandées changent d'une préfecture à l'autre. Pour une carte « vie privée et familiale », service-public cite deux pièces à remettre à ce moment-là (F2209) :",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "le **justificatif de paiement** du timbre fiscal ;",
        "le **certificat médical de l'OFII** (Office français de l'immigration et de l'intégration), s'il vous a été demandé pour une première carte.",
      ],
    },
    {
      type: "comparaison",
      titre: "Le bon réflexe, le piège",
      colonnes: [
        { titre: "Le bon réflexe", ton: "vert", items: ["Timbre acheté sur **timbres.impots.gouv.fr** ou chez un buraliste.", "Rendez-vous pris sur le site de la préfecture (**.gouv.fr**).", "Message de la préfecture gardé jusqu'à la remise."] },
        { titre: "Le piège", ton: "rouge", items: ["Un site privé qui vend un créneau de rendez-vous.", "Un lien reçu par SMS qui demande votre carte bancaire.", "Un timbre acheté ailleurs que sur le site officiel."] },
      ],
      legende: "Source : service-public F2209 et A18881, lues le 13/12/2026.",
    },
    {
      type: "encadre",
      titre: "Méfiez-vous des faux SMS",
      texte: "Le message officiel vous informe du montant ; il ne vous fait pas payer sur un lien. Voici [les arnaques qui visent les étrangers](/articles/arnaques-etrangers-france-2026-faux-avocats-prefecture-anef).",
      ton: "ambre",
    },
    {
      type: "appli",
      titre: "Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et si vous ne trouvez pas de rendez-vous ?",
    },
    {
      type: "p",
      texte: "Gardez le document qui prouve que votre demande est en cours : le récépissé ou l'attestation de prolongation d'instruction. Nous expliquons [vos droits avec un récépissé](/articles/recepisse-titre-de-sejour-droits-duree-voyage) et [que faire quand les créneaux sont introuvables](/articles/rdv-prefecture-titre-sejour-introuvable-2026-creneaux-marche-noir). Outre-mer, adressez-vous à la préfecture de votre territoire : ses règles de rendez-vous lui sont propres.",
    },
  ],
  faq: [
    {
      question: "Comment savoir si mon titre de séjour est prêt ?",
      reponse: "La préfecture vous informe que votre titre est disponible. Selon service-public, vous recevez en général un SMS qui l'annonce, avec le montant des taxes à payer. Si rien n'arrive, consultez votre espace ANEF, le site où se font les demandes, ou le site de votre préfecture.",
    },
    {
      question: "Faut-il un rendez-vous pour récupérer son titre de séjour ?",
      reponse: "Dans la plupart des préfectures, oui, selon service-public. La carte est remise par la préfecture ou la sous-préfecture de votre domicile. Renseignez-vous sur le site internet de votre préfecture, qui dit comment prendre le rendez-vous et quelles pièces apporter.",
    },
    {
      question: "Quand acheter le timbre fiscal du titre de séjour ?",
      reponse: "Quand votre demande est acceptée, pas avant. Vous l'achetez sur timbres.impots.gouv.fr ou chez un buraliste. Il coûte 350 € pour une première carte et 250 € pour un renouvellement au tarif normal, depuis le 1er mai 2026. Le justificatif se remet au guichet.",
    },
  ],
  sources: [
    {
      titre: "Service-public : Carte de séjour « vie privée et familiale » (F2209), étape « Réceptionner la carte de séjour », vérifiée le 06/11/2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2209",
      type: "officiel",
      luLe: "2026-12-13",
    },
    {
      titre: "Service-public : Titres de séjour, hausse du timbre fiscal au 1er mai 2026 (A18881), mise à jour le 12/05/2026",
      url: "https://www.service-public.gouv.fr/particuliers/actualites/A18881",
      type: "officiel",
      luLe: "2026-12-13",
    },
    {
      titre: "Assemblée nationale : liste des amendements retenus par le Gouvernement, PLF 2027, première partie, nouvelle lecture (lettre du Premier ministre du 11/12/2026)",
      url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1141598/file/PLF%202027%20P1%20nvelle%20lect%20liste%20des%20amendements%20retenus.pdf",
      type: "officiel",
      luLe: "2026-12-13",
    },
  ],
};

export default article;
