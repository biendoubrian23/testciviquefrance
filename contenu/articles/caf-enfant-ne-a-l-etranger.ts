import type { Article } from "@/contenu/articles";

/**
 * Écrit par le robot éditorial le 31/12/2026 (`docs/seo/ROBOT.md`), au format
 * court et visuel. Règle des 24 heures : loi n° 2026-1331 du 30/12/2026 de
 * financement de la sécurité sociale pour 2027, article 64 (JORF n° 0305 du
 * 31/12/2026), et décision n° 2026-918 DC du 30/12/2026, points 235 à 252 et
 * article 2 (réserve du point 251), lues en entier dans l'archive open data de
 * la DILA (`JORF_20261231-051558.tar.gz`) et sur conseil-constitutionnel.fr.
 * Le III de l'article 64 ne reporte que les 1° et 2° du I (un an de résidence)
 * et le II (Mayotte). Les 3° à 6° (papiers des enfants) n'ont pas de date :
 * ils suivent l'article 1er du Code civil (lendemain de la publication), soit
 * le 01/01/2027. C'est une lecture du texte, dite comme telle dans l'article.
 * Aussi lus le 31/12/2026 : L. 512-2 (version avant la loi), D. 512-2 (version
 * du 30/12/2026), CESEDA L. 414-11, F2787 (vérifiée le 16/10/2026), et la
 * lettre réseau de la Cnaf LR 2025-160 du 31/07/2025 (8 pages).
 * Prudence : la réserve du point 251 est citée mot pour mot ; aucune consigne
 * publique aux CAF ne l'explique encore. Volume non mesuré (moins de 72 h).
 */
