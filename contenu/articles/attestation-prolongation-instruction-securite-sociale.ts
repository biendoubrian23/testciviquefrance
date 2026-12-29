import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 20/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Règle des 24 heures : arrêté du 16 décembre 2026
 * (SFHS2633134A), JORF n° 0297 du 20/12/2026, lu en entier dans l'archive open
 * data de la DILA (`JORF_20261220-003147.tar.gz`, JORFTEXT000055297966, articles
 * JORFARTI000055297974 et JORFARTI000055297979). Il modifie l'article 1er de
 * l'arrêté du 10 mai 2017 (liste des documents qui prouvent le séjour régulier
 * pour la Sécurité sociale, R. 111-3 du code de la sécurité sociale), dont la
 * version en vigueur au 20/12/2026 a été lue sur Légifrance le même jour :
 * récépissé de première demande ajouté, attestation de prolongation
 * d'instruction (2 cas), récépissé des apatrides et attestation de décision
 * favorable ajoutés, ancien 20 (« tout document nominatif » de la préfecture)
 * abrogé. Pas de date d'entrée en vigueur : le lendemain de la publication,
 * 21/12/2026 (code civil, article 1er). L'arrêté répond à la décision du
 * Conseil d'État n° 502860 du 5 mai 2026 (points 37, 38 ; article 3), relue le
 * 20/12. La liste de la CAF (D. 512-1 du code de la sécurité sociale) n'est pas
 * modifiée : recherche Légifrance du 20/12/2026, aucun article de code ne cite
 * l'attestation hors CESEDA.
 * Mis à jour le 29/12/2026 : la CAF a sa nouvelle liste (décret n° 2026-1287,
 * JORF du 29/12, en vigueur le 30/12) ; F13842, vérifiée le 22/12, est à jour.
 */
