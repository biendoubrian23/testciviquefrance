import type { Article } from "@/contenu/articles";

/**
 * Migré le 20/10/2026 depuis `lib/data/seo-content/articles-exemples-questions-examen-civique.ts` et `lib/data/seo-articles.ts`, sans changer d'adresse
 * (`/articles/examen-civique-2026-exemples-questions-corrigees`). Texte d'origine conservé ; seuls les tirets
 * cadratins ont été remplacés. L'image de couverture vient d'Unsplash
 * (licence Unsplash : usage libre, commercial compris) ; ses dimensions sont
 * nominales.
 */
const article: Article = {
  slug: "examen-civique-2026-exemples-questions-corrigees",
  titre: "Examen civique 2026 : exemples de questions corrigées",
  titreSeo: "Examen civique 2026 : exemples de questions corrigées",
  resume: "Découvrez des exemples de questions de l'examen civique 2026, corrigées et expliquées, sur les 5 thèmes au programme. Testez votre niveau avant le jour J et mettez toutes les chances de votre côté.",
  chapo: "Vous savez que l'examen civique est obligatoire depuis le 1er janvier 2026 pour obtenir une carte de séjour pluriannuelle, une carte de résident de 10 ans ou la nationalité française. Mais à quoi ressemblent exactement les questions posées le jour J ? C'est la question que tout candidat se pose, et c'est précisément ce que cet article vous offre : **des exemples de questions représentatives, corrigées et expliquées**, couvrant les **5 thèmes officiels du programme**. Pas seulement la bonne réponse : **le pourquoi**, c'est-à-dire l'article de loi, le fait historique ou le principe juridique qui rend cette réponse incontestable. À la fin de cet article, vous saurez ce que l'examen évalue réellement, quels thèmes méritent le plus d'attention, et comment transformer ces exemples en tremplin vers votre préparation complète.",
  publieLe: "2026-06-09",
  modifieLe: "2026-06-09",
  minutes: 12,
  theme: "exemples questions examen civique",
  motsCles: [
    "exemples questions examen civique",
    "examen civique questions corrigées",
    "questions examen civique 2026",
    "examen civique QCM exemple",
    "à quoi ressemble examen civique",
    "test examen civique 2026",
    "examen civique 5 thèmes questions",
    "examen civique thème 1 principes valeurs",
    "examen civique thème 2 institutions",
    "examen civique thème 3 droits devoirs",
    "examen civique thème 4 histoire géographie",
    "examen civique thème 5 vivre france",
    "examen civique 40 questions",
    "examen civique 80 pourcent",
    "examen civique naturalisation questions",
    "questions corrigées test civique naturalisation",
    "exemples QCM civique",
    "préparer examen civique questions types",
    "réviser examen civique 2026",
    "score examen civique",
  ],
  rubrique: "preparation",
  auteur: "Brian B",
  couverture: {
    src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1200&auto=format&fit=crop",
    alt: "",
    largeur: 1200,
    hauteur: 800,
    credit: "Unsplash",
    licence: "licence Unsplash",
    source: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
  },
  blocs: [
    {
      type: "h2",
      texte: "Le format de l'examen civique 2026 : ce que vous devez savoir avant de commencer",
      id: "format-examen-civique",
    },
    {
      type: "p",
      texte: "Avant de se plonger dans les exemples, quelques minutes pour comprendre **comment fonctionne l'épreuve** vous éviteront de mauvaises surprises le jour J.",
    },
    { type: "p", texte: "**Structure officielle de l'examen**" },
    {
      type: "p",
      texte: "Selon la [fiche officielle Service-Public.fr (F39426)](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426) et les informations publiées par le [Ministère de l'Intérieur sur la formation civique](https://formation-civique.interieur.gouv.fr/examen-civique/), l'examen civique se compose de :",
    },
    {
      type: "tableau",
      entetes: ["Caractéristique", "Détail"],
      lignes: [
        ["Nombre de questions", "**40 questions**"],
        ["Format", "QCM : 4 choix, 1 seule bonne réponse"],
        ["Durée", "**45 minutes**"],
        ["Score de réussite", "**32 bonnes réponses sur 40 (80 %)**"],
        ["Thèmes couverts", "**5 thèmes officiels**"],
        ["Langue", "Français uniquement"],
        ["Résultat", "Immédiat ou dans les jours suivants selon les centres"],
      ],
    },
    { type: "p", texte: "**Les 5 thèmes et leur poids dans l'épreuve**" },
    {
      type: "p",
      texte: "Les 40 questions se répartissent entre 5 thèmes officiels, chacun avec un nombre de questions déterminé :",
    },
    {
      type: "tableau",
      entetes: ["Thème", "Nombre de questions"],
      lignes: [
        ["1 : Principes et valeurs de la République", "11 questions"],
        ["2 : Système institutionnel", "6 questions"],
        ["3 : Droits et devoirs des citoyens", "11 questions"],
        ["4 : Histoire, géographie et culture de la France", "8 questions"],
        ["5 : Vivre en France", "4 questions"],
      ],
    },
    { type: "p", texte: "**Ce que cette répartition implique pour votre révision**" },
    {
      type: "p",
      texte: "Les thèmes 1 et 3 pèsent le plus lourd : ensemble, ils représentent **22 questions sur 40**, soit 55 % de l'épreuve. Maîtriser parfaitement ces deux thèmes vous donne une base solide. Les thèmes 2, 4 et 5 sont moins nombreux, mais leurs questions portent souvent sur des chiffres ou des dates précises, exactement le type d'erreur qui fait passer de 32/40 à 30/40.",
    },
    { type: "p", texte: "**Ce qui vous attend dans cet article**" },
    {
      type: "p",
      texte: "Les sections suivantes vous proposent **entre 3 et 5 questions par thème**, corrigées et expliquées dans le détail. Ces questions sont représentatives du niveau et du type de raisonnement attendu à l'examen. Certaines sont classiques ; d'autres figurent parmi celles que les candidats ratent le plus souvent.",
    },
    {
      type: "h2",
      texte: "Thème 1 : Principes et valeurs de la République (11 questions)",
      id: "theme-1-principes-valeurs",
    },
    {
      type: "p",
      texte: "Le thème 1 est le plus riche en contenu civique et philosophique. Il porte sur les **fondements de la République française** : Constitution, laïcité, devise, symboles, égalité. Voici 5 exemples représentatifs.",
    },
    {
      type: "p",
      texte: "**Question 1 :** Laquelle de ces formulations correspond à la définition de la France donnée par l'article 1er de la Constitution de 1958 ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Un État fédéral, laïque, républicain et solidaire",
        "B) Une République indivisible, laïque, démocratique et sociale",
        "C) Un État unitaire, laïque, parlementaire et libéral",
        "D) Une République souveraine, laïque, démocratique et libérale",
      ],
    },
    {
      type: "p",
      texte: "✅ **Bonne réponse : B) Une République indivisible, laïque, démocratique et sociale**",
    },
    {
      type: "p",
      texte: "**Pourquoi ?** L'[article 1er de la Constitution du 4 octobre 1958](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/) dispose textuellement : « La France est une République indivisible, laïque, démocratique et sociale. » Ces quatre adjectifs forment le socle constitutionnel de l'État français. **Indivisible** : il n'existe qu'une seule République, sans régions autonomes ou États fédérés. **Laïque** : aucune religion ne guide les institutions. **Démocratique** : le pouvoir appartient au peuple. **Sociale** : l'État garantit des droits économiques et sociaux à tous. Les propositions A, C et D mélangent des adjectifs corrects avec des termes inexacts, c'est exactement le type de piège fréquent à l'examen.",
    },
    {
      type: "p",
      texte: "**Question 2 :** Quelle est la devise officielle de la République française ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Unité, Nation, Devoir",
        "B) Dieu, Roi, Patrie",
        "C) Liberté, Égalité, Fraternité",
        "D) Travail, Famille, Patrie",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) Liberté, Égalité, Fraternité**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La devise « Liberté, Égalité, Fraternité » est inscrite à l'[article 2 de la Constitution](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/). Elle trouve ses origines dans la Révolution française de 1789. Attention au piège classique : « Travail, Famille, Patrie » était la devise du régime de Vichy (1940-1944) : cette option est régulièrement proposée pour tester si vous la confondez avec la devise républicaine.",
    },
    {
      type: "p",
      texte: "**Question 3 :** Quelle loi a consacré, en France, la séparation des Églises et de l'État ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) La loi Ferry du 28 mars 1882 (école gratuite et laïque)",
        "B) La loi du 1er juillet 1901 relative aux associations",
        "C) La loi du 9 décembre 1905 concernant la séparation des Églises et de l'État",
        "D) La loi du 15 mars 2004 sur les signes religieux à l'école",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) La loi du 9 décembre 1905**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La [loi du 9 décembre 1905](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749/) est le texte fondateur de la laïcité à la française. Elle établit deux principes : la **liberté de conscience** (chacun croit ou ne croit pas ce qu'il veut) et la **séparation** (l'État ne reconnaît, ne salarie ni ne subventionne aucun culte). Les autres options sont de vraies lois mais répondent à d'autres questions : la loi Ferry (1882) concerne l'école gratuite et obligatoire ; la loi de 2004 interdit les signes religieux ostensibles à l'école publique.",
    },
    {
      type: "p",
      texte: "**Question 4 :** Dans quel ordre les trois couleurs apparaissent-elles sur le drapeau national français, de gauche à droite ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Rouge, Blanc, Bleu",
        "B) Vert, Blanc, Rouge",
        "C) Bleu, Blanc, Rouge",
        "D) Blanc, Bleu, Rouge",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) Bleu, Blanc, Rouge**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le drapeau tricolore se compose de trois bandes verticales égales : **bleu** (côté gauche, côté mât), **blanc** (centre), **rouge** (côté droit). L'[article 2 de la Constitution](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/) dispose que « l'emblème national est le drapeau tricolore, bleu, blanc, rouge ». Ce détail est fréquemment testé car la confusion entre le rouge et le bleu est courante.",
    },
    {
      type: "p",
      texte: "**Question 5 :** En France, la République assure l'égalité entre les femmes et les hommes. Dans quel texte fondamental ce principe est-il aujourd'hui inscrit ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Dans le Code civil uniquement",
        "B) Dans la Constitution, à l'article 1er (révision de 2008)",
        "C) Dans la Déclaration des droits de l'homme et du citoyen de 1789",
        "D) Dans le Préambule de la Constitution de 1946 uniquement",
      ],
    },
    {
      type: "p",
      texte: "✅ **Bonne réponse : B) Dans la Constitution, à l'article 1er (révision de 2008)**",
    },
    {
      type: "p",
      texte: "**Pourquoi ?** La révision constitutionnelle de juillet 2008 a ajouté à l'[article 1er de la Constitution](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/) la formule : « La loi favorise l'égal accès des femmes et des hommes aux mandats électoraux et fonctions électives, ainsi qu'aux responsabilités professionnelles et sociales. » Ce principe constitutionnel va au-delà de la simple non-discrimination : il impose à la loi d'agir activement pour promouvoir l'égalité entre les sexes.",
    },
    { type: "h2", texte: "Thème 2 : Système institutionnel (6 questions)", id: "theme-2-institutions" },
    {
      type: "p",
      texte: "Le thème 2 couvre les **institutions de la Ve République et les institutions européennes**. Avec 6 questions sur 40, il est moins lourd que les thèmes 1 et 3, mais des erreurs sur des faits précis (nombre de parlementaires, durée des mandats) peuvent coûter cher.",
    },
    {
      type: "p",
      texte: "**Question 1 :** Quelle est la durée du mandat du Président de la République française ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) 4 ans, renouvelable une fois",
        "B) 5 ans, renouvelable une fois",
        "C) 6 ans, renouvelable indéfiniment",
        "D) 7 ans, non renouvelable",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) 5 ans, renouvelable une fois**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le quinquennat a remplacé le septennat grâce à la [révision constitutionnelle du 2 octobre 2000](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000380280/). L'[article 6 de la Constitution](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/) dispose que le Président est élu pour 5 ans au suffrage universel direct. La limitation à deux mandats consécutifs a été introduite par la [loi organique du 5 avril 2000](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000380280/). Attention : avant 2000, le mandat durait 7 ans, cette réponse D est un distracteur classique.",
    },
    { type: "p", texte: "**Question 2 :** Combien y a-t-il de députés à l'Assemblée nationale ?" },
    {
      type: "liste",
      style: "puces",
      items: ["A) 348 députés", "B) 500 députés", "C) 577 députés", "D) 650 députés"],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) 577 députés**" },
    {
      type: "p",
      texte: "**Pourquoi ?** L'[article 24 de la Constitution](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/) fixe un maximum de 577 députés à l'Assemblée nationale. Ils sont élus au suffrage universel direct pour 5 ans. À ne pas confondre avec les **348 sénateurs** (Sénat), élus au suffrage indirect par les grands électeurs pour 6 ans. Ces deux chiffres (577 et 348) sont régulièrement proposés ensemble pour tester si vous les distinguez.",
    },
    {
      type: "p",
      texte: "**Question 3 :** Quelle institution est chargée de vérifier la conformité des lois à la Constitution en France ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Le Conseil d'État",
        "B) La Cour de cassation",
        "C) La Cour des comptes",
        "D) Le Conseil constitutionnel",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : D) Le Conseil constitutionnel**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le [Conseil constitutionnel](https://www.conseil-constitutionnel.fr/), créé par la Constitution de 1958, est composé de 9 membres nommés pour 9 ans. Il contrôle la constitutionnalité des lois avant leur promulgation (contrôle a priori) et, depuis 2010, peut être saisi après leur entrée en vigueur via la **QPC** (Question Prioritaire de Constitutionnalité). Le Conseil d'État est la juridiction administrative suprême ; la Cour de cassation est la juridiction judiciaire suprême, aucune des deux ne contrôle la constitutionnalité des lois.",
    },
    {
      type: "p",
      texte: "**Question 4 :** De combien d'États membres l'Union européenne se compose-t-elle en 2026 ?",
    },
    {
      type: "liste",
      style: "puces",
      items: ["A) 25", "B) 27", "C) 28", "D) 30"],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) 27**" },
    {
      type: "p",
      texte: "**Pourquoi ?** L'Union européenne compte **27 États membres** depuis le retrait du Royaume-Uni (Brexit, effectif le 1er février 2020). La réponse C (28) correspond à l'état de l'UE avant le Brexit, c'est un distracteur fréquent. En 2026, des pays comme l'Ukraine ou la Moldavie sont en cours de négociation d'adhésion mais ne sont pas encore membres. Ce chiffre de 27 est à retenir précisément.",
    },
    {
      type: "h2",
      texte: "Thème 3 : Droits et devoirs des citoyens (11 questions)",
      id: "theme-3-droits-devoirs",
    },
    {
      type: "p",
      texte: "Le thème 3 est, avec le thème 1, le plus important en volume : **11 questions sur 40**. Il couvre les droits fondamentaux (libertés publiques, droits sociaux), les devoirs civiques et les principales garanties juridiques.",
    },
    {
      type: "p",
      texte: "**Question 1 :** Quel principe garantit qu'une personne est considérée comme non coupable tant qu'une juridiction ne l'a pas reconnue coupable ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Le principe de non-rétroactivité de la loi pénale",
        "B) La présomption d'innocence",
        "C) Le droit au double degré de juridiction",
        "D) L'immunité pénale",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) La présomption d'innocence**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La présomption d'innocence est un principe fondamental du droit français, consacré dès la [Déclaration des droits de l'homme et du citoyen de 1789 (article 9)](https://www.legifrance.gouv.fr/contenu/menu/droit-national-en-vigueur/constitution/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789) : « Tout homme étant présumé innocent jusqu'à ce qu'il ait été déclaré coupable... ». Il signifie que la charge de la preuve incombe à l'accusation, pas à l'accusé. Ce principe est également protégé par la loi française depuis la loi du 15 juin 2000.",
    },
    {
      type: "p",
      texte: "**Question 2 :** En France, à partir de quel âge la scolarité est-elle obligatoire depuis la loi du 26 juillet 2019 ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) À partir de 5 ans",
        "B) À partir de 4 ans",
        "C) À partir de 3 ans",
        "D) À partir de 6 ans",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) À partir de 3 ans**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La [loi du 26 juillet 2019 pour une école de la confiance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000038829065/) a abaissé l'âge de la scolarité obligatoire de 6 à **3 ans** (applicable depuis la rentrée 2020). La scolarité reste obligatoire jusqu'à 16 ans. Attention au distracteur D : « 6 ans » était l'ancienne règle, valable avant 2020. Cette distinction ancien/nouveau régime est précisément le type de question que l'examen utilise pour tester une connaissance à jour.",
    },
    {
      type: "p",
      texte: "**Question 3 :** Quelle autorité administrative indépendante peut être saisie par toute personne qui s'estime victime de discrimination ou de violation de ses droits ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Le Médiateur de la République",
        "B) Le Défenseur des droits",
        "C) La Commission nationale consultative des droits de l'homme",
        "D) Le Contrôleur général des lieux de privation de liberté",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) Le Défenseur des droits**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le [Défenseur des droits](https://www.defenseurdesdroits.fr/) est une autorité constitutionnelle indépendante créée par la révision constitutionnelle de 2008 et instituée par la loi organique de 2011. Il est nommé par le Président de la République pour un mandat de 6 ans non renouvelable. Il peut être saisi gratuitement par toute personne, y compris un étranger, s'estimant lésée par le service public, victime de discrimination, ou dont les droits d'enfant ne sont pas respectés. À ne pas confondre avec le Médiateur de la République, fonction absorbée par le Défenseur des droits en 2011.",
    },
    {
      type: "p",
      texte: "**Question 4 :** Lequel de ces droits figure explicitement dans le Préambule de la Constitution de 1946, qui fait partie du bloc de constitutionnalité ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Le droit au port d'armes pour se défendre",
        "B) Le droit de grève",
        "C) Le droit à la désobéissance civile",
        "D) Le droit à un procès dans les 24 heures",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) Le droit de grève**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le [Préambule de la Constitution de 1946](https://www.legifrance.gouv.fr/contenu/menu/droit-national-en-vigueur/constitution/preambule-de-la-constitution-du-27-octobre-1946) reconnaît un ensemble de droits économiques et sociaux : droit de grève, égalité professionnelle entre femmes et hommes, droit à la protection de la santé, droit à l'instruction, droit à l'emploi... Ces droits font partie du **bloc de constitutionnalité** : ils ont valeur constitutionnelle au même titre que la Constitution de 1958 elle-même. Ce préambule est distinct de la DDHC de 1789, qui elle, consacre plutôt les libertés individuelles classiques.",
    },
    {
      type: "p",
      texte: "**Question 5 :** En France, combien de critères de discrimination sont aujourd'hui interdits par la loi ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Moins de 10 critères",
        "B) Exactement 15 critères",
        "C) Exactement 20 critères",
        "D) Plus de 25 critères",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : D) Plus de 25 critères**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La législation française anti-discrimination, codifiée notamment dans le [Code pénal (article 225-1)](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000037288559/) et le [Code du travail](https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006072050/), interdit aujourd'hui **plus de 25 critères** : origine, sexe, situation de famille, grossesse, apparence physique, vulnérabilité économique, patronyme, lieu de résidence, état de santé, handicap, caractéristiques génétiques, mœurs, orientation sexuelle, identité de genre, âge, opinions politiques, activités syndicales, appartenance ou non-appartenance à une ethnie, une nation ou une religion... La liste s'est considérablement allongée depuis les années 1970 et continue d'évoluer par voie législative.",
    },
    {
      type: "h2",
      texte: "Thème 4 : Histoire, géographie et culture de la France (8 questions)",
      id: "theme-4-histoire-geo-culture",
    },
    {
      type: "p",
      texte: "Le thème 4 est souvent celui que les candidats redoutent le plus : il faut connaître des dates, des noms et des lieux précis. Avec **8 questions sur 40**, il représente 20 % de l'épreuve. Voici 5 exemples représentatifs.",
    },
    {
      type: "p",
      texte: "**Question 1 :** Quelle date est considérée comme le déclencheur symbolique de la Révolution française ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) 5 mai 1789 (ouverture des États généraux)",
        "B) 14 juillet 1789 (prise de la Bastille)",
        "C) 4 août 1789 (nuit d'abolition des privilèges)",
        "D) 26 août 1789 (adoption de la DDHC)",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) 14 juillet 1789**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La prise de la Bastille, forteresse royale utilisée comme prison d'État, est le symbole de l'insurrection populaire contre l'Ancien Régime. C'est pourquoi le **14 juillet** est devenu la fête nationale française, il commémore à la fois cet événement de 1789 et la **Fête de la Fédération** du 14 juillet 1790, première célébration de l'unité nationale. Les autres dates (5 mai, 4 août, 26 août) font également partie des événements révolutionnaires de 1789, mais la prise de la Bastille est la date symbolique canonique.",
    },
    {
      type: "p",
      texte: "**Question 2 :** Combien y a-t-il de régions métropolitaines en France depuis la réforme territoriale du 1er janvier 2016 ?",
    },
    {
      type: "liste",
      style: "puces",
      items: ["A) 22 régions", "B) 18 régions", "C) 15 régions", "D) 13 régions"],
    },
    { type: "p", texte: "✅ **Bonne réponse : D) 13 régions**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La [loi NOTRe du 7 août 2015](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000031045789/) a fusionné les 22 anciennes régions métropolitaines en **13 nouvelles régions**, entrées en vigueur le 1er janvier 2016. À cela s'ajoutent 5 régions d'outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte). **Attention au piège :** si la question porte sur l'ensemble du territoire France (métropole + outre-mer), on compte 18 régions. Si elle porte uniquement sur la métropole, la réponse est 13.",
    },
    { type: "p", texte: "**Question 3 :** Quel est le plus long fleuve de France métropolitaine ?" },
    {
      type: "liste",
      style: "puces",
      items: ["A) La Seine", "B) Le Rhône", "C) La Garonne", "D) La Loire"],
    },
    { type: "p", texte: "✅ **Bonne réponse : D) La Loire**" },
    {
      type: "p",
      texte: "**Pourquoi ?** La Loire mesure **1 006 km** de sa source (Massif central) jusqu'à son estuaire à Saint-Nazaire, ce qui en fait le plus long fleuve entièrement en France métropolitaine. Le Rhône (813 km, dont une partie en Suisse) et la Garonne (575 km, dont une partie en Espagne) sont plus courts. La Seine (776 km), souvent confondue en raison de la notoriété de Paris, est nettement plus courte que la Loire. La Loire est également classée au **patrimoine mondial de l'UNESCO**.",
    },
    {
      type: "p",
      texte: "**Question 4 :** Quand les femmes françaises ont-elles obtenu le droit de vote pour la première fois ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) 1919 (après la Première Guerre mondiale)",
        "B) 1936 (sous le Front populaire)",
        "C) 1944 (ordonnance du général de Gaulle)",
        "D) 1958 (Constitution de la Ve République)",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : C) 1944**" },
    {
      type: "p",
      texte: "**Pourquoi ?** L'[ordonnance du 21 avril 1944](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000699753/) signée par le général de Gaulle à Alger a accordé aux femmes le droit de vote et d'éligibilité. Ce droit a été exercé pour la première fois lors des élections municipales d'avril 1945. La France fut l'un des derniers pays d'Europe occidentale à accorder ce droit (la Nouvelle-Zélande l'avait fait dès 1893, le Royaume-Uni en 1918). Les options A et B font référence à des étapes du suffrage masculin ou des gouvernements qui n'ont pas franchi ce pas.",
    },
    {
      type: "p",
      texte: "**Question 5 :** Quel appel, diffusé depuis Londres le 18 juin 1940, invitait les Français à continuer le combat contre l'Allemagne nazie malgré la défaite militaire ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) L'appel du maréchal Pétain demandant l'armistice",
        "B) L'appel du général de Gaulle à la résistance",
        "C) L'appel du général Weygand aux armées",
        "D) L'appel du Conseil national de la Résistance",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) L'appel du général de Gaulle**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le **18 juin 1940**, depuis les studios de la BBC à Londres, le général **Charles de Gaulle** prononce son appel à la résistance, acte fondateur de la France libre. Face au discours du maréchal Pétain annonçant une demande d'armistice, de Gaulle refuse la défaite et invite les Français à poursuivre le combat aux côtés des Alliés. Le **18 juin** est aujourd'hui une journée commémorative nationale. L'option A est un distracteur car Pétain a bien prononcé un discours ce jour-là, mais c'était pour demander l'armistice, non pour appeler à la résistance.",
    },
    { type: "h2", texte: "Thème 5 : Vivre en France (4 questions)", id: "theme-5-vivre-france" },
    {
      type: "p",
      texte: "Le thème 5 est le plus court : **4 questions sur 40**. Il porte sur les démarches quotidiennes, les droits sociaux et les procédures administratives qui concernent directement les personnes qui s'installent en France.",
    },
    {
      type: "p",
      texte: "**Question 1 :** Quel est le numéro d'urgence unique valable depuis n'importe quel téléphone dans tous les pays de l'Union européenne, y compris en France ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) 15 (SAMU : urgences médicales)",
        "B) 17 (Police : urgences policières)",
        "C) 18 (Pompiers : incendie et secours)",
        "D) 112 (numéro d'urgence européen)",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : D) 112**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le **112** est le numéro d'urgence unique européen, accessible depuis n'importe quel téléphone (fixe, mobile, même sans carte SIM) dans tous les pays de l'Union européenne, 24h/24. Les options A, B et C correspondent à des numéros d'urgence **nationaux** français, qui restent actifs en France mais ne fonctionnent pas partout en Europe. Si vous ne devez retenir qu'un seul numéro d'urgence, c'est le **112**.",
    },
    {
      type: "p",
      texte: "**Question 2 :** Comment s'appelle le contrat signé par tout étranger hors-UE admis pour la première fois au séjour régulier en France pour une durée supérieure à un an ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) Le contrat d'accueil et d'intégration (CAI)",
        "B) Le contrat d'intégration républicaine (CIR)",
        "C) Le contrat de séjour et d'intégration (CSI)",
        "D) La charte d'engagement républicain",
      ],
    },
    { type: "p", texte: "✅ **Bonne réponse : B) Le contrat d'intégration républicaine (CIR)**" },
    {
      type: "p",
      texte: "**Pourquoi ?** Le [CIR (contrat d'intégration républicaine)](https://www.service-public.gouv.fr/particuliers/vosdroits/F17048) remplace depuis le 1er juillet 2016 l'ancien contrat d'accueil et d'intégration (CAI). Il est signé à l'OFII (Office français de l'immigration et de l'intégration) lors de la première admission au séjour. Il comprend une formation civique (valeurs de la République), une formation linguistique si besoin, et un entretien personnalisé. L'examen civique obligatoire depuis 2026 s'inscrit directement dans ce parcours d'intégration républicaine. L'option A (CAI) est un distracteur : c'est l'ancien dispositif, remplacé en 2016.",
    },
    {
      type: "p",
      texte: "**Question 3 :** Sur quelle plateforme numérique officielle un étranger peut-il, depuis 2021, déposer et suivre la plupart de ses demandes de titre de séjour en France ?",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "A) FranceConnect",
        "B) ANTS (ants.gouv.fr)",
        "C) ANEF : Administration Numérique pour les Étrangers en France",
        "D) Mon compte Formation",
      ],
    },
    {
      type: "p",
      texte: "✅ **Bonne réponse : C) ANEF, Administration Numérique pour les Étrangers en France**",
    },
    {
      type: "p",
      texte: "**Pourquoi ?** L'[ANEF (Administration Numérique pour les Étrangers en France)](https://administration-etrangers-en-france.interieur.gouv.fr/) est la plateforme officielle du ministère de l'Intérieur qui centralise depuis 2021 la gestion des titres de séjour : première demande, renouvellement, changement de statut, regroupement familial... FranceConnect (option A) est un dispositif d'authentification qui permet de **se connecter** à ANEF, mais ce n'est pas la plateforme de gestion elle-même. L'ANTS (option B) gère les permis de conduire et les cartes grises, pas les titres de séjour.",
    },
    { type: "h2", texte: "Comment réviser efficacement pour l'examen civique", id: "comment-reviser" },
    {
      type: "p",
      texte: "Ces exemples vous ont donné un aperçu du niveau attendu. Voici maintenant comment transformer cette découverte en préparation concrète.",
    },
    { type: "p", texte: "**Les trois erreurs les plus fréquentes des candidats**" },
    {
      type: "p",
      texte: "En analysant les performances des candidats sur notre plateforme, trois types d'erreurs reviennent systématiquement :",
    },
    {
      type: "liste",
      style: "numeros",
      items: [
        "**Les confusions de chiffres** : 577 vs 348 (députés vs sénateurs), 13 vs 22 régions, 5 ans vs 7 ans (durée du mandat présidentiel). Ces questions tombent régulièrement et une confusion d'une seule valeur suffit à perdre le point.",
        "**Les pièges « proche du vrai »** : la réponse incorrecte est souvent formulée avec des mots presque corrects (« République souveraine, laïque, démocratique et libérale » au lieu de « indivisible, laïque, démocratique et sociale »). Apprendre les formulations exactes, pas leurs approximations, est donc essentiel.",
        "**Les anachronismes** : confondre l'ancienne règle avec la nouvelle (scolarité obligatoire à 6 ans vs 3 ans depuis 2020 ; septennat vs quinquennat depuis 2000). L'examen porte sur l'état du droit en **2026**, pas sur les règles d'avant.",
      ],
    },
    { type: "p", texte: "**La méthode qui fonctionne**" },
    {
      type: "tableau",
      entetes: ["Étape", "Action", "Durée"],
      lignes: [
        [
          "1",
          "Passer un **examen blanc complet** (40 questions, chrono) pour évaluer votre niveau de départ",
          "45 min",
        ],
        ["2", "Identifier vos **2 thèmes les plus faibles** grâce au score par thème", "10 min"],
        [
          "3",
          "Réviser ces thèmes avec des **séries de questions ciblées** et des corrections détaillées",
          "1 à 3 semaines",
        ],
        ["4", "Passer un **deuxième examen blanc** pour mesurer la progression", "45 min"],
        [
          "5",
          "**Réserver la session officielle** uniquement quand vous obtenez 34/40 ou plus en blanc",
          "",
        ],
      ],
    },
    { type: "p", texte: "**Combien de temps prévoir selon votre profil**" },
    {
      type: "tableau",
      entetes: ["Profil de départ", "Durée de préparation conseillée"],
      lignes: [
        ["Bonne connaissance de la France, longue résidence", "2 à 3 semaines (≈ 1 h/jour)"],
        [
          "Connaissance correcte mais lacunes en histoire ou institutions",
          "4 à 6 semaines (≈ 1 h/jour)",
        ],
        [
          "Peu familier avec les institutions et l'histoire françaises",
          "6 à 8 semaines (≈ 1 h 30/jour)",
        ],
      ],
    },
    { type: "p", texte: "**Pourquoi s'entraîner avant de payer la session officielle**" },
    {
      type: "p",
      texte: "La session officielle coûte entre **70 € et 90 €** selon le centre agréé. Un échec signifie payer à nouveau, attendre un nouveau créneau (souvent 3 à 6 semaines en Île-de-France) et décaler son dossier en préfecture. L'entraînement préalable n'est pas du perfectionnisme : c'est un investissement de quelques heures qui peut vous épargner plusieurs semaines de retard administratif.",
    },
    {
      type: "encadre",
      texte: "🎯 **Ces exemples vous ont plu ? Testez-vous sur un examen blanc complet de 40 questions en conditions réelles, avec score immédiat et bilan par thème.** → [Commencer l'entraînement gratuit](/signup)",
      ton: "bleu",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Ces **22 exemples de questions corrigées** vous ont donné une image concrète de ce qui vous attend à l'examen civique 2026 : des QCM précis, qui testent autant votre connaissance des textes officiels que votre capacité à distinguer la bonne formulation de ses proches cousins incorrects. Les thèmes 1 (Principes et valeurs) et 3 (Droits et devoirs) méritent le plus d'attention, ils représentent ensemble 22 questions sur 40. Les thèmes 2, 4 et 5 sont moins volumineux mais leurs questions portent souvent sur des faits exacts (dates, chiffres, noms d'institutions) où une approximation coûte autant qu'une ignorance totale. La bonne nouvelle : ce niveau de précision s'acquiert avec un entraînement ciblé et régulier. Commencez par un examen blanc pour situer votre niveau, identifiez vos points faibles, révisez thème par thème, et ne réservez votre session officielle que lorsque vous atteignez confortablement 34/40 en conditions chronométrées. Tout cela est possible gratuitement sur [testciviquefrance.fr](/signup) : examen blanc en conditions réelles, score immédiat, et bilan par thème pour cibler vos révisions. Votre attestation de réussite, la pièce indispensable pour votre dossier en préfecture, est à portée de main.",
      ton: "bleu",
    },
  ],
  faq: [
    {
      question: "Combien de questions y a-t-il à l'examen civique et quelle note faut-il pour réussir ?",
      reponse: "L'examen civique comprend **40 questions à choix multiple** (QCM), avec 4 options de réponse par question. Le score minimum pour obtenir l'attestation de réussite est de **32 bonnes réponses sur 40, soit 80 %**. La durée de l'épreuve est de 45 minutes. Ces modalités sont fixées par arrêté et confirmées par la [fiche officielle Service-Public.fr F39426](https://www.service-public.gouv.fr/particuliers/vosdroits/F39426).",
    },
    {
      question: "Quels sont les 5 thèmes de l'examen civique ?",
      reponse: "Les 5 thèmes officiels sont : **1) Principes et valeurs de la République** (11 questions), **2) Système institutionnel** (6 questions), **3) Droits et devoirs des citoyens** (11 questions), **4) Histoire, géographie et culture de la France** (8 questions), **5) Vivre en France** (4 questions). Les thèmes 1 et 3 représentent ensemble 55 % des questions et méritent une attention particulière.",
    },
    {
      question: "L'examen civique est-il difficile ?",
      reponse: "La difficulté est relative à votre niveau de départ. Les questions ne sont pas pièges dans le sens « impossible », elles testent des connaissances précises et vérifiables. La principale difficulté est la **précision** : il faut connaître les chiffres exacts (577 députés, 13 régions métropolitaines), les textes fondateurs (Constitution, DDHC, loi de 1905) et les dates clés (1789, 1905, 1944...). Avec 2 à 8 semaines de préparation selon votre niveau de départ, et un ou deux examens blancs préalables, le taux de réussite est très élevé.",
    },
    {
      question: "Où s'entraîner gratuitement à l'examen civique avant de passer la session officielle ?",
      reponse: "Sur [testciviquefrance.fr](/signup), vous accédez gratuitement à des **examens blancs en conditions réelles** (40 questions, 45 minutes, chronomètre, score immédiat), à des séries de questions organisées par thème, et à des corrections détaillées pour chaque réponse. L'objectif : identifier vos points faibles avant de payer votre session officielle (70 € à 90 €) pour maximiser vos chances de réussite du premier coup.",
    },
  ],
  sources: [
    {
      titre: "Service-Public.fr, Comment passer l'examen civique (fiche F39426)",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F39426",
      type: "officiel",
      description: "Fiche officielle détaillant le format de l'examen civique, les thèmes, le nombre de questions (40), le score de réussite (80 %), les centres agréés et les dispenses.",
    },
    {
      titre: "Formation civique : Ministère de l'Intérieur : informations sur l'examen civique",
      url: "https://formation-civique.interieur.gouv.fr/examen-civique/",
      type: "officiel",
      description: "Page officielle du Ministère de l'Intérieur consacrée à l'examen civique : programme, thèmes, conditions d'inscription et modalités de passage.",
    },
    {
      titre: "Constitution française du 4 octobre 1958 : texte consolidé (Légifrance)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356/",
      type: "juridique",
      description: "Texte intégral de la Constitution de la Ve République, dont l'article 1er (définition de la République) et l'article 2 (devise, hymne, drapeau).",
    },
    {
      titre: "Loi du 9 décembre 1905 concernant la séparation des Églises et de l'État (Légifrance)",
      url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000508749/",
      type: "juridique",
      description: "Texte fondateur de la laïcité à la française, cité au thème 1 de l'examen civique.",
    },
    {
      titre: "Déclaration des droits de l'homme et du citoyen de 1789 (Légifrance)",
      url: "https://www.legifrance.gouv.fr/contenu/menu/droit-national-en-vigueur/constitution/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
      type: "juridique",
      description: "Texte de la DDHC intégré au bloc de constitutionnalité, fondement des droits fondamentaux testés aux thèmes 1 et 3.",
    },
    {
      titre: "Préambule de la Constitution de 1946 (Légifrance)",
      url: "https://www.legifrance.gouv.fr/contenu/menu/droit-national-en-vigueur/constitution/preambule-de-la-constitution-du-27-octobre-1946",
      type: "juridique",
      description: "Source du droit de grève et des droits sociaux cités au thème 3.",
    },
  ],
};

export default article;
