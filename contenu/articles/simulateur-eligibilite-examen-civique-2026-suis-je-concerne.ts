import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-simulateur-eligibilite-2026.ts` et `lib/data/seo-articles.ts`, sans changer d'adresse
 * (`/articles/simulateur-eligibilite-examen-civique-2026-suis-je-concerne`). Texte d'origine conservé ; seuls les tirets
 * cadratins ont été remplacés. L'image de couverture vient d'Unsplash
 * (licence Unsplash : usage libre, commercial compris) ; ses dimensions sont
 * nominales.
 *
 * Corrigé le 27/12/2026 avec le simulateur : la page disait les cartes talent
 * et étudiant hors du champ de l'examen (dispense de CIR). F39530, F16922 et
 * F2231, lues ce jour, demandent l'attestation pour une première carte
 * pluriannuelle talent ou étudiant. Raccourci le même jour, sans rien changer aux règles : une seule idée
 * par paragraphe, et les sources que nous n'avons pas pu relire retirées.
 */
const article: Article = {
  slug: "simulateur-eligibilite-examen-civique-2026-suis-je-concerne",
  titre: "Simulateur examen civique 2026 : suis-je concerné ?",
  titreSeo: "Examen civique : suis-je concerné ? Simulateur",
  resume: "Suis-je concerné par l'examen civique ? Le simulateur gratuit suit les règles officielles dans l'ordre : nationalité, démarche, titre, dispenses.",
  chapo: "Depuis le **1er janvier 2026**, l'examen civique est obligatoire dans trois cas. Une première carte de séjour pluriannuelle (jusqu'à quatre ans). Une première carte de résident (dix ans). La naturalisation. **Êtes-vous concerné ?** Voici les quatre questions à se poser, dans le bon ordre.",
  publieLe: "2026-08-24",
  modifieLe: "2026-12-27",
  minutes: 6,
  theme: "simulateur examen civique",
  motsCles: [
    "simulateur examen civique",
    "suis-je concerné par examen civique",
    "éligibilité examen civique 2026",
    "dois-je passer examen civique",
    "test éligibilité examen civique",
    "examen civique obligatoire pour moi",
    "simulateur éligibilité titre de séjour",
    "qui doit passer examen civique 2026",
    "dispense examen civique simulateur",
    "vérifier examen civique obligatoire",
  ],
  rubrique: "conseils",
  auteur: "Brian B",
  couverture: {
    src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    alt: "Des mains notent des informations sur un document, à côté d'un ordinateur portable",
    largeur: 1200,
    hauteur: 800,
    credit: "Unsplash",
    licence: "licence Unsplash",
    source: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40",
  },
  blocs: [
    {
      type: "p",
      texte: "Quatre choses comptent : votre nationalité, votre démarche, votre titre de séjour (la carte qui vous autorise à vivre en France) et votre situation personnelle.",
    },
    {
      type: "p",
      texte: "Notre **simulateur gratuit** pose ces questions dans l'ordre et donne une réponse en moins d'une minute : [tester mon éligibilité](/eligibilite-examen-civique). Cet article explique comment il raisonne, pour que vous puissiez vérifier.",
    },
    {
      type: "encadre",
      texte: "**Le résumé :** l'examen vise les personnes **non européennes**, pour une **première demande**. Trois cartes pluriannuelles seulement en sont dispensées. Une dispense pour le **séjour** ne vaut **jamais** pour la **naturalisation**.",
      ton: "bleu",
    },
    { type: "h2", texte: "Pourquoi une simple liste de critères ne suffit pas", id: "pourquoi-un-simulateur" },
    { type: "p", texte: "Une information juste peut mener à une conclusion fausse. Trois exemples :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Amina est réfugiée.** Elle est dispensée pour sa carte de résident. Trois ans plus tard, elle demande la nationalité : la dispense ne joue plus.",
        "**Karim est algérien.** L'accord de 1968 le dispense pour son certificat de résidence. Pour devenir français, il passe l'examen.",
        "**Wei demande sa première carte pluriannuelle talent.** Elle n'a pas signé de contrat d'intégration. Elle passe quand même l'examen ([F16922](https://www.service-public.gouv.fr/particuliers/vosdroits/F16922)).",
      ],
    },
    { type: "p", texte: "Ce qui manque à chaque fois, c'est l'ordre des questions." },
    { type: "h2", texte: "Facteur 1 : La nationalité : le premier filtre", id: "facteur-1-nationalite" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Union européenne, EEE et Suisse :** pas d'examen pour vivre en France.",
        "**Britanniques couverts par l'accord de retrait :** pas d'examen non plus pour le séjour.",
        "**Algériens :** l'accord du 27 décembre 1968 a ses propres règles et ne parle pas de l'examen. Dispense **pour le séjour**.",
        "**Marocains et Tunisiens :** concernés. Leurs accords de 1987 et 1988 ne donnent pas cette dispense.",
        "**Autres nationalités :** concernées, selon les questions suivantes.",
      ],
    },
    {
      type: "encadre",
      texte: "**Attention :** aucune de ces dispenses ne joue pour la **naturalisation**. Le détail pour les Algériens : [ce que dit l'accord de 1968](/articles/algeriens-examen-civique-2026-accord-1968-dispense-sejour-mais-pas-naturalisation).",
      ton: "bleu",
    },
    { type: "h2", texte: "Facteur 2 : La démarche : séjour et nationalité obéissent à des règles opposées", id: "facteur-2-demarche" },
    {
      type: "tableau",
      entetes: ["Votre demande", "Le texte qui s'applique", "Les accords entre pays"],
      lignes: [
        ["**Titre de séjour**", "CESEDA (le code des étrangers)", "Peuvent dispenser"],
        ["**Naturalisation**", "Code civil", "**Sans effet**"],
      ],
    },
    { type: "p", texte: "Deux démarches ne demandent jamais l'examen, quelle que soit votre nationalité :" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**Renouveler la même carte.** L'examen vise les premières demandes.",
        "**Le titre d'un an, et la validation du VLS-TS** (le visa long séjour qui vaut titre de séjour).",
      ],
    },
    {
      type: "p",
      texte: "Mais passer d'un titre d'un an à votre **première** carte pluriannuelle est une première demande. Vivre en France depuis dix ans n'y change rien.",
    },
    {
      type: "encadre",
      texte: "**Vous demandez la naturalisation ?** Vous êtes concerné, sauf situation particulière (facteur 4). Le niveau **B2** en français est aussi demandé depuis le 1er janvier 2026.",
      ton: "bleu",
    },
    { type: "h2", texte: "Facteur 3 : La mention du titre : trois cartes dispensées, pas plus", id: "facteur-3-mention-cir" },
    {
      type: "p",
      texte: "Toute **première** carte de séjour pluriannuelle demande l'examen civique, sauf trois cartes ([F39530](https://www.service-public.gouv.fr/particuliers/vosdroits/F39530), vérifiée le 18 décembre 2026) :",
    },
    {
      type: "liste",
      style: "puces",
      items: ["**Protection subsidiaire**, et la famille", "**Apatride**, et la famille", "**Travailleur saisonnier**"],
    },
    {
      type: "p",
      texte: "**Talent et étudiant sont concernés.** Ces cartes sont dispensées du contrat d'intégration républicaine (CIR), signé avec l'OFII. Ce n'est pas la même chose que l'examen. Service-public demande l'attestation de réussite pour une première carte pluriannuelle étudiant ([F2231](https://www.service-public.gouv.fr/particuliers/vosdroits/F2231)) comme pour une première carte talent ([F16922](https://www.service-public.gouv.fr/particuliers/vosdroits/F16922)).",
    },
    {
      type: "p",
      texte: "Les cartes **salarié**, **vie privée et familiale** et **entrepreneur ou profession libérale** sont concernées aussi. Le détail, carte par carte : [cartes talent et étudiant](/articles/passeport-talent-etudiant-visiteur-non-soumis-examen-civique-2026-cir).",
    },
    {
      type: "encadre",
      texte: "**Lisez la mention écrite sur votre carte.** C'est elle qui compte. En cas de doute, demandez une réponse écrite à votre préfecture.",
      ton: "bleu",
    },
    { type: "h2", texte: "Facteur 4 : Les dispenses personnelles", id: "facteur-4-dispenses" },
    {
      type: "liste",
      style: "puces",
      items: [
        "**65 ans ou plus le jour du dépôt :** dispense pour le titre de séjour. À 64 ans et 10 mois, vous êtes concerné.",
        "**Réfugié, protection subsidiaire, apatride :** dispense pour le titre de séjour, pas pour la naturalisation.",
        "**Santé ou handicap :** un certificat médical peut donner une dispense, ou un aménagement : plus de temps, du matériel adapté, une aide.",
      ],
    },
    { type: "p", texte: "Sur deux points, le simulateur répond **« à confirmer auprès de la préfecture »** :" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "la dispense d'âge pour la naturalisation : les sources la donnent pour le séjour, pas pour la nationalité ;",
        "la dispense de santé : l'administration décide d'après le certificat médical.",
      ],
    },
    {
      type: "p",
      texte: "Nous préférons le dire plutôt qu'inventer une réponse. Chaque dispense est expliquée ici : [qui est vraiment exempté ?](/articles/dispense-examen-civique-2026-qui-est-exempte-age-refugie-accords).",
    },
    { type: "h2", texte: "Ce que donne le simulateur", id: "ce-qui-distingue-notre-simulateur" },
    {
      type: "liste",
      style: "puces",
      items: [
        "Une réponse claire : concerné, non concerné, ou à confirmer.",
        "La raison, et la fiche officielle qui le dit.",
        "Un avertissement quand la réponse change entre le séjour et la naturalisation.",
        "Rien à créer, rien à payer, aucune donnée gardée.",
      ],
    },
    {
      type: "p",
      texte: "Beaucoup de pages disent encore les cartes talent et étudiant dispensées. La nôtre le disait aussi : nous l'avons corrigée le 27 décembre 2026, d'après les fiches de service-public.",
    },
    {
      type: "encadre",
      texte: "**[Tester mon éligibilité maintenant](/eligibilite-examen-civique)** : un formulaire court, une réponse en moins d'une minute.",
      ton: "bleu",
    },
    { type: "h2", texte: "Et après le résultat ?", id: "et-apres" },
    {
      type: "p",
      texte: "**Vous n'êtes pas concerné.** Vérifiez la mention de votre carte auprès de votre préfecture. Si vous pensez demander la nationalité un jour, l'examen sera demandé. L'attestation de réussite n'a pas de durée de validité : vous pouvez le passer dès maintenant.",
    },
    { type: "p", texte: "**Vous êtes concerné.** Trois choses à faire, dans l'ordre :" },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Mesurez votre niveau** avant de payer un passage : [s'entraîner gratuitement en ligne](/articles/test-civique-gratuit-en-ligne-2026-examen-blanc-entrainement-qcm). Le vrai examen a 40 questions, en 45 minutes, et il faut 32 bonnes réponses.",
        "**Commencez par « Principes et valeurs de la République ».** Sur 3 208 séances faites sur notre site, c'est le seul thème dont le score moyen (76,8 %) reste sous les 80 % demandés.",
        "**Inscrivez-vous tôt.** Deux organismes sont agréés : la CCIP et FEI. Voir le [guide d'inscription](/articles/inscription-test-civique-2026-ou-quand-comment-sinscrire) et la [liste des centres](/articles/centres-agrees-examen-civique-2026).",
      ],
    },
    {
      type: "p",
      texte: "**La réponse est à confirmer.** Écrivez à votre préfecture, et révisez en attendant. En cas d'échec, vous pouvez repasser l'examen : [délais et coût](/articles/rater-examen-civique-2026-repasser-delai-cout-themes-echec).",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Un réfugié est dispensé pour sa carte, pas pour la nationalité. Un Algérien, pareil. Une carte talent demande l'examen. Et un Marocain n'a pas les mêmes règles qu'un Algérien.\n**[Vérifier si je dois passer l'examen civique](/eligibilite-examen-civique)** : gratuit, sans inscription.",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Le simulateur est-il gratuit ?",
      reponse: "Oui, entièrement gratuit et sans inscription. Aucun compte à créer, aucune adresse e-mail demandée, aucune donnée personnelle enregistrée. Vous remplissez le formulaire et obtenez votre réponse immédiatement.",
    },
    {
      question: "Sur quoi le simulateur se fonde-t-il ?",
      reponse: "Sur les sources officielles. Les fiches de service-public : F39530, F16922 (carte talent) et F2231 (étudiant). Le portail de la formation civique du ministère de l'Intérieur. Le décret n° 2025-648 du 15 juillet 2025 (le texte qui fixe la règle). L'accord franco-algérien du 27 décembre 1968. Chaque résultat affiche la référence qui le fonde.",
    },
    {
      question: "Le résultat a-t-il une valeur officielle ?",
      reponse: "Non. Le simulateur donne une indication fondée sur les textes en vigueur, mais il ne remplace pas une réponse de l'administration. En cas de doute, et notamment sur la mention exacte de votre titre, demandez une confirmation écrite à votre préfecture.",
    },
    {
      question: "Pourquoi le simulateur me répond parfois « à confirmer » ?",
      reponse: "Parce que les sources officielles ne tranchent pas deux points. La dispense à 65 ans est écrite pour les titres de séjour, pas pour la naturalisation. La dispense de santé dépend d'un certificat médical, que l'administration examine.",
    },
    {
      question: "Pourquoi me demander la mention de mon titre de séjour ?",
      reponse: "Parce que trois premières cartes pluriannuelles sont dispensées de l'examen : protection subsidiaire, apatride et travailleur saisonnier (F39530). Les cartes talent et étudiant, elles, demandent l'examen (F16922 et F2231).",
    },
    {
      question: "Je suis Algérien : le simulateur en tient-il compte ?",
      reponse: "Oui. L'accord franco-algérien du 27 décembre 1968 crée un régime autonome au CESEDA, qui dispense d'examen civique pour le certificat de résidence. Le simulateur applique cette règle, et vous avertit qu'elle ne vaut pas pour une demande de naturalisation, qui relève du code civil.",
    },
    {
      question: "Combien de temps prend le simulateur ?",
      reponse: "Moins d'une minute. Le formulaire comporte 3 à 4 champs selon votre situation : nationalité, démarche, mention du titre le cas échéant, et cas de dispense éventuels.",
    },
  ],
  sources: [
    {
      titre: "Service-Public : Carte de séjour pluriannuelle et carte de résident : comment passer l'examen civique ?",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39530?lang=fr",
      type: "officiel",
      description: "Fiche officielle : titres concernés, trois cartes pluriannuelles dispensées, dispenses (65 ans, santé, handicap), non-application aux renouvellements.",
      luLe: "2026-12-27",
    },
    {
      titre: "Service-Public : carte de séjour talent, fiche F16922 (vérifiée le 21/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16922",
      type: "officiel",
      luLe: "2026-12-27",
    },
    {
      titre: "Service-Public : titre de séjour étudiant, fiche F2231 (vérifiée le 18/12/2026)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2231",
      type: "officiel",
      luLe: "2026-12-27",
    },
    {
      titre: "Ministère de l'Intérieur : Informations générales sur l'examen civique",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/informations-g%C3%A9n%C3%A9rales-sur-lexamen-civique/",
      type: "officiel",
      description: "28 questions de connaissance et 12 mises en situation, 45 minutes, 32 bonnes réponses, CCIP et FEI agréés, attestation sans durée de validité.",
      luLe: "2026-12-27",
    },
  ],
};

export default article;
