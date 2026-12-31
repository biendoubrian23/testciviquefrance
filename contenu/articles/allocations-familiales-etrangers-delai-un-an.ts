import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 18/11/2026 (`docs/seo/ROBOT.md`).
 * Famille actualité réglementaire (en retard : 2 sur les 10 derniers
 * articles). Pas de texte au Journal officiel sur nos sujets (JORF n° 0268 et
 * 0269) : le sujet vient du vote du Sénat du 17/11/2026 sur l'article 37 du
 * projet de loi de financement de la sécurité sociale pour 2027 (texte n° 138).
 * Ce n'est pas une règle en vigueur : le titre et le chapeau le disent.
 * Volume : Planificateur, « Obtenir le volume », France, toutes les langues,
 * 18/11/2026 : « apl étranger » 100 à 1 k ; « allocations familiales
 * étrangers » 10 à 100 ; « prestations familiales étrangers », « délai de
 * carence prestations familiales » sans donnée (vote de moins de 72 h, que
 * les douze derniers mois ne voient pas encore).
 * Sources lues le 18/11/2026 : texte n° 138 transmis au Sénat (article 37,
 * mot pour mot) ; projet de loi n° 3211 de l'Assemblée nationale (article 37
 * et son exposé des motifs, open data) ; rapport du Sénat n° 144, tome II
 * (commentaire de l'article 37 : droit en vigueur, liste de L. 511-1,
 * chiffrage, position de la commission) ; dossier législatif du Sénat (page
 * du 18/11/2026) ; Conseil constitutionnel, décision n° 2023-863 DC
 * (considérants 91 à 96) ; Public Sénat (17/11/2026, vote de l'article).
 * Non écrit : le résultat du vote solennel du Sénat sur l'ensemble du texte
 * (prévu le 18/11 après-midi) ; le texte exact de L. 512-2 sur Légifrance
 * (404) : le droit en vigueur est pris dans le rapport du Sénat ; le détail de
 * la coordination à Mayotte (II de l'article), que le rapport présente comme
 * une coordination.
 * Mis à jour le 23/12/2026 (page périmée) : le texte a été adopté
 * définitivement le 18/12/2026 (Assemblée nationale, lecture définitive,
 * texte n° 412) et le Conseil constitutionnel a été saisi le 21/12/2026 par
 * au moins 60 députés et 60 sénateurs (dossier législatif du Sénat, page du
 * 23/12). L'article 37 est « conforme » dans le texte n° 281 (nouvelle
 * lecture) : sa rédaction est celle du texte n° 33 adopté par le Sénat le
 * 18/11/2026, lu en entier le 23/12. La numérotation de l'article dans la
 * loi promulguée peut changer.
 * Mis à jour le 31/12/2026 : loi n° 2026-1331 du 30/12/2026 publiée au JORF
 * n° 0305 du 31/12 (l'article 37 du projet devient l'article 64), décision
 * n° 2026-918 DC du 30/12 (points 235 à 252), lues en entier dans l'archive de
 * la DILA. Le un an attend toujours son décret (III de l'article 64).
 */
const article: Article = {
  slug: "allocations-familiales-etrangers-delai-un-an",
  titre: "Allocations familiales et APL : un an de résidence pour certains étrangers. La loi est publiée, à partir de quand s'applique-t-elle ?",
  titreSeo: "Allocations familiales étrangers : délai d'un an",
  resume: "La loi du 30 décembre 2026 prévoit un an de résidence avant certaines aides de la CAF. Elle attend un décret, au plus tard le 1er juillet 2027.",
  chapo: "La loi est publiée depuis le 31 décembre 2026. Elle prévoit ==un an de résidence== en France avant la plupart des prestations familiales et l'APL, pour une partie des étrangers non européens. Le Conseil constitutionnel a validé cette durée. **Mais elle ne s'applique pas encore** : un décret doit fixer la date, ==au plus tard le 1er juillet 2027==.",
  publieLe: "2026-11-18",
  modifieLe: "2026-12-31",
  minutes: 7,
  theme: "Article 64 de la loi de financement de la sécurité sociale pour 2027 : la condition d'un an de résidence pour les prestations familiales des étrangers",
  motsCles: [
    "allocations familiales étrangers",
    "prestations familiales étrangers",
    "apl étranger",
    "délai de carence prestations familiales",
    "allocation familiale étranger 1 an",
    "plfss 2027 étrangers",
    "article 64 loi de financement de la sécurité sociale 2027",
    "caf étranger titre de séjour",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/senat-palais-luxembourg.webp",
    alt: "La façade en pierre du palais du Luxembourg, siège du Sénat à Paris, avec un drapeau français sur le toit",
    largeur: 1200,
    hauteur: 879,
    credit: "Moonik, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Facade_of_Palais_du_Luxembourg,_Paris_5th_001.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que dit la loi du 30 décembre 2026 ?",
    },
    {
      type: "p",
      texte: "Chaque année, une loi fixe le budget de la Sécurité sociale : c'est la loi de financement de la sécurité sociale. Celle pour 2027 est parue au Journal officiel, le journal des lois, le ==31 décembre 2026==. Son [article 64](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000055400420) crée une condition nouvelle. Dans le projet, c'était l'article 37.",
    },
    {
      type: "p",
      texte: "Pour toucher la plupart des prestations familiales, certains étrangers devront résider en France ==depuis au moins un an==. Les prestations familiales sont les aides versées par la CAF (la caisse d'allocations familiales) pour les enfants et le logement.",
    },
    {
      type: "frise",
      titre: "Le parcours du texte",
      dates: [
        { date: "18 décembre 2026", texte: "Adoption définitive par l'Assemblée nationale." },
        { date: "30 décembre 2026", texte: "Le Conseil constitutionnel valide la durée d'un an. Le Président signe la loi." },
        { date: "31 décembre 2026", texte: "Publication au Journal officiel.", fort: true },
        { date: "Date à venir", texte: "Un décret (un texte du gouvernement) fixe le premier jour du délai d'un an." },
        { date: "1er juillet 2027", texte: "Date limite : la règle s'applique au plus tard ce jour-là." },
      ],
    },
    {
      type: "encadre",
      titre: "Le délai d'un an ne s'applique pas encore",
      texte: "La loi vise les droits ouverts ==à partir d'une date fixée par décret==, et au plus tard le 1er juillet 2027. Au 31 décembre 2026, ce décret n'est pas paru. D'ici là, la CAF ne peut pas vous opposer un an de résidence pour ces aides.\nUne autre partie de l'article s'applique dès le 1er janvier 2027 : les [papiers demandés pour les enfants](/articles/caf-enfant-ne-a-l-etranger).",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Quelles aides sont concernées ?",
    },
    {
      type: "p",
      texte: "La loi range neuf aides parmi les prestations familiales (article L. 511-1 du code de la sécurité sociale, cité par le [rapport du Sénat](https://www.senat.fr/rap/l26-144-2/l26-144-2_mono.html)). L'[article 64](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000055400420) en garde trois hors de la nouvelle condition.",
    },
    {
      type: "tableau",
      entetes: ["Aide", "Avec la condition d'un an ?"],
      lignes: [
        ["Allocations familiales", "Oui"],
        ["Prestation d'accueil du jeune enfant (PAJE), pour la naissance et les premières années", "Oui"],
        ["Complément familial", "Oui"],
        ["Aide personnelle au logement (APL)", "Oui"],
        ["Allocation de soutien familial", "Oui"],
        ["Allocation de rentrée scolaire", "Oui"],
        ["Allocation d'éducation de l'enfant handicapé (AEEH)", "Non"],
        ["Allocation forfaitaire en cas de décès d'un enfant", "Non"],
        ["Allocation journalière de présence parentale (AJPP), pour un enfant gravement malade", "Non"],
      ],
    },
    {
      type: "p",
      texte: "L'APL est donc concernée. Elle est versée par la CAF et figure parmi les prestations familiales, même si c'est l'État qui la paie, rappelle le rapport du Sénat.",
    },
    {
      type: "h2",
      texte: "Qui est concerné, et qui ne l'est pas ?",
    },
    {
      type: "p",
      texte: "La condition vise les étrangers qui ne sont ni européens, ni d'un pays de l'Espace économique européen, ni suisses. Mais la loi prévoit de larges exceptions.",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "**Les réfugiés**, les bénéficiaires de la **protection subsidiaire** et les **apatrides** ne sont pas concernés. La protection subsidiaire protège une personne menacée dans son pays. Un apatride est une personne qu'aucun pays ne reconnaît comme son citoyen.",
        "**Les étrangers qui ont droit à l'égalité de traitement** avec les Français, par le droit de l'Union européenne ou par un accord international, non plus. La France a signé 39 conventions bilatérales de sécurité sociale, selon le rapport du Sénat.",
        "**Les titulaires d'une carte de résident** et **d'un titre qui permet de travailler** ne sont pas concernés, selon l'exposé des motifs du gouvernement ([projet de loi n° 3211](https://www.assemblee-nationale.fr/dyn/17/textes/l17b3211_projet-loi)).",
      ],
    },
    {
      type: "p",
      texte: "Selon le rapport du Sénat, la mesure vise surtout les étrangers ==nouvellement admis au séjour==. Ils n'ont pas de titre qui les autorise à travailler, ni de convention qui les protège. Le gouvernement chiffre l'économie à 1,8 million d'euros par an pour la branche famille, et 60 millions par an pour l'État, qui finance l'APL.",
    },
    {
      type: "liste",
      style: "alertes",
      items: [
        "La loi vise les droits ==ouverts à partir== de la date du décret. Pour les droits déjà ouverts avant, lisez le décret quand il paraîtra.",
        "L'article 64 change aussi, dès le 1er janvier 2027, [les papiers à fournir pour les enfants](/articles/caf-enfant-ne-a-l-etranger). Seuls les parents dont le titre ne permet pas de travailler doivent encore donner une preuve.",
        "À Mayotte, l'article modifie aussi l'ordonnance du 22 juillet 2026 sur la sécurité sociale de Mayotte. Pour une question précise, adressez-vous à la caisse de sécurité sociale de Mayotte.",
      ],
    },
    {
      type: "h2",
      texte: "Quelle est la règle aujourd'hui ?",
    },
    {
      type: "p",
      texte: "Aujourd'hui, un étranger en situation régulière n'a ==aucune durée de résidence minimale== à justifier pour les prestations familiales. Il doit avoir un titre de séjour (la carte qui autorise à vivre en France) et habiter en France de façon stable. Si ce titre ne permet pas de travailler, il doit aussi prouver la situation de ses enfants, par exemple leur entrée par le [regroupement familial](/articles/regroupement-familial-france-2026-guide-complet-conditions-documents-delais) (article L. 512-2 du code de la sécurité sociale).",
    },
    {
      type: "p",
      texte: "D'autres aides ont déjà une durée de résidence. Le RSA demande cinq ans avec un titre de séjour qui permet de travailler, sauf exceptions. L'allocation de solidarité aux personnes âgées (ASPA) en demande dix. Notre guide des [aides sociales des étrangers](/articles/aides-sociales-etrangers-france-2026-caf-rsa-apl-prime-activite) détaille ces règles en vigueur.",
    },
    {
      type: "h2",
      texte: "Pourquoi un an, et pas cinq ?",
    },
    {
      type: "p",
      texte: "En janvier 2024, la loi immigration prévoyait cinq ans de résidence pour plusieurs aides, dont les prestations familiales et l'APL. Le Conseil constitutionnel l'a censuré comme un « cavalier législatif » : un article sans lien avec le reste de la loi. Il n'a pas jugé le fond ([décision n° 2023-863 DC](https://www.conseil-constitutionnel.fr/decision/2024/2023863DC.htm), considérants 94 à 96).",
    },
    {
      type: "p",
      texte: "En avril 2024, sur une proposition de référendum, le Conseil a jugé le fond. Selon le rapport du Sénat, il admet des règles propres aux étrangers, mais il juge cinq ans de résidence disproportionnés. Le gouvernement dit avoir choisi un an pour respecter cette décision.",
    },
    {
      type: "citation",
      texte: "Pour la commission, le texte « est mesuré et proportionné ». Elle juge la durée d'un an raisonnable. Les aides liées au handicap, à la maladie grave et au décès d'un enfant restent hors de la condition.",
      source: "Commission des affaires sociales du Sénat, rapport n° 144, tome II, 4 novembre 2026",
    },
    {
      type: "citation",
      texte: "Les sénateurs des trois groupes de gauche ont demandé la suppression de l'article ; une sénatrice écologiste y a vu une « préférence nationale déguisée ».",
      source: "Public Sénat, compte rendu de la séance du 17 novembre 2026",
    },
    {
      type: "h2",
      texte: "Qu'a décidé le Conseil constitutionnel ?",
    },
    {
      type: "p",
      texte: "Des députés et des sénateurs avaient saisi le Conseil. Il a répondu le 30 décembre 2026 ([décision n° 2026-918 DC](https://www.conseil-constitutionnel.fr/decision/2026/2026918DC.htm), points 235 à 252). Pour lui, la loi peut demander aux étrangers une durée de résidence, si cette durée n'est pas excessive. Il juge que le critère d'un an « n'est pas manifestement inapproprié au but poursuivi » (point 246).",
    },
    {
      type: "p",
      texte: "Il a posé une condition, appelée réserve, sur un autre point : les enfants dont le parent n'a pas le droit de travailler (point 251). Pour comprendre ce parcours, lisez nos pages sur le [Parlement](/articles/parlement) et le [Conseil constitutionnel](/articles/conseil-constitutionnel).",
    },
    {
      type: "h2",
      texte: "Que faire maintenant ?",
    },
    {
      type: "liste",
      style: "numeros",
      items: [
        "Pour la durée de résidence, rien ne change encore. Mais la [liste des titres acceptés par la CAF](/articles/caf-titre-de-sejour-documents-acceptes) a changé le 30 décembre 2026.",
        "Gardez vos papiers à jour, et surtout votre titre de séjour : un titre expiré coupe déjà les droits aujourd'hui. Pensez au [délai de 90 jours](/articles/delai-reponse-prefecture-titre-de-sejour-90-jours) de la préfecture pour un renouvellement.",
        "Gardez une preuve de votre date d'arrivée, et surveillez la date du décret : la règle ne s'appliquera qu'aux droits ouverts à partir de cette date.",
      ],
    },
    {
      type: "p",
      texte: "La carte de résident, que le gouvernement place hors de la condition, demande l'examen civique pour une première demande. Notre article sur [l'examen civique de la carte de résident](/articles/examen-civique-carte-de-resident) vous dit quoi réviser. Le [simulateur d'éligibilité](/eligibilite-examen-civique) vous dit en une minute si l'examen vous concerne.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "La loi du 30 décembre 2026 prévoit ==un an de résidence== avant la plupart des prestations familiales et l'APL, pour une partie des étrangers non européens. Réfugiés, protégés subsidiaires et apatrides en sont exclus. Les titulaires d'une carte de résident ou d'un titre qui permet de travailler aussi, selon le gouvernement. La règle attend un décret, ==au plus tard le 1er juillet 2027==.",
      ton: "vert",
    },
  ],
  faq: [
    {
      question: "Les étrangers ont-ils droit aux allocations familiales ?",
      reponse: "Oui, aujourd'hui, un étranger en situation régulière qui vit en France de façon stable peut toucher les prestations familiales, sans durée minimale de résidence. Il doit avoir un titre de séjour valable. La loi du 30 décembre 2026 ajoute un an de résidence pour certains, à une date qu'un décret doit fixer, au plus tard le 1er juillet 2027.",
    },
    {
      question: "Quand le délai d'un an s'applique-t-il ?",
      reponse: "Pas encore au 31 décembre 2026. La loi est publiée, mais elle renvoie à une date fixée par décret, au plus tard le 1er juillet 2027. Le délai d'un an vaudra pour les droits ouverts à partir de cette date. D'ici là, aucune durée de résidence n'est demandée.",
    },
    {
      question: "L'APL est-elle concernée par le délai de carence ?",
      reponse: "Oui, selon l'article 64 de la loi. L'aide personnelle au logement fait partie des prestations familiales du code de la sécurité sociale. Seules trois aides restent hors de la condition : l'allocation d'éducation de l'enfant handicapé, l'allocation journalière de présence parentale et l'allocation versée en cas de décès d'un enfant.",
    },
    {
      question: "Les titulaires d'une carte de résident sont-ils concernés ?",
      reponse: "Non, selon l'exposé des motifs du gouvernement : la condition ne vise pas les titulaires d'une carte de résident, ni ceux dont le titre permet de travailler. Les réfugiés, les bénéficiaires de la protection subsidiaire et les apatrides sont exclus par la loi elle-même. Pour un cas personnel, interrogez votre CAF ou une association.",
    },
  ],
  sources: [
    {
      titre: "Journal officiel du 31/12/2026 : loi n° 2026-1331 du 30 décembre 2026 de financement de la sécurité sociale pour 2027, article 64",
      url: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000055400420",
      type: "officiel",
      luLe: "2026-12-31",
    },
    {
      titre: "Conseil constitutionnel : décision n° 2026-918 DC du 30 décembre 2026 (points 235 à 252)",
      url: "https://www.conseil-constitutionnel.fr/decision/2026/2026918DC.htm",
      type: "officiel",
      luLe: "2026-12-31",
    },
    {
      titre: "Sénat : dossier législatif du projet de loi de financement de la sécurité sociale pour 2027 (adoption définitive le 18/12/2026, saisine du Conseil constitutionnel le 21/12/2026)",
      url: "https://www.senat.fr/dossier-legislatif/plfss2027.html",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Sénat : texte n° 33 (2026-2027) adopté par le Sénat le 18 novembre 2026 (article 37)",
      url: "https://www.senat.fr/leg/tas26-033.html",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Sénat : texte n° 281 (2026-2027) transmis au Sénat le 16 décembre 2026, nouvelle lecture (article 37 « conforme »)",
      url: "https://www.senat.fr/leg/pjl26-281.html",
      type: "officiel",
      luLe: "2026-12-23",
    },
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution en vigueur (article 61)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-23",
    },
    {
      titre: "Sénat : projet de loi de financement de la sécurité sociale pour 2027, texte n° 138 transmis au Sénat (article 37)",
      url: "https://www.senat.fr/leg/pjl26-138.html",
      type: "officiel",
      luLe: "2026-11-18",
    },
    {
      titre: "Assemblée nationale : projet de loi n° 3211 de financement de la sécurité sociale pour 2027 (article 37 et exposé des motifs)",
      url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3211_projet-loi",
      type: "officiel",
      luLe: "2026-11-18",
    },
    {
      titre: "Sénat : rapport n° 144 (2026-2027), tome II, examen des articles, article 37 (4 novembre 2026)",
      url: "https://www.senat.fr/rap/l26-144-2/l26-144-2_mono.html",
      type: "officiel",
      luLe: "2026-11-18",
    },
    {
      titre: "Conseil constitutionnel : décision n° 2023-863 DC du 25 janvier 2024, loi pour contrôler l'immigration, améliorer l'intégration (considérants 91 à 96)",
      url: "https://www.conseil-constitutionnel.fr/decision/2024/2023863DC.htm",
      type: "juridique",
      luLe: "2026-11-18",
    },
    {
      titre: "Public Sénat : le Sénat adopte le délai de carence d'un an pour l'accès aux prestations familiales des étrangers (17 novembre 2026)",
      url: "https://www.publicsenat.fr/actualites/politique/budget-2027-de-la-secu-apres-des-debats-houleux-le-senat-adopte-le-delai-de-carence-dun-an-pour-lacces-aux-prestations-familiales-des-etrangers",
      type: "article",
      luLe: "2026-11-18",
    },
  ],
};

export default article;