const article: Article = {
  slug: "attestation-prolongation-instruction-securite-sociale",
  titre: "Attestation de prolongation d'instruction : la Sécurité sociale doit l'accepter à partir du 21 décembre",
  titreSeo: "Attestation de prolongation et Sécurité sociale",
  resume: "Un arrêté du 16 décembre 2026 ajoute l'attestation de prolongation d'instruction aux papiers qui ouvrent la Sécurité sociale. Ce qui change, et pour qui.",
  chapo: "À partir du ==21 décembre 2026==, l'attestation de prolongation d'instruction prouve votre séjour régulier auprès de la Sécurité sociale. Un arrêté (une décision des ministres) publié au Journal officiel (le journal des lois) du 20 décembre l'ajoute à la liste officielle. Le récépissé de première demande y entre aussi. La CAF a sa propre liste, qui change le 30 décembre.",
  publieLe: "2026-12-20",
  modifieLe: "2026-12-29",
  minutes: 4,
  theme: "Les documents qui prouvent le séjour régulier pour la Sécurité sociale, après l'arrêté du 16 décembre 2026 (attestation de prolongation d'instruction, récépissé de première demande, attestation de décision favorable)",
  motsCles: [
    "attestation de prolongation d'instruction sécurité sociale",
    "attestation de prolongation d'instruction CPAM",
    "attestation de prolongation d'instruction assurance maladie",
    "arrêté 16 décembre 2026 titres de séjour sécurité sociale",
    "récépissé première demande sécurité sociale",
    "attestation de décision favorable CPAM",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/attestation-prolongation-securite-sociale.webp",
    alt: "Un médecin en blouse blanche, stéthoscope autour du cou, remplit un formulaire à son bureau",
    largeur: 960,
    hauteur: 640,
    credit: "Direct Media, via StockSnap",
    licence: "CC0",
    source: "https://stocksnap.io/photo/doctor-working-WTWX4BZ4FD",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qui change le 21 décembre ?",
    },
    {
      type: "p",
      texte: "Pour être soigné et remboursé par la Sécurité sociale, un étranger doit prouver que son séjour est régulier. Une liste officielle dit quels papiers comptent ([arrêté du 10 mai 2017](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034677457)). Elle ne citait pas les papiers donnés par l'**ANEF**, le site officiel des demandes de titre de séjour.",
    },
    {
      type: "p",
      texte: "Or l'**attestation de prolongation d'instruction** est un papier de l'ANEF : elle prouve que vous êtes en règle pendant que l'État étudie votre demande. Certaines caisses la refusaient. L'[arrêté du 16 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055297966) corrige la liste :",
    },
    {
      type: "frise",
      titre: "De la décision du juge au nouveau texte",
      dates: [
        { date: "5 mai 2026", texte: "Le Conseil d'État juge illégal de ne pas compléter la liste. Il donne 6 mois à l'État." },
        { date: "16 décembre 2026", texte: "Les ministres de la Santé et de l'Intérieur signent l'arrêté." },
        { date: "20 décembre 2026", texte: "Publication au Journal officiel." },
        { date: "21 décembre 2026", texte: "Entrée en vigueur, le lendemain de la publication.", fort: true },
      ],
    },
    {
      type: "h2",
      texte: "Quels papiers sont acceptés désormais ?",
    },
    {
      type: "p",
      texte: "Les cartes de séjour restent sur la liste. Voici ce que l'arrêté ajoute et retire. Un récépissé, c'est le papier provisoire que la préfecture (le service de l'État qui délivre les titres) remet pendant l'étude d'une demande.",
    },
    {
      type: "comparaison",
      titre: "La liste de la Sécurité sociale, avant et après",
      colonnes: [
        {
          titre: "Jusqu'au 20 décembre",
          ton: "gris",
          items: [
            "Récépissé de **renouvellement** seulement.",
            "Pas d'attestation de l'ANEF.",
            "Carte « compétences et talents » (ancien nom).",
          ],
        },
        {
          titre: "Ajouté le 21 décembre",
          ton: "vert",
          items: [
            "Récépissé de **première demande**.",
            "Attestation de prolongation d'instruction (première demande ou renouvellement).",
            "La même attestation pour les réfugiés, la protection subsidiaire et les apatrides.",
            "Récépissé des apatrides.",
            "Attestation de décision favorable.",
          ],
        },
        {
          titre: "Retiré",
          ton: "rouge",
          items: ["« À défaut, tout document nominatif » de la préfecture prouvant que vous êtes enregistré."],
        },
      ],
      legende: "Source : arrêté du 16 décembre 2026, article 1er, et version en vigueur de l'arrêté du 10 mai 2017, lus le 20/12/2026.",
    },
    {
      type: "encadre",
      titre: "Un papier sort de la liste",
      texte: "Jusqu'ici, faute de mieux, un document nominatif de la préfecture pouvait suffire. Cette porte de secours est supprimée. Gardez donc un papier de la nouvelle liste, en cours de validité.",
      ton: "ambre",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "La CAF suit la même liste que la Sécurité sociale.",
          vrai: false,
          explication: "Elle a la sienne (article D. 512-1). Dès le 30 décembre 2026, l'attestation y figure pour un renouvellement, mais rarement pour une première demande.",
        },
        {
          texte: "L'attestation de décision favorable compte, en attendant la carte.",
          vrai: true,
          explication: "Elle entre dans la liste (point 23 du nouvel arrêté), pour une première demande ou un renouvellement.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire si votre caisse refuse encore ?",
    },
    {
      type: "p",
      texte: "La fiche [service-public F13842](https://www.service-public.gouv.fr/particuliers/vosdroits/F13842) donne la nouvelle liste depuis le 22 décembre. Montrez-la, et gardez la référence du texte avec vous :",
    },
    {
      type: "etapes",
      titre: "Si la CPAM refuse votre papier",
      etapes: [
        { titre: "Téléchargez l'attestation", texte: "Dans votre espace ANEF, en cours de validité." },
        { titre: "Citez le texte", texte: "Arrêté du 16 décembre 2026, JO du 20 décembre, point 20 ou 23." },
        { titre: "Demandez une réponse écrite", texte: "Par la messagerie de votre compte ameli ou au guichet." },
        { titre: "Faites-vous aider", texte: "Un espace France Services ou une association.", quand: "si le refus continue" },
      ],
    },
    {
      type: "appli",
      titre: "Votre demande est en cours ? Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "p",
      texte: "Si le refus continue, vous pouvez aussi saisir le **Défenseur des droits** : c'est une autorité indépendante qui aide gratuitement face à un service public ([defenseurdesdroits.fr](https://www.defenseurdesdroits.fr)). Notre article sur [le Défenseur des droits](/articles/defenseur-des-droits) explique comment faire.",
    },
    {
      type: "h2",
      texte: "Et pour la CAF et l'outre-mer ?",
    },
    {
      type: "p",
      texte: "Pour la CAF (la caisse des allocations familiales et des aides au logement), une autre liste s'applique. Un [décret du 26 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055364790) y ajoute l'attestation à partir du ==30 décembre==, surtout pour les renouvellements. Voyez [les papiers acceptés par la CAF](/articles/caf-titre-de-sejour-documents-acceptes).",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "Tout sur l'attestation elle-même : [durée, travail, retard](/articles/attestation-prolongation-instruction).",
        "Un dossier sans nouvelles : [le délai de 90 jours et la relance](/articles/anef-dossier-bloque-en-attente-2026-debloquer-relancer).",
        "Le papier en main : [le récépissé et vos droits](/articles/recepisse-titre-de-sejour-droits-duree-voyage).",
      ],
    },
    {
      type: "p",
      texte: "Mayotte et les collectivités d'outre-mer ont leurs propres caisses et parfois leurs propres règles : demandez à votre caisse locale. Pour un cas précis, une association comme La Cimade peut vous conseiller.",
    },
  ],
  faq: [
    {
      question: "L'attestation de prolongation d'instruction donne-t-elle droit à la Sécurité sociale ?",
      reponse: "Oui, à partir du 21 décembre 2026. L'arrêté du 16 décembre 2026, publié au Journal officiel du 20 décembre, l'ajoute à la liste des documents qui prouvent le séjour régulier. Elle doit être en cours de validité et concerner une première demande ou un renouvellement d'un titre de la liste.",
    },
    {
      question: "La CAF accepte-t-elle l'attestation de prolongation d'instruction ?",
      reponse: "Oui, à partir du 30 décembre 2026, pour un renouvellement. C'est un autre texte qui le dit : le décret n° 2026-1287 du 26 décembre 2026. Pour une première demande, la CAF ne l'accepte que dans quelques cas, comme les réfugiés ou un changement de motif.",
    },
    {
      question: "Un récépissé de première demande suffit-il pour la Sécurité sociale ?",
      reponse: "Oui, à partir du 21 décembre 2026. Jusque-là, seul le récépissé de renouvellement figurait sur la liste. L'arrêté du 16 décembre 2026 ajoute le récépissé de première demande, pour les titres de la liste, ainsi que le récépissé délivré aux apatrides.",
    },
  ],
  sources: [
    {
      titre: "Journal officiel du 20/12/2026 : arrêté du 16 décembre 2026 modifiant l'arrêté du 10 mai 2017 fixant la liste des titres de séjour prévu au I de l'article R. 111-3 du code de la sécurité sociale (SFHS2633134A)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055297966",
      type: "officiel",
      luLe: "2026-12-20",
    },
    {
      titre: "Légifrance : arrêté du 10 mai 2017 fixant la liste des titres de séjour prévu au I de l'article R. 111-3 du code de la sécurité sociale, version en vigueur",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034677457",
      type: "officiel",
      luLe: "2026-12-20",
    },
    {
      titre: "Conseil d'État, décision n° 502860 du 5 mai 2026 (points 37, 38 et 49, article 3)",
      url: "https://www.conseil-etat.fr/site/Media/actualites/documents/2026/mai-2026/502860.pdf",
      type: "juridique",
      luLe: "2026-12-20",
    },
    {
      titre: "Service-public : Sécurité sociale, comment un étranger peut-il prouver qu'il est en situation régulière en France ? Fiche F13842 (vérifiée le 22/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13842",
      type: "officiel",
      luLe: "2026-12-29",
    },
    {
      titre: "Journal officiel du 29/12/2026 : décret n° 2026-1287 du 26 décembre 2026 relatif aux titres de séjour requis pour le bénéfice des prestations familiales et de l'allocation aux adultes handicapés",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055364790",
      type: "officiel",
      luLe: "2026-12-29",
    },
    {
      titre: "Légifrance : code civil, article 1er (entrée en vigueur des actes administratifs le lendemain de leur publication)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280",
      type: "juridique",
      luLe: "2026-12-20",
    },
  ],
};

export default article;
