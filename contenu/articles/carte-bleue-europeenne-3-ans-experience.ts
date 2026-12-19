import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 19/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Règle des 24 heures : arrêté du 11 décembre 2026
 * (INTV2626805A), JORF n° 0296 du 19/12/2026, lu en entier dans l'archive open
 * data de la DILA (`JORF_20261219-014638.tar.gz`, JORFTEXT000055295817 et ses
 * articles). Il fixe la liste des 6 professions (codes ROME M1801, M1802,
 * M1803, M1804, M1807, M1810) pour lesquelles 3 ans d'expérience acquis sur
 * les 7 dernières années suffisent pour la carte « talent-carte bleue
 * européenne » (L. 421-11 et R. 421-21 C du CESEDA). Il ne fixe pas de date
 * d'entrée en vigueur : il s'applique le lendemain de sa publication, le
 * 20/12/2026 (code civil, article 1er). Il s'applique aussi à Saint-Barthélemy
 * et à Saint-Martin (article 2).
 * Les autres conditions (contrat, salaire, examen civique, coût, durée) sont
 * celles de F16922, vérifiée le 18/12/2026. Légifrance refusait la lecture
 * automatique des articles du CESEDA ce jour-là.
 */
const article: Article = {
  slug: "carte-bleue-europeenne-3-ans-experience",
  titre: "Carte bleue européenne : 3 ans d'expérience suffisent désormais pour 6 métiers de l'informatique",
  titreSeo: "Carte bleue européenne : 3 ans d'expérience",
  resume: "Un arrêté du 11 décembre 2026 ouvre la carte bleue européenne avec 3 ans d'expérience, sans diplôme du supérieur, pour 6 métiers de l'informatique.",
  chapo: "Depuis le ==20 décembre 2026==, 3 ans d'expérience peuvent remplacer le diplôme pour obtenir la carte bleue européenne, dans ==6 métiers de l'informatique et des télécoms==. Un arrêté (une décision des ministres) publié au Journal officiel (le journal des lois) du 19 décembre en donne la liste. Les autres conditions ne changent pas, dont le salaire minimum.",
  publieLe: "2026-12-19",
  modifieLe: "2026-12-19",
  minutes: 4,
  theme: "La liste des professions pour lesquelles 3 ans d'expérience suffisent pour la carte de séjour « talent-carte bleue européenne » (arrêté du 11 décembre 2026)",
  motsCles: [
    "carte bleue européenne",
    "carte bleue européenne sans diplôme",
    "talent carte bleue européenne conditions",
    "carte bleue européenne expérience professionnelle",
    "carte bleue européenne informatique",
    "arrêté 11 décembre 2026 carte bleue européenne",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/carte-bleue-europeenne-informatique.webp",
    alt: "Une longue rangée de baies informatiques et d'équipements de télécommunication dans une salle technique éclairée",
    largeur: 1024,
    hauteur: 683,
    credit: "Robert Scoble, via Flickr",
    licence: "CC BY 2.0",
    source: "https://www.flickr.com/photos/35034363287@N01/2340202215",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qui change pour la carte bleue européenne ?",
    },
    {
      type: "p",
      texte: "La carte « talent-carte bleue européenne » est une carte de séjour pluriannuelle, c'est-à-dire valable plusieurs années, pour un emploi très qualifié. Jusqu'ici, il fallait un diplôme d'au moins 3 ans d'études supérieures, ou 5 ans d'expérience de niveau comparable ([F16922](https://www.service-public.gouv.fr/particuliers/vosdroits/F16922)).",
    },
    {
      type: "p",
      texte: "Le code des étrangers (le CESEDA) prévoyait une exception : 3 ans d'expérience suffisent pour certaines professions fixées par arrêté. L'[arrêté du 11 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055295817) donne enfin cette liste.",
    },
    {
      type: "chiffres",
      chiffres: [
        { valeur: "3 ans", libelle: "d'expérience pertinente au lieu de 5" },
        { valeur: "7 ans", libelle: "la période où cette expérience doit se situer, avant la demande" },
        { valeur: "6 métiers", libelle: "de l'informatique et des télécoms" },
        { valeur: "20 déc. 2026", libelle: "entrée en vigueur, le lendemain de la publication" },
      ],
      source: "[arrêté du 11 décembre 2026, JORF du 19/12/2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055295817), lu le 19/12/2026 ; [code civil, article 1er](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280)",
    },
    {
      type: "h2",
      texte: "Quels sont les 6 métiers de la liste ?",
    },
    {
      type: "p",
      texte: "La liste utilise les codes ROME, le répertoire des métiers de France Travail. Votre futur poste doit correspondre à l'un d'eux :",
    },
    {
      type: "tableau",
      entetes: ["Code ROME", "Métier"],
      lignes: [
        ["M1801", "Administration de systèmes d'information"],
        ["M1802", "Expert ou experte systèmes et réseaux informatiques"],
        ["M1803", "Direction des systèmes d'information"],
        ["M1804", "Ingénieur ou ingénieure télécoms"],
        ["M1807", "Exploitation de systèmes de communication et de commandement"],
        ["M1810", "Production et exploitation de systèmes d'information"],
      ],
    },
    {
      type: "p",
      texte: "Source : annexe I de l'arrêté, lue le 19/12/2026. Les six intitulés ne citent pas le développement de logiciels. Demandez à l'employeur le code ROME exact du poste avant de déposer.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Avec 3 ans d'expérience, vous n'avez plus besoin d'un contrat à 59 373 € par an.",
          vrai: false,
          explication: "Seule la condition de diplôme change. Le salaire minimum reste de 59 373 € brut par an (F16922).",
        },
        {
          texte: "Une expérience d'il y a dix ans compte.",
          vrai: false,
          explication: "Les 3 ans doivent avoir été acquis au cours des 7 années avant la demande (arrêté, article 1er).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Quelles conditions restent les mêmes ?",
    },
    {
      type: "p",
      texte: "Voici les trois façons de remplir la condition de qualification, puis ce qui vaut dans tous les cas :",
    },
    {
      type: "comparaison",
      titre: "Diplôme ou expérience : trois chemins",
      colonnes: [
        { titre: "Avec un diplôme", ton: "bleu", items: ["Au moins 3 ans d'études supérieures.", "Tous les métiers qualifiés."] },
        { titre: "Avec 5 ans d'expérience", ton: "violet", items: ["De niveau comparable.", "Pertinente pour le poste."] },
        { titre: "Avec 3 ans d'expérience", ton: "vert", items: ["Sur les 7 dernières années.", "Seulement les 6 métiers de la liste."] },
      ],
      legende: "Sources : F16922 (vérifiée le 18/12/2026) et arrêté du 11/12/2026, lus le 19/12/2026.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Un contrat de travail d'**au moins 6 mois**.",
        "Un salaire d'au moins ==59 373 € brut par an==, soit 1,5 fois le salaire moyen de référence.",
        "Pour une première carte, l'attestation de réussite à l'**examen civique**, sauf après 65 ans, selon service-public.",
      ],
    },
    {
      type: "h2",
      texte: "Comment demander la carte ?",
    },
    {
      type: "p",
      texte: "La démarche dépend de l'endroit où vous êtes. L'ANEF est le site officiel des demandes de titre de séjour. Le timbre fiscal, qui sert à payer la taxe, s'achète en ligne.",
    },
    {
      type: "etapes",
      titre: "Votre demande, dans l'ordre",
      etapes: [
        { titre: "Vérifiez le code ROME", texte: "Avec l'employeur, sur le contrat ou la fiche de poste." },
        { titre: "Prouvez vos 3 ans", texte: "Contrats, certificats de travail, fiches de paie." },
        { titre: "Depuis l'étranger", texte: "Demandez le visa au consulat de France, puis finissez sur l'ANEF." },
        { titre: "Depuis la France", texte: "Déposez sur l'ANEF.", quand: "2 à 4 mois avant la fin de votre titre" },
        { titre: "Payez", texte: "350 € pour une première carte, 250 € si vous avez déjà un titre." },
      ],
    },
    {
      type: "appli",
      titre: "Une première carte bleue européenne passe aussi par l'examen civique",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et pour la suite ?",
    },
    {
      type: "p",
      texte: "La carte dure le temps du contrat, 4 ans au plus. La préfecture (le service de l'État qui délivre les titres) a [90 jours pour répondre](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours). Comparez avec les [autres cartes talent](/articles/passeport-talent-2026-conditions-metiers-demarches), voyez [ce que reçoit votre famille](/articles/famille-passeport-talent-france-2026-conjoint-enfants-droits-titre) et [quels titres demandent l'examen civique](/articles/passeport-talent-etudiant-visiteur-non-soumis-examen-civique-2026-cir).",
    },
    {
      type: "p",
      texte: "L'arrêté vaut aussi à Saint-Barthélemy et à Saint-Martin. Dans les autres collectivités d'outre-mer, la règle peut différer : demandez à la préfecture ou au haut-commissariat. Pour un cas précis, une association comme La Cimade peut vous aider.",
    },
  ],
  faq: [
    {
      question: "Peut-on avoir la carte bleue européenne sans diplôme ?",
      reponse: "Oui, avec de l'expérience. Il faut 5 ans d'expérience de niveau comparable au diplôme. Depuis le 20 décembre 2026, 3 ans acquis sur les 7 dernières années suffisent pour 6 métiers de l'informatique et des télécoms, listés par l'arrêté du 11 décembre 2026.",
    },
    {
      question: "Quel est le salaire minimum pour la carte bleue européenne ?",
      reponse: "Selon service-public (fiche F16922, vérifiée le 18 décembre 2026), le salaire doit être d'au moins 59 373 € brut par an. C'est 1,5 fois le salaire brut moyen de référence. Le contrat doit durer au moins 6 mois. L'arrêté du 11 décembre ne change pas ce seuil.",
    },
    {
      question: "Combien de temps dure la carte bleue européenne ?",
      reponse: "Avec un contrat d'au moins 2 ans, la carte dure le temps du contrat, 4 ans au plus. Avec un contrat plus court, elle dure le temps du contrat plus 3 mois, 2 ans au plus. Une première carte coûte 350 €, selon service-public.",
    },
  ],
  sources: [
    {
      titre: "Journal officiel du 19/12/2026 : arrêté du 11 décembre 2026 fixant la liste des professions pour lesquelles une expérience professionnelle d'une durée dérogatoire de trois années est prévue pour la carte « talent-carte bleue européenne » (INTV2626805A)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055295817",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : carte de séjour talent, section carte bleue européenne, fiche F16922 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16922",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Service-public : examen civique pour la carte de séjour pluriannuelle, fiche F39530 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530",
      type: "officiel",
      luLe: "2026-12-19",
    },
    {
      titre: "Légifrance : code civil, article 1er (entrée en vigueur des actes administratifs le lendemain de leur publication)",
      url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280",
      type: "juridique",
      luLe: "2026-12-19",
    },
  ],
};

export default article;
