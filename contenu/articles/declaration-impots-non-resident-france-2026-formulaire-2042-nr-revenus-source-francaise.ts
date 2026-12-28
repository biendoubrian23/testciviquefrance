import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026, réécrit en entier par le robot éditorial le 28/12/2026
 * (`docs/seo/ROBOT.md`), même adresse. Retirés, faux ou sans source : la date
 * limite du 23 mai 2026 (21 mai), le seuil de 28 797 € (29 579 €), les cases,
 * l'exemple d'économie de 1 200 €, les majorations, « 125+ conventions ».
 * Requêtes déjà servies par la page, gardées : « 2042 nr », « 2042 nr
 * formulaire », « cerfa 2042 nr », le taux minimum et la retenue à la source.
 * Sources lues le 28/12/2026 : dossier de la DGFiP « Déclaration des revenus
 * 2025 » des non-résidents (publié par l'ambassade de France au Maroc),
 * BOI-BAREME-000043, R10245, F62, F1419, ambassade de France à Londres.
 * impots.gouv.fr était en maintenance : relire les dates et le seuil de 2027
 * à leur parution.
 */
const article: Article = {
  slug: "declaration-impots-non-resident-france-2026-formulaire-2042-nr-revenus-source-francaise",
  titre: "Formulaire 2042-NR : qui doit le remplir, et quel impôt paie un non-résident en France ?",
  titreSeo: "2042-NR : formulaire et impôt des non-résidents",
  resume: "Le formulaire 2042-NR sert l'année du départ ou du retour en France. Taux minimum de 20 %, taux moyen, retenue à la source, dates : les règles.",
  chapo: "Le formulaire ==2042-NR== (cerfa 11942) sert l'année où vous quittez la France, ou celle où vous y revenez. Il déclare vos revenus français de la période passée à l'étranger. Un non-résident paie en principe au moins ==20 %== d'impôt sur ses revenus français. Il peut demander un taux plus bas.",
  publieLe: "2026-04-28",
  modifieLe: "2026-12-28",
  minutes: 5,
  theme: "La déclaration d'impôts des non-résidents : formulaire 2042-NR, taux minimum, taux moyen et retenue à la source",
  motsCles: [
    "2042 nr",
    "2042-nr",
    "formulaire 2042 nr",
    "cerfa 2042 nr",
    "déclaration impôts non résident",
    "taux moyen non résident",
    "taux minimum 20 % non résident",
    "barème retenue à la source non résident 2026",
  ],
  rubrique: "conseils",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/impots-non-resident-calculatrice.webp",
    alt: "Une calculatrice posée à côté d'un carnet, avec un calcul écrit à la main et un stylo",
    largeur: 1023,
    hauteur: 578,
    credit: "Leonid Mamchenkov, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/37165469@N00/373592682",
  },
  blocs: [
    {
      type: "h2",
      texte: "À quoi sert le formulaire 2042-NR ?",
    },
    {
      type: "p",
      texte: "Un non-résident, c'est une personne qui a son foyer fiscal à l'étranger, mais qui touche des revenus venus de France. Le [formulaire 2042-NR](https://www.service-public.gouv.fr/particuliers/vosdroits/R10245) déclare ceux perçus après le départ, ou avant le retour. Il s'ajoute à la déclaration habituelle, la 2042 :",
    },
    {
      type: "comparaison",
      titre: "L'année suivante, deux formulaires",
      colonnes: [
        {
          titre: "Vous avez quitté la France",
          ton: "bleu",
          items: [
            "**2042** : tous vos revenus, du 1er janvier au départ",
            "**2042-NR** : vos revenus français, du départ au 31 décembre",
          ],
        },
        {
          titre: "Vous êtes revenu en France",
          ton: "vert",
          items: [
            "**2042-NR** : vos revenus français, du 1er janvier au retour",
            "**2042** : tous vos revenus, du retour au 31 décembre",
          ],
        },
      ],
      legende: "Source : administration fiscale (DGFiP), dossier des non-résidents 2026, lu le 28/12/2026.",
    },
    {
      type: "p",
      texte: "En ligne, le 2042-NR se trouve dans l'onglet « Déclarations annexes ». Vous vivez en France toute l'année ? Il ne vous concerne pas : lisez plutôt notre guide de la [première déclaration d'impôts](/articles/declaration-impots-premiere-annee-france-etranger-2026-guide-debutant).",
    },
    {
      type: "h2",
      texte: "Êtes-vous non-résident pour les impôts ?",
    },
    {
      type: "p",
      texte: "La nationalité et le titre de séjour ne décident pas. Un seul de ces points suffit pour avoir son domicile fiscal en France ([F62](https://www.service-public.gouv.fr/particuliers/vosdroits/F62)) :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "votre foyer, ou votre lieu de séjour principal, est en France ;",
        "votre activité principale est en France ;",
        "le centre de vos intérêts économiques est en France.",
      ],
    },
    {
      type: "p",
      texte: "Si aucun ne s'applique, la France ne taxe que vos revenus français : loyers, salaires d'un travail fait en France, pensions versées par une caisse française, dividendes. Une convention fiscale (un accord entre deux pays pour éviter de payer deux fois) peut changer la règle.",
    },
    {
      type: "h2",
      texte: "Taux minimum ou taux moyen : lequel choisir ?",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "20 %", libelle: "taux minimum jusqu'à 29 579 € (14,4 % pour des revenus d'outre-mer)" },
        { valeur: "30 %", libelle: "taux minimum au-delà de ce seuil (20 % pour des revenus d'outre-mer)" },
      ],
      source: "[DGFiP, dossier des non-résidents](https://ma.diplomatie.gouv.fr/files/ma/files/Actualit%C3%A9s/informations-pratiques-declaration-des-revenus-2025-des-non-residents.pdf), revenus de 2025, lu le 28/12/2026",
    },
    {
      type: "p",
      texte: "Le ==taux moyen== est calculé sur tous vos revenus, français et étrangers. Mais il ne s'applique qu'à vos revenus français : le reste n'est pas taxé. L'administration le retient seulement s'il est meilleur pour vous. Elle écrit donc que vous avez « toujours intérêt » à le demander.",
    },
    {
      type: "etapes",
      titre: "Demander le taux moyen en ligne",
      etapes: [
        { titre: "Cochez la case", texte: "« Bénéficier du taux moyen d'imposition (s'il est plus favorable) »", quand: "à l'étape 3" },
        { titre: "Indiquez tous vos revenus", texte: "Français et étrangers, pour tout le foyer. Sur papier, c'est la case 8TM.", quand: "avant la signature" },
        { titre: "Gardez les preuves", texte: "L'administration peut vous les demander." },
      ],
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Déclarer ses revenus étrangers pour le taux moyen les rend imposables en France.",
          vrai: false,
          explication: "Ils servent seulement à calculer le taux. Le revenu mondial n'est pas taxé (DGFiP).",
        },
        {
          texte: "La retenue à la source d'un non-résident est la même que celle d'un résident.",
          vrai: false,
          explication: "Salaires et pensions ont un barème à part, à trois tranches.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Retenue à la source : quel barème en 2026 ?",
    },
    {
      type: "p",
      texte: "L'employeur ou la caisse de retraite prélève directement cette retenue, après un abattement (une baisse) de 10 %. Elle vise les salaires d'un travail fait en France et les pensions. Les loyers, eux, passent par des acomptes pris sur votre compte bancaire.",
    },
    {
      type: "tableau",
      entetes: ["Part du revenu annuel de 2026", "Taux", "Outre-mer (DOM)"],
      lignes: [
        ["Jusqu'à 17 275 €", "0 %", "0 %"],
        ["De 17 275 € à 50 112 €", "12 %", "8 %"],
        ["Au-delà de 50 112 €", "20 %", "14,4 %"],
      ],
      legende: "Source : Bofip, BOI-BAREME-000043 (2 avril 2026), lu le 28/12/2026.",
    },
    {
      type: "appli",
      titre: "Vous revenez vivre en France ? L'examen civique vous attend peut-être",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Quand déclarer, et à qui parler ?",
    },
    {
      type: "p",
      texte: "En 2026, les non-résidents avaient jusqu'au ==21 mai== en ligne, et jusqu'au 19 mai sur papier. Les revenus de 2026 se déclarent au printemps 2027. Nous n'avons pas trouvé de dates officielles au 28 décembre 2026.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Première déclaration ? L'administration demande le papier, par la poste : Service des impôts des particuliers non-résidents, 10 rue du Centre, TSA 10010, 93465 Noisy-le-Grand Cedex.",
        "Une question ? Appelez le +33 1 72 95 20 42, du lundi au vendredi, de 9 h à 16 h, heure de Paris.",
        "Vous hésitez sur votre pays d'impôt ? Voyez [la résidence fiscale](/articles/residance-fiscale-france-etranger-imposabilite-test-2026).",
        "Vous touchez une pension à l'étranger ? Lisez [la retraite et le retour au pays](/articles/retraite-etranger-france-2026-droits-aspa-pension-retour-pays).",
      ],
    },
  ],
  faq: [
    {
      question: "Où trouver le formulaire 2042-NR ?",
      reponse: "Le formulaire 2042-NR (cerfa 11942) est présenté sur service-public.gouv.fr, page R10245. Si vous déclarez en ligne sur impots.gouv.fr, ouvrez l'onglet « Déclarations annexes » et cochez-le. La déclaration en ligne est la règle, sauf exceptions, comme une première déclaration.",
    },
    {
      question: "Quel est le taux d'imposition d'un non-résident en France ?",
      reponse: "Pour les revenus de 2025, le taux minimum est de 20 % jusqu'à 29 579 €, puis de 30 % au-delà. Si le barème habituel donne un taux plus haut, c'est lui qui s'applique. Vous pouvez demander le taux moyen, retenu s'il est plus favorable.",
    },
    {
      question: "Un non-résident doit-il déclarer ses loyers français ?",
      reponse: "Oui. Les loyers d'un logement situé en France sont des revenus de source française, que le logement soit vide ou meublé. Ils se déclarent en France, même si vous vivez à l'étranger. La convention fiscale avec votre pays dit comment éviter de payer deux fois.",
    },
  ],
  sources: [
    { titre: "DGFiP : dossier spécial, déclaration des revenus 2025 des non-résidents (publié par l'ambassade de France au Maroc)", url: "https://ma.diplomatie.gouv.fr/files/ma/files/Actualit%C3%A9s/informations-pratiques-declaration-des-revenus-2025-des-non-residents.pdf", type: "officiel", luLe: "2026-12-28" },
    { titre: "Bofip : tarif 2026 de la retenue à la source des non-résidents (BOI-BAREME-000043)", url: "https://bofip.impots.gouv.fr/bofip/13631-PGP.html/identifiant=BOI-BAREME-000043-20260402", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : formulaire 2042-NR, départ à l'étranger ou retour en France (R10245)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R10245", type: "officiel", luLe: "2026-12-28" },
    { titre: "Service-public : comment déterminer son domicile fiscal ? (F62)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F62", type: "officiel", luLe: "2026-12-28" },
    { titre: "Ambassade de France au Royaume-Uni : impôt sur le revenu, taux moyen et case 8TM", url: "https://uk.diplomatie.gouv.fr/fr/impot-sur-le-revenu-0", type: "officiel", luLe: "2026-12-28" },
  ],
};

export default article;
