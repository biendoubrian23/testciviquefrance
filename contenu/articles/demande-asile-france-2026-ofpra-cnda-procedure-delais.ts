import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026, puis réécrit en entier par le robot éditorial le
 * 05/12/2026 (même adresse), au format court et visuel : la page était dans la
 * liste « à revérifier » (`docs/seo/MOTS-CLES.md`) depuis le 21/11/2026, parce
 * que les décrets de juin 2026 (Pacte européen sur la migration et l'asile)
 * ont changé les délais de recours devant la CNDA.
 * Sources lues le 05/12/2026 : décret n° 2026-451 du 3 juin 2026 (Légifrance,
 * notice et article 2) ; pages de l'OFPRA « Étape 1 : la SPADA » (mise à jour
 * le 10/11/2026), « Étape 2 : le guichet unique » et « Étape 3 : l'Ofpra »
 * (mises à jour le 11/06/2026) ; pages de la CNDA sur la procédure normale, la
 * procédure accélérée, la procédure à la frontière et l'aide
 * juridictionnelle ; service-public F2741 (vérifiée le 16/09/2026) ;
 * décryptage du Conseil d'État du 12/06/2026. La fiche F2232 est « en cours de
 * mise à jour » (vérifiée le 07/05/2025) : elle n'a fondé aucune règle.
 * Retiré, faute de source officielle à jour : les délais de décision de
 * l'OFPRA, les montants de l'ADA, les chiffres de demandes et de taux
 * d'accord, la procédure Dublin en détail.
 */