const article: Article = {
  slug: "caf-enfant-ne-a-l-etranger",
  titre: "Enfant né à l'étranger : la CAF peut-elle vous demander la preuve du regroupement familial ?",
  titreSeo: "CAF : enfant né à l'étranger, quels papiers ?",
  resume: "Enfant né à l'étranger ou venu hors regroupement familial : quand la CAF peut demander une preuve, et ce que change la loi du 30 décembre 2026.",
  chapo: "En général, non. Votre titre de séjour, la carte qui autorise à vivre en France, vous permet de travailler ? Alors la CAF (la caisse d'allocations familiales) n'a pas à vérifier comment votre enfant est entré en France. La loi l'écrit à partir du ==1er janvier 2027==. Si votre carte ne permet pas de travailler, une preuve reste demandée, mais le Conseil constitutionnel vient d'élargir les cas acceptés.",
  publieLe: "2026-12-31",
  modifieLe: "2026-12-31",
  minutes: 5,
  theme: "Les papiers demandés par la CAF pour l'enfant d'un parent étranger, après l'article 64 de la loi de financement de la sécurité sociale pour 2027",
  motsCles: [
    "caf enfant né à l'étranger",
    "caf enfant hors regroupement familial",
    "allocations familiales enfant né à l'étranger",
    "allocations familiales regroupement familial",
    "article l512-2 code de la sécurité sociale",
    "caf certificat médical ofii enfant",
    "loi de financement de la sécurité sociale 2027 étrangers",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/famille-carte-talent.webp",
    alt: "Une aire de jeux en bois sous les arbres d'un parc parisien, en été",
    largeur: 1200,
    hauteur: 833,
    credit: "CHABERT Louis, via Wikimedia Commons",
    licence: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Parc_commune_de_Paris_Aire_de_jeux.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que peut vous demander la CAF pour votre enfant ?",
    },
    {
      type: "p",
      texte: "La CAF verse les aides pour les enfants. Longtemps, elle a demandé la preuve du regroupement familial, la procédure légale pour faire venir sa famille. La [loi du 30 décembre 2026](https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000055400420), article 64, garde cette demande dans un seul cas :",
    },
    {
      type: "comparaison",
      titre: "Tout dépend du titre du parent",
      colonnes: [
        {
          titre: "Votre titre permet de travailler",
          ton: "vert",
          items: [
            "**Aucune preuve** sur l'entrée de l'enfant.",
            "Exemples : carte « salarié », carte de résident, carte de réfugié.",
          ],
        },
        {
          titre: "Votre titre ne le permet pas",
          ton: "ambre",
          items: [
            "**Une preuve** pour chaque enfant.",
            "Surtout les cartes « visiteur », « stagiaire » et « retraité ».",
          ],
        },
      ],
      legende: "Sources : loi n° 2026-1331, article 64 ; CESEDA (le code des étrangers), article L. 414-11, lus le 31/12/2026.",
    },
    {
      type: "h2",
      texte: "Pourquoi la règle change-t-elle ?",
    },
    {
      type: "p",
      texte: "En 2024, la justice européenne a jugé l'ancienne règle contraire à l'égalité entre travailleurs. Les CAF ont suivi en 2025, mais pas pour les réfugiés ni les protégés subsidiaires. La loi ne les met plus à part.",
    },
    {
      type: "frise",
      titre: "Quatre dates",
      dates: [
        { date: "19 décembre 2024", texte: "Arrêt de la Cour de justice de l'Union européenne (C-664/23)." },
        { date: "31 juillet 2025", texte: "La caisse nationale (Cnaf) supprime la preuve pour les parents autorisés à travailler." },
        { date: "30 décembre 2026", texte: "Un décret (un texte du gouvernement) réduit la liste des papiers des enfants." },
        { date: "1er janvier 2027", texte: "La règle est dans la loi.", fort: true },
      ],
    },
    {
      type: "p",
      texte: "La loi ne donne pas de date pour cette partie. C'est donc la règle générale qui joue : le lendemain de la publication ([Code civil, article 1er](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280)).",
    },
    {
      type: "h2",
      texte: "Quelle preuve donner si votre carte ne permet pas de travailler ?",
    },
    {
      type: "p",
      texte: "Un seul de ces papiers suffit, pour chaque enfant :",
    },
    {
      type: "tableau",
      entetes: ["Situation de l'enfant", "Papier à donner"],
      lignes: [
        ["Né en France", "Extrait d'acte de naissance"],
        ["Venu par le regroupement familial", "Certificat médical de l'OFII (l'office de l'immigration)"],
        ["16 à 18 ans, avec son propre titre (article L. 421-35)", "Ce titre de séjour"],
        ["Majeur", "Son titre ou document de séjour"],
        ["**Enfant d'un étranger en séjour régulier**", "**Pas encore précisé par un texte**"],
      ],
      legende: "Sources : code de la sécurité sociale, article D. 512-2, version du 30/12/2026 ; décision n° 2026-918 DC, point 251. Lus le 31/12/2026.",
    },
    {
      type: "p",
      texte: "La dernière ligne est nouvelle. Le Conseil constitutionnel, qui vérifie les lois, a validé la règle à une condition. Les aides doivent aussi être possibles pour l'enfant « d'un étranger séjournant régulièrement sur le territoire à quelque titre que ce soit » ([point 251](https://www.conseil-constitutionnel.fr/decision/2026/2026918DC.htm)). Au 31 décembre, nous n'avons trouvé aucune consigne publique aux CAF sur ce point.",
    },
    {
      type: "vraiFaux",
      affirmations: [
        {
          texte: "Il faut avoir un emploi pour être dispensé de preuve.",
          vrai: false,
          explication: "Non : un titre qui autorise à travailler suffit, même au chômage (Cnaf, lettre 2025-160).",
        },
        {
          texte: "La dispense de preuve vaut aussi à Mayotte.",
          vrai: false,
          explication: "La lettre de la Cnaf exclut Mayotte, et F2787 y demande la preuve dans tous les cas. Interrogez votre caisse.",
        },
      ],
    },
    {
      type: "h2",
      texte: "Que faire si la CAF a refusé votre enfant ?",
    },
    {
      type: "etapes",
      titre: "Demander un nouvel examen",
      etapes: [
        { titre: "Regardez votre titre", texte: "Autorise-t-il à travailler ? C'est le point qui compte." },
        { titre: "Écrivez à la CAF", texte: "Joignez votre titre et l'acte de naissance de l'enfant." },
        { titre: "Citez les textes", texte: "Article L. 512-2 du code de la sécurité sociale, modifié par la loi n° 2026-1331, et lettre Cnaf 2025-160." },
        { titre: "Parlez des mois passés", texte: "La Cnaf prévoit un rattrapage, dans la limite de la prescription de 2 ans.", quand: "si votre titre permet de travailler" },
        { titre: "Demandez une réponse écrite", texte: "Elle sert si vous contestez.", quand: "en cas de refus" },
      ],
    },
    {
      type: "appli",
      titre: "Votre prochaine carte demandera peut-être l'examen civique",
      points: [
        "Vérifiez en une minute s'il vous concerne, sans créer de compte.",
        "Révisez gratuitement les cours des 5 thématiques officielles.",
        "Entraînez-vous chez vous : le premier niveau de chaque thème est gratuit, avec l'explication de chaque réponse.",
      ],
      lien: "eligibilite",
    },
    {
      type: "h2",
      texte: "Et le délai d'un an de résidence ?",
    },
    {
      type: "p",
      texte: "La même loi crée un an de résidence avant la plupart de ces aides, pour une partie des étrangers. Cette règle ==ne s'applique pas encore== : un décret fixera la date, au plus tard le 1er juillet 2027. Voyez [qui est concerné par le délai d'un an](/articles/allocations-familiales-etrangers-delai-un-an).",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Vos papiers à vous** : [la liste acceptée par la CAF](/articles/caf-titre-de-sejour-documents-acceptes) a changé le 30 décembre.",
        "**Votre famille est encore à l'étranger ?** Lisez [le guide du regroupement familial](/articles/regroupement-familial-france-2026-guide-complet-conditions-documents-delais).",
        "**Un cas difficile ?** Une association comme le Gisti ou La Cimade peut vous aider.",
      ],
    },
  ],
  faq: [
    {
      question: "Peut-on toucher la CAF pour un enfant né à l'étranger ?",
      reponse: "Oui, si l'enfant vit en France à votre charge et si votre séjour est régulier. Quand votre titre permet de travailler, la CAF ne demande pas de preuve sur son entrée en France. Sinon, il faut un papier de la liste de l'article D. 512-2.",
    },
    {
      question: "Un enfant venu hors regroupement familial a-t-il droit aux allocations familiales ?",
      reponse: "Oui, si le titre de son parent permet de travailler. Dans le cas contraire, le Conseil constitutionnel demande depuis le 30 décembre 2026 d'accepter aussi l'enfant d'un étranger en séjour régulier. La façon de le prouver n'est pas encore précisée par un texte.",
    },
    {
      question: "Les réfugiés doivent-ils encore prouver l'entrée de leurs enfants ?",
      reponse: "La loi ne le demande plus à partir du 1er janvier 2027, car leur carte permet de travailler. En 2025, la consigne de la Cnaf gardait cette preuve pour les réfugiés, les apatrides et les protégés subsidiaires. Si votre caisse l'applique encore, citez l'article 64 de la loi.",
    },
  ],
  sources: [
    { titre: "Journal officiel du 31/12/2026 : loi n° 2026-1331 du 30 décembre 2026 de financement de la sécurité sociale pour 2027, article 64", url: "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000055400420", type: "officiel", luLe: "2026-12-31" },
    { titre: "Conseil constitutionnel : décision n° 2026-918 DC du 30 décembre 2026 (points 235 à 252, article 2)", url: "https://www.conseil-constitutionnel.fr/decision/2026/2026918DC.htm", type: "officiel", luLe: "2026-12-31" },
    { titre: "Légifrance : code de la sécurité sociale, article D. 512-2 (version en vigueur depuis le 30/12/2026)", url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006073189/LEGISCTA000006126858/", type: "officiel", luLe: "2026-12-31" },
    { titre: "Légifrance : code de la sécurité sociale, article L. 512-2 (version d'avant la loi)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042920150", type: "officiel", luLe: "2026-12-31" },
    { titre: "Légifrance : CESEDA, article L. 414-11 (cartes qui ne permettent pas de travailler)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042776817", type: "officiel", luLe: "2026-12-31" },
    { titre: "Légifrance : Code civil, article 1er (entrée en vigueur des lois)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006419280", type: "officiel", luLe: "2026-12-31" },
    { titre: "Cnaf : lettre réseau LR 2025-160 du 31 juillet 2025 (fin de l'examen de l'entrée régulière pour les enfants de travailleurs étrangers), reproduite par Le Média social", url: "https://www.lemediasocial.fr/hulkStatic/EL/ELI/2025/09/f79f69f74-8ca6-43bc-9676-50674fe7352d/sharp_/ANX/lr-2025-160-prestations-enfants-etrangers.pdf", type: "juridique", luLe: "2026-12-31" },
    { titre: "Service-public : prestations familiales d'un étranger en France (F2787, vérifiée le 16/10/2026)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2787", type: "officiel", luLe: "2026-12-31" },
  ],
};

export default article;
