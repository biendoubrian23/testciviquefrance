import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 01/01/2027 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Arrêté du 11/12/2026 (JORF n° 0305 du 31/12/2026, texte
 * JORFTEXT000055401129) : son annexe ne cite que l'OFII. Décret n° 2026-1120
 * du 04/12/2026 (JORF n° 0284 du 05/12/2026), dont la notice vise les
 * « personnes étrangères primo-arrivantes, bénéficiaires du contrat
 * d'intégration républicaine ». Les deux textes ont été lus en entier dans
 * l'archive open data de la DILA. L'arrêté ne fixe pas de date : il suit
 * l'article 1er du Code civil (lendemain de la publication), soit le
 * 01/01/2027. C'est une lecture du texte, dite comme telle dans l'article.
 * Aussi lus le 01/01/2027 : code du travail R. 5411-2 (version du 06/12/2026),
 * R. 5221-48 (version du 26/04/2026), L. 5411-1, L. 5411-4, L. 5221-8 ; F17048,
 * F24465, F1636 ; trois pages de France Travail.
 * Prudence : aucun texte ne dit quand ni comment l'OFII recueille la demande.
 * L'article le dit. Volume non mesuré (moins de 72 h).
 */
const article: Article = {
  slug: "inscription-france-travail-etranger-ofii",
  titre: "Vous arrivez en France : l'OFII peut-il vous inscrire à France Travail ?",
  titreSeo: "France Travail : s'inscrire par l'OFII en 2027",
  resume: "Depuis le 1er janvier 2027, l'OFII peut transmettre votre demande d'inscription à France Travail. Qui est concerné, avec quel titre, et que faire.",
  chapo: "Oui, si vous le demandez. Depuis le ==1er janvier 2027==, l'OFII, l'office qui accueille les nouveaux arrivants, peut envoyer votre demande à France Travail, le service public de l'emploi. C'est France Travail qui vous inscrit. Votre titre de séjour, la carte qui autorise à vivre en France, doit toujours permettre de travailler.",
  publieLe: "2027-01-01",
  modifieLe: "2027-01-01",
  minutes: 5,
  theme: "L'inscription à France Travail par l'intermédiaire de l'OFII pour les nouveaux arrivants (décret n° 2026-1120 et arrêté du 11 décembre 2026)",
  motsCles: [
    "inscription france travail étranger",
    "france travail ofii",
    "quel titre de séjour pour s'inscrire à france travail",
    "inscription france travail récépissé",
    "s'inscrire à france travail sans titre de séjour",
    "décret 2026-1120",
    "article r5411-2 code du travail",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/france-services.webp",
    alt: "Un camion bleu France Services garé dans une rue, avec l'inscription « Pour toutes vos démarches »",
    largeur: 1200,
    hauteur: 670,
    credit: "Jérémy-Günther-Heinz Jähnick, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Somain_-_Camion_France_Services,_stationn%C3%A9_rue_Achille-Andris,_devant_le_stade_Georges-Facon_(01).JPG",
  },
  blocs: [
    {
      type: "h2",
      texte: "Qu'est-ce qui change avec l'OFII ?",
    },
    {
      type: "p",
      texte: "Avant, une personne qui cherchait un emploi s'inscrivait elle-même, sur internet ou en agence. Un [décret du 4 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055194463) ajoute une voie : un organisme peut recueillir la demande et la transmettre. Un [arrêté du 11 décembre](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055401129) donne la liste. Elle contient un seul nom : ==l'OFII==.",
    },
    {
      type: "frise",
      titre: "Trois dates",
      dates: [
        { date: "6 décembre 2026", texte: "La nouvelle voie entre dans le code du travail (article R. 5411-2)." },
        { date: "31 décembre 2026", texte: "L'arrêté qui désigne l'OFII paraît au Journal officiel." },
        { date: "1er janvier 2027", texte: "L'OFII peut transmettre les demandes.", fort: true },
      ],
    },
    {
      type: "p",
      texte: "L'arrêté ne donne pas de date. La règle générale joue donc : le lendemain de la publication ([Code civil, article 1er](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280)).",
    },
    {
      type: "h2",
      texte: "Qui peut passer par l'OFII ?",
    },
    {
      type: "p",
      texte: "Le décret vise les nouveaux arrivants qui ont signé le [contrat d'intégration républicaine](/articles/contrat-integration-republicaine-cir-2026-formation-civique) (CIR). C'est le contrat signé à l'OFII quand on s'installe en France. Il prévoit déjà un conseil pour trouver un métier. Mais toutes les cartes n'y mènent pas :",
    },
    {
      type: "comparaison",
      titre: "Le CIR selon votre titre",
      colonnes: [
        {
          titre: "Vous signez un CIR",
          ton: "vert",
          items: [
            "Vie privée et familiale, le plus souvent.",
            "Visa long séjour valant titre de séjour « salarié ».",
            "Réfugié, protection subsidiaire, apatride.",
          ],
        },
        {
          titre: "Pas de CIR",
          ton: "gris",
          items: [
            "Étudiant, visiteur, talent, travailleur temporaire.",
            "Certificat de résidence pour Algérien.",
            "L'inscription directe reste possible si votre titre le permet.",
          ],
        },
      ],
      legende: "Source : service-public, F17048 (vérifiée le 26/06/2026), lue le 01/01/2027.",
    },
    {
      type: "h2",
      texte: "Quel titre de séjour faut-il pour s'inscrire ?",
    },
    {
      type: "p",
      texte: "Les conditions ne changent pas. Après 18 ans, il faut un document valable qui autorise un travail salarié ([code du travail, R. 5221-48](https://code.travail.gouv.fr/code-du-travail/r5221-48)). France Travail le contrôle à l'inscription. Voici les cas les plus courants, dont la carte de résident, la carte de 10 ans :",
    },
    {
      type: "tableau",
      entetes: ["Votre document", "Inscription possible ?"],
      lignes: [
        ["Carte de résident, carte « salarié » ou « vie privée et familiale »", "Oui"],
        ["Visa long séjour valant titre de séjour « salarié » ou « vie privée et familiale »", "Oui"],
        ["Récépissé (la preuve d'une demande en cours) qui autorise à travailler", "Oui"],
        ["Carte « travailleur saisonnier »", "Non"],
        ["Visa de long séjour simple", "Non"],
        ["Aucun titre de séjour", "Non"],
      ],
      legende: "Sources : code du travail, R. 5221-48 ; service-public, F24465 ; France Travail. Lus le 01/01/2027. La liste n'est pas complète.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Signer le CIR vous inscrit automatiquement à France Travail.",
          vrai: false,
          explication: "Non. L'OFII transmet « sur leur demande d'inscription » (R. 5411-2) : c'est à vous de le demander.",
        },
        {
          texte: "Il faut maintenant passer par l'OFII pour s'inscrire.",
          vrai: false,
          explication: "Non. Le même article garde l'inscription par soi-même, en ligne ou en agence.",
        },
        {
          texte: "Être inscrit donne droit à l'allocation chômage.",
          vrai: false,
          explication: "Non. Il faut notamment avoir déjà travaillé comme salarié (service-public, F1636).",
        },
      ],
    },
    {
      type: "h2",
      texte: "Comment faire, étape par étape ?",
    },
    {
      type: "p",
      texte: "Aucun de ces textes ne dit à quel moment l'OFII recueille la demande, ni avec quel formulaire. Posez la question. Sans réponse claire, inscrivez-vous directement :",
    },
    {
      type: "etapes",
      titre: "Deux chemins, une inscription",
      etapes: [
        { titre: "Regardez votre titre", texte: "Autorise-t-il un travail salarié ? Est-il encore valable ?" },
        { titre: "Parlez-en à l'OFII", texte: "Dites que vous voulez être inscrit à France Travail. Demandez une preuve écrite.", quand: "à l'entretien du CIR, par exemple" },
        { titre: "Ou faites-le en ligne", texte: "Sur francetravail.fr, cliquez sur « S'inscrire, se réinscrire ». En agence, quelqu'un peut vous aider.", quand: "à tout moment" },
        { titre: "Signalez votre nouveau titre", texte: "Sinon, l'inscription s'arrête le lendemain de la fin de validité.", quand: "à chaque renouvellement" },
      ],
    },
    {
      type: "appli",
      titre: "Après le CIR, l'examen civique : commencez à vous entraîner",
      points: [
        "Vérifiez en une minute si l'examen vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Pourquoi s'inscrire, même sans allocation ?",
    },
    {
      type: "p",
      texte: "L'inscription n'est pas obligatoire. Elle ouvre un accompagnement et l'accès à des formations ([F1636](https://www.service-public.gouv.fr/particuliers/vosdroits/F1636)). Elle a aussi un effet peu connu sur l'embauche :",
    },
    {
      type: "encadre",
      titre: "Un contrôle en moins pour l'employeur",
      texte: "Avant d'embaucher un étranger, l'employeur doit faire vérifier son titre par l'administration. ==Il en est dispensé si la personne est inscrite== sur la liste des demandeurs d'emploi ([code du travail, L. 5221-8](https://code.travail.gouv.fr/code-du-travail/l5221-8)).",
      ton: "vert",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Vous avez perdu un emploi ?** Lisez [chômage et titre de séjour](/articles/chomage-perte-emploi-etranger-france-2026-are-france-travail-droits).",
        "**Votre carte est en renouvellement ?** Voyez [vos droits avec un récépissé](/articles/recepisse-titre-de-sejour-droits-duree-voyage).",
        "**Vous n'avez pas de titre ?** Voyez [les risques et les droits](/articles/travailler-sans-papiers-france-2026-risques-regularisation).",
      ],
    },
  ],
  faq: [
    {
      question: "Quel titre de séjour pour s'inscrire à France Travail ?",
      reponse: "Un document de séjour valable qui autorise un travail salarié : carte de résident, carte « salarié » ou « vie privée et familiale », par exemple. La carte « travailleur saisonnier » et le simple visa de long séjour ne suffisent pas. Avant 19 ans, France Travail ne demande pas de titre.",
    },
    {
      question: "Peut-on s'inscrire à France Travail avec un récépissé ?",
      reponse: "Oui, si le récépissé est encore valable et s'il autorise à travailler. La règle vaut pour une première demande comme pour un renouvellement (code du travail, R. 5221-48). Regardez la mention écrite sur le document, et envoyez votre nouvelle carte à France Travail dès que vous la recevez.",
    },
    {
      question: "Peut-on s'inscrire à France Travail sans titre de séjour ?",
      reponse: "Non, pas après 18 ans pour une personne non européenne. France Travail vérifie le titre au moment de l'inscription. Mais chacun peut créer un espace candidat sur francetravail.fr et lire les offres d'emploi. Un citoyen européen s'inscrit avec une simple pièce d'identité.",
    },
  ],
  sources: [
    { titre: "Journal officiel du 31/12/2026 : arrêté du 11 décembre 2026 fixant la liste des organismes habilités à transmettre les inscriptions à France Travail", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055401129", type: "officiel", luLe: "2027-01-01" },
    { titre: "Journal officiel du 05/12/2026 : décret n° 2026-1120 du 4 décembre 2026 relatif à l'inscription des demandeurs d'emploi", url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055194463", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article R. 5411-2 (version du 06/12/2026)", url: "https://code.travail.gouv.fr/code-du-travail/r5411-2", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article R. 5221-48 (titres qui permettent l'inscription)", url: "https://code.travail.gouv.fr/code-du-travail/r5221-48", type: "officiel", luLe: "2027-01-01" },
    { titre: "Code du travail numérique : article L. 5221-8 (vérification du titre par l'employeur)", url: "https://code.travail.gouv.fr/code-du-travail/l5221-8", type: "officiel", luLe: "2027-01-01" },
    { titre: "Légifrance : Code civil, article 1er (entrée en vigueur des textes)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : contrat d'intégration républicaine (F17048, vérifiée le 26/06/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F17048", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : justificatifs pour s'inscrire à France Travail (F24465, vérifiée le 21/01/2025)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F24465", type: "officiel", luLe: "2027-01-01" },
    { titre: "Service-public : inscription à France Travail (F1636, vérifiée le 10/10/2025)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F1636", type: "officiel", luLe: "2027-01-01" },
    { titre: "France Travail : Je suis travailleur étranger, puis-je m'inscrire ?", url: "https://www.francetravail.fr/candidat/mes-droits-aux-aides-et-allocati/a-chaque-situation-son-allocatio/quelle-est-ma-situation-personne/je-suis-travailleur-etranger--pu.html", type: "officiel", luLe: "2027-01-01" },
    { titre: "France Travail : déclarer le renouvellement d'un titre de séjour", url: "https://www.francetravail.fr/candidat/vos-droits-et-demarches/vos-changements-de-situation/declarer-le-renouvellement-dun-t.html", type: "officiel", luLe: "2027-01-01" },
  ],
};

export default article;