const article: Article = {
  slug: "demande-asile-france-2026-ofpra-cnda-procedure-delais",
  titre: "Demande d'asile en France : les étapes, et le recours CNDA en un mois ou en 10 jours",
  titreSeo: "Demande d'asile en France : étapes et recours",
  resume: "Demander l'asile en France : SPADA, guichet unique, dossier OFPRA en 21 jours, et le délai de recours CNDA (un mois ou 10 jours) depuis juin 2026.",
  chapo: "Pour demander l'asile en France, vous passez d'abord par une association d'accueil, puis par le guichet unique de la préfecture, le service de l'État dans votre département. Vous envoyez ensuite votre dossier à l'office qui juge les demandes, l'OFPRA, ==dans les 21 jours==. En cas de refus, vous avez ==un mois== pour saisir la Cour nationale du droit d'asile (CNDA), ou ==10 jours== dans certains cas depuis le 12 juin 2026.",
  publieLe: "2026-03-30",
  modifieLe: "2026-12-05",
  minutes: 5,
  theme: "Demande d'asile en France : étapes (SPADA, GUDA, OFPRA) et délais de recours devant la CNDA depuis le Pacte européen",
  motsCles: [
    "demande d'asile france",
    "procédure asile france",
    "recours cnda délai",
    "ofpra demande d'asile",
    "guichet unique demande d'asile",
    "spada",
  ],
  rubrique: "cadre-legal",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/demande-asile-ofpra.webp",
    alt: "Panneau bleu dans une gare indiquant la sortie vers l'OFPRA, l'Office français de protection des réfugiés et apatrides",
    largeur: 1200,
    hauteur: 874,
    credit: "Chabe01, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Panneaux_Secr%C3%A9tariat_%C3%89tat_Anciens_Combattnts_%26_OFPRA_Gare_Val_Fontenay_RER_IdF_Ligne_A_-_Fontenay-sous-Bois_(FR94)_-_2026-02-04_-_1.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Comment demander l'asile en France ?",
      id: "qui-peut-demander-asile",
    },
    {
      type: "p",
      texte: "Demander l'asile, c'est demander la protection de la France parce que vous êtes en danger dans votre pays. La demande est jugée par l'OFPRA, l'Office français de protection des réfugiés et apatrides. Mais vous ne l'écrivez pas directement : vous passez d'abord par deux rendez-vous, décrits par [l'OFPRA lui-même](https://www.ofpra.gouv.fr/dossier/demander-lasile/etape-1-la-spada).",
    },
    {
      type: "etapes",
      titre: "Les étapes, dans l'ordre",
      etapes: [
        { titre: "La SPADA", texte: "Une association d'accueil remplit avec vous le formulaire d'enregistrement et vous donne un rendez-vous.", quand: "en Île-de-France, rendez-vous par téléphone" },
        { titre: "Le guichet unique (GUDA)", texte: "À la préfecture : empreintes, entretien, attestation de demande d'asile et formulaire OFPRA.", quand: "sous 3 jours (10 en cas de forte affluence)" },
        { titre: "Le dossier OFPRA", texte: "Formulaire signé, une photo, votre récit en français, copies des documents, par la poste.", quand: "dans les 21 jours" },
        { titre: "L'entretien", texte: "L'OFPRA vous envoie une lettre, le plus souvent avec la convocation à l'entretien." },
      ],
    },
    {
      type: "p",
      texte: "Le guichet unique, ou GUDA, est un bureau de la préfecture. Un agent de l'État et un agent de l'OFII (l'Office français de l'immigration et de l'intégration) y enregistrent votre demande. L'attestation qu'on vous y remet prouve que votre demande est en cours. D'après [l'OFPRA](https://www.ofpra.gouv.fr/dossier/demander-lasile/etape-2-le-guichet-unique-ou-le-pole-territorial-france-asile), elle vaut 10 mois en procédure normale, 6 mois en procédure accélérée, et se renouvelle.",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "Si un autre pays européen est responsable de votre demande (la procédure « Dublin »), l'attestation n'est pas remise.",
        "Dossier complet non reçu par l'OFPRA en 21 jours : la demande est considérée comme retirée.",
      ],
    },
    {
      type: "h2",
      texte: "Quel délai pour faire un recours devant la CNDA ?",
    },
    {
      type: "p",
      texte: "Si l'OFPRA refuse, vous pouvez contester devant la CNDA. Le [décret n° 2026-451 du 3 juin 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054209664) a raccourci ce délai dans certains cas. Il vaut pour les demandes déposées depuis le 12 juin 2026. Voici les deux cas :",
    },
    {
      type: "comparaison",
      titre: "Le délai de recours devant la CNDA",
      colonnes: [
        { titre: "Un mois", ton: "bleu", items: ["Refus en **procédure normale**.", "Le délai court depuis la notification de la décision."] },
        { titre: "10 jours", ton: "rouge", items: ["Refus en **procédure accélérée**.", "Décision d'**irrecevabilité**.", "**Procédure à la frontière**."] },
      ],
      legende: "Source : décret n° 2026-451 (CESEDA, art. R. 532-10) et cnda.fr, lus le 05/12/2026.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Le recours devant la CNDA se fait toujours en un mois.",
          vrai: false,
          explication: "Depuis le 12 juin 2026, c'est 10 jours en procédure accélérée, après une irrecevabilité ou à la frontière (décret n° 2026-451).",
        },
        {
          texte: "Vous pouvez travailler dès le dépôt de votre demande d'asile.",
          vrai: false,
          explication: "F2741 : pas d'autorisation de travail pendant les 6 premiers mois, comptés depuis l'enregistrement au guichet unique.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire si l'OFPRA refuse ?",
    },
    {
      type: "p",
      texte: "Lisez d'abord la décision : elle dit quelle procédure s'applique, donc quel délai. L'aide juridictionnelle, c'est l'État qui paie votre avocat si vos revenus sont faibles. Selon [la CNDA](https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/demander-une-aide-juridictionnelle), elle se demande dans les 15 jours en procédure normale, ce qui suspend le délai d'un mois.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Notez la date de notification de la décision : le délai part de là.",
        "Procédure accélérée, irrecevabilité ou frontière : votre recours [vaut aussi demande d'aide juridictionnelle](https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/procedure-acceleree-et-decision-d-irrecevabilite).",
        "Faites-vous aider tout de suite : un avocat, la SPADA ou une association comme La Cimade.",
      ],
    },
    {
      type: "appli",
      titre: "Après la protection viendront d'autres cartes : préparez la suite",
      points: [
        "Vérifiez en une minute si l'examen civique vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles, en français facile.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Où trouver plus d'informations ?",
    },
    {
      type: "p",
      texte: "Pour l'ensemble du Pacte européen, lisez [notre page sur le Pacte sur la migration et l'asile](/articles/pacte-europeen-migration-asile). Outre-mer, l'OFPRA échange autrement avec les demandeurs. En Guyane, le dossier se remet en main propre à partir du 1er janvier 2027 : voir [l'asile outre-mer](/articles/ofpra-outre-mer-convocation-notification). Votre entretien est en janvier 2027 ? L'OFPRA [change d'adresse le 11 janvier](/articles/ofpra-nouvelle-adresse). L'Ofpra vous accorde l'autre forme d'asile ? Voyez [les droits de la protection subsidiaire](/articles/protection-subsidiaire). Pour les cas d'exemption, consultez [les dispenses de l'examen civique](/articles/dispense-examen-civique-2026-qui-est-exempte-age-refugie-accords).",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "SPADA, puis guichet unique, puis dossier à l'OFPRA en 21 jours. En cas de refus : un mois pour saisir la CNDA, ou 10 jours en procédure accélérée, après une irrecevabilité ou à la frontière. Chaque situation est différente : pour votre cas, parlez-en à un avocat ou à une association.",
      ton: "ambre",
    },
  ],
  faq: [
    {
      question: "Quel est le délai pour faire un recours à la CNDA ?",
      reponse: "Un mois à partir de la notification du refus de l'OFPRA, en procédure normale. Pour les demandes déposées depuis le 12 juin 2026, c'est 10 jours en procédure accélérée, après une décision d'irrecevabilité ou dans la procédure à la frontière (décret n° 2026-451).",
    },
    {
      question: "Combien de temps pour envoyer le dossier à l'OFPRA ?",
      reponse: "Vous avez 21 jours après la remise de votre attestation de demande d'asile. Si le dossier complet n'arrive pas à temps, la demande est considérée comme retirée. Si le dossier est incomplet, l'OFPRA vous laisse 8 jours de plus pour le compléter.",
    },
    {
      question: "Un demandeur d'asile peut-il travailler en France ?",
      reponse: "Pas pendant les 6 premiers mois. Pour une demande déposée depuis le 12 juin 2026, ce délai part de l'enregistrement au guichet unique. Ensuite, si l'OFPRA n'a pas encore décidé, un employeur peut demander une autorisation de travail pour vous (service-public, F2741).",
    },
  ],
  sources: [
    {
      titre: "Décret n° 2026-451 du 3 juin 2026 abrogeant l'article L. 342-19 du CESEDA et modifiant les délais de recours devant la Cour nationale du droit d'asile, JORF n° 0132 du 7 juin 2026",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054209664",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "OFPRA : demander l'asile, étape 1, la SPADA",
      url: "https://www.ofpra.gouv.fr/dossier/demander-lasile/etape-1-la-spada",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "OFPRA : demander l'asile, étape 2, le guichet unique ou le pôle territorial France Asile",
      url: "https://www.ofpra.gouv.fr/dossier/demander-lasile/etape-2-le-guichet-unique-ou-le-pole-territorial-france-asile",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "OFPRA : demander l'asile, étape 3, l'Ofpra",
      url: "https://www.ofpra.gouv.fr/dossier/demander-lasile/etape-3-lofpra",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "CNDA : recours en procédure normale",
      url: "https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/procedure-normale",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "CNDA : procédure accélérée et décision d'irrecevabilité",
      url: "https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/procedure-acceleree-et-decision-d-irrecevabilite",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "CNDA : procédure d'asile à la frontière",
      url: "https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/procedure-d-asile-a-la-frontiere",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "CNDA : demander une aide juridictionnelle",
      url: "https://www.cnda.fr/vos-demarches/je-suis-un-demandeur/demander-une-aide-juridictionnelle",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "Service-public : accès au travail du demandeur d'asile, fiche F2741 (vérifiée le 16 septembre 2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2741",
      type: "officiel",
      luLe: "2026-12-05",
    },
    {
      titre: "Conseil d'État : décryptage, le Pacte européen sur la migration et l'asile et la justice administrative (12 juin 2026)",
      url: "https://www.conseil-etat.fr/publications-colloques/decryptages/decryptage-le-pacte-europeen-sur-la-migration-et-l-asile-et-la-justice-administrative",
      type: "officiel",
      luLe: "2026-12-05",
    },
  ],
  aLireAussi: [
    { slug: "pacte-europeen-migration-asile", ancre: "Le Pacte européen sur la migration et l'asile" },
    { slug: "ofpra-outre-mer-convocation-notification", ancre: "L'asile outre-mer : convocation et notification" },
    { slug: "recepisse-titre-de-sejour-droits-duree-voyage", ancre: "L'attestation de demande d'asile et le récépissé" },
  ],
};

export default article;
