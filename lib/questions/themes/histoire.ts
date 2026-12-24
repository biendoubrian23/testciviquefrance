import type { QuestionSource } from '../types';

/** Histoire, géographie et culture. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'Quelle est la capitale de la France ?', r: ['Paris', 'Lyon', 'Marseille', 'Bordeaux'], e: "Paris est la capitale et la plus grande ville de France." },
    { q: 'Quel monument de Paris est une grande tour en fer ?', r: ['La tour Eiffel', "L'Arc de triomphe", 'Notre-Dame', 'Le Panthéon'], e: "La tour Eiffel mesure 330 mètres. C'est le monument français le plus connu dans le monde." },
    { q: 'Sur quel continent se trouve la France métropolitaine ?', r: ["L'Europe", "L'Afrique", "L'Asie", "L'Amérique"], e: "La France métropolitaine est à l'ouest de l'Europe." },
    { q: 'Quel fleuve traverse Paris ?', r: ['La Seine', 'La Loire', 'Le Rhône', 'La Garonne'], e: "La Seine traverse Paris, puis Rouen, et finit dans la Manche." },
    { q: 'Que célèbre-t-on le 14 juillet ?', r: ['La fête nationale', 'La fête du Travail', 'Le Nouvel An', 'La fête des Mères'], e: "Le 14 juillet, il y a un défilé militaire à Paris et des feux d'artifice partout en France." },
    { q: 'En quelle année a commencé la Révolution française ?', r: ['1789', '1914', '1945', '1958'], e: "En 1789, le peuple se révolte contre le roi. C'est le début de la Révolution." },
    { q: 'Quelle mer se trouve au sud de la France ?', r: ['La mer Méditerranée', 'La mer du Nord', 'La mer Noire', 'La mer Rouge'], e: "Nice, Marseille et Montpellier sont près de la mer Méditerranée." },
    { q: 'Quand célèbre-t-on Noël ?', r: ['Le 25 décembre', 'Le 1er janvier', 'Le 31 octobre', 'Le 1er mai'], e: "Le 25 décembre est un jour férié. Beaucoup de familles se retrouvent ce jour-là." },
    { q: 'Qu\'est-ce que le Louvre ?', r: ['Un musée', 'Un stade', 'Une gare', 'Un hôpital'], e: "Le Louvre, à Paris, est l'un des plus grands musées du monde." },
    { q: 'Qui était Napoléon Ier ?', r: ['Un empereur', 'Un peintre', 'Un chanteur', 'Un médecin'], e: "Napoléon Ier était un général. Il est devenu empereur des Français." },
  ],
  // 2. Les rois et la Révolution
  [
    { q: 'Quel était le surnom de Louis XIV ?', r: ['Le Roi-Soleil', 'Le Petit Prince', 'Le Vert Galant', 'Le Bien-Aimé'], e: "Louis XIV a choisi le soleil comme symbole. Il a été roi pendant 72 ans." },
    { q: 'Quel château Louis XIV a-t-il fait agrandir pour y vivre ?', r: ['Versailles', 'Carcassonne', 'Le château d\'If', 'Le Mont-Saint-Michel'], e: "Louis XIV a installé la cour et le gouvernement au château de Versailles, près de Paris." },
    { q: 'Quel roi a été exécuté pendant la Révolution française ?', r: ['Louis XVI', 'Louis XIV', 'Henri IV', 'François Ier'], e: "Louis XVI était le roi au moment de la Révolution. Il a été guillotiné à Paris." },
    { q: 'Quel bâtiment le peuple de Paris a-t-il pris le 14 juillet 1789 ?', r: ['La Bastille', 'Le Louvre', 'Notre-Dame', 'Le palais de l\'Élysée'], e: "La Bastille était une prison du roi. Sa prise est devenue le symbole de la Révolution." },
    { q: 'Que dit la Déclaration des droits de l\'homme et du citoyen de 1789 ?', r: ['Les hommes naissent libres et égaux', 'Le roi décide seul de tout', "Les nobles ne paient pas d'impôts", 'La religion du roi est obligatoire'], e: "« Les hommes naissent et demeurent libres et égaux en droits. » C'est le début de son premier article." },
    { q: 'Quel régime a remplacé la monarchie en 1792 ?', r: ['La République', "L'Empire", 'La dictature', 'Le duché'], e: "La Première République est née en 1792, pendant la Révolution." },
    { q: 'Contre qui Jeanne d\'Arc a-t-elle combattu ?', r: ['Les Anglais', 'Les Romains', 'Les Espagnols', 'Les Russes'], e: "Jeanne d'Arc a aidé le roi de France pendant la guerre de Cent Ans, au Moyen Âge." },
    { q: 'Comment s\'appelait la France au temps des Romains ?', r: ['La Gaule', 'La Bretagne', 'La Prusse', 'La Normandie'], e: "Les habitants s'appelaient les Gaulois. Le chef gaulois Vercingétorix a combattu les Romains." },
    { q: 'Avant la Révolution, qui dirigeait la France ?', r: ['Un roi', 'Un président', 'Un empereur', 'Un Premier ministre'], e: "Pendant des siècles, la France était une monarchie, dirigée par un roi." },
    { q: 'Qui était la reine de France au début de la Révolution ?', r: ['Marie-Antoinette', "Jeanne d'Arc", 'Catherine de Médicis', 'Marie Curie'], e: "Marie-Antoinette était la femme du roi Louis XVI. Elle a aussi été guillotinée." },
  ],
  // 3. Le XIXe siècle
  [
    { q: 'En quelle année Napoléon Ier est-il devenu empereur ?', r: ['1804', '1789', '1905', '1958'], e: "Napoléon a été couronné à Notre-Dame de Paris, en décembre 1804." },
    { q: 'Quel grand recueil de lois Napoléon Ier a-t-il créé ?', r: ['Le Code civil', 'Le Code de la route', 'Le Code du travail', "Le Code de l'environnement"], e: "Le Code civil parle de la famille, du mariage et de la propriété. Il existe toujours." },
    { q: 'Qui a rendu l\'école gratuite, laïque et obligatoire ?', r: ['Jules Ferry', 'Victor Hugo', 'Louis XVI', 'Charles de Gaulle'], e: "Jules Ferry était ministre. Ses lois ont permis à tous les enfants d'aller à l'école." },
    { q: 'En quelle année l\'esclavage a-t-il été aboli définitivement en France ?', r: ['1848', '1914', '1945', '1981'], e: "L'esclavage a été supprimé pour toujours en 1848, dans toutes les colonies françaises." },
    { q: 'Qui a lutté pour l\'abolition de l\'esclavage en France ?', r: ['Victor Schoelcher', 'Gustave Eiffel', 'Napoléon Ier', 'Louis XIV'], e: "Victor Schoelcher a préparé le texte qui a mis fin à l'esclavage. Les esclaves se sont aussi révoltés." },
    { q: 'Pour quel événement la tour Eiffel a-t-elle été construite ?', r: ['Une Exposition universelle', 'Des Jeux olympiques', "Le mariage d'un roi", "La fin d'une guerre"], e: "La tour a été construite par l'entreprise de Gustave Eiffel, 100 ans après la Révolution." },
    { q: 'Pourquoi Louis Pasteur est-il célèbre ?', r: ['Il a créé un vaccin', 'Il a construit un pont', 'Il a gagné une guerre', 'Il a écrit des chansons'], e: "Louis Pasteur était un savant. Il a créé le vaccin contre la rage." },
    { q: 'Depuis quelle année l\'école publique est-elle gratuite ?', r: ['1881', '1789', '1918', '1958'], e: "L'école publique est gratuite depuis 1881. L'année suivante, elle est devenue laïque et l'instruction obligatoire." },
    { q: 'Qui a écrit le roman « Les Misérables » ?', r: ['Victor Hugo', 'Molière', 'Albert Camus', 'Jean de La Fontaine'], e: "Victor Hugo était un écrivain et un homme politique. Il défendait les pauvres dans ses livres." },
    { q: 'Quel pays a été colonisé par la France au XIXe siècle ?', r: ["L'Algérie", 'Le Brésil', 'Le Japon', 'La Russie'], e: "La France a colonisé une partie de l'Afrique et de l'Asie. L'Algérie est indépendante depuis 1962." },
  ],
  // 4. Les deux guerres mondiales
  [
    { q: 'Quand a eu lieu la Première Guerre mondiale ?', r: ['De 1914 à 1918', 'De 1939 à 1945', 'De 1789 à 1799', 'De 1954 à 1962'], e: "On l'appelle aussi la Grande Guerre. Plus d'un million de soldats français sont morts." },
    { q: 'Le 11 novembre est un jour férié. Que rappelle cette date ?', r: ['La fin de la guerre de 1914-1918', 'La fin de la guerre de 1939-1945', 'La prise de la Bastille', "La fin de l'esclavage"], e: "Le 11 novembre 1918, l'armistice a arrêté les combats de la Première Guerre mondiale." },
    { q: 'Que fête-t-on le 8 mai ?', r: ['La victoire de 1945', "L'armistice de 1918", 'La fête du Travail', 'La fête nationale'], e: "Le 8 mai 1945, l'Allemagne nazie a perdu la guerre en Europe." },
    { q: 'En quelle année a commencé la Seconde Guerre mondiale ?', r: ['1939', '1905', '1918', '1958'], e: "La Seconde Guerre mondiale a duré de 1939 à 1945." },
    { q: 'De quand date l\'appel à la résistance du général de Gaulle ?', r: ['Du 18 juin 1940', 'Du 14 juillet 1789', 'Du 11 novembre 1918', 'Du 9 mai 1950'], e: "Le général de Gaulle a parlé à la radio, depuis Londres, pour continuer le combat." },
    { q: 'Où a eu lieu le débarquement du 6 juin 1944 ?', r: ['En Normandie', 'En Corse', 'En Alsace', 'En Auvergne'], e: "Des soldats américains, britanniques, canadiens et français sont arrivés par la mer pour libérer la France." },
    { q: 'Qu\'est-ce que la Shoah ?', r: ['Le génocide des Juifs par les nazis', 'Une victoire de Napoléon en Europe', 'Un traité de paix entre deux pays', "La libération de Paris en 1944"], e: "Pendant la Seconde Guerre mondiale, les nazis ont tué environ six millions de Juifs en Europe." },
    { q: 'Qui était une figure de la Résistance française ?', r: ['Jean Moulin', 'Louis XIV', 'Gustave Eiffel', 'Molière'], e: "Jean Moulin a réuni les groupes de résistants. Il est mort en 1943 après son arrestation par les nazis." },
    { q: 'Comment appelait-on les soldats français de la guerre de 1914-1918 ?', r: ['Les poilus', 'Les mousquetaires', 'Les chevaliers', 'Les gladiateurs'], e: "Les poilus vivaient dans les tranchées, dans le froid et la boue." },
    { q: 'Qui dirigeait le régime de Vichy, qui a collaboré avec les nazis ?', r: ['Philippe Pétain', 'Charles de Gaulle', 'Jean Moulin', 'Jules Ferry'], e: "Le régime de Vichy a aidé les nazis à arrêter des Juifs. Après la guerre, Pétain a été condamné." },
  ],
  // 5. La France depuis 1945
  [
    { q: 'Dans quelle République vit-on aujourd\'hui ?', r: ['La Cinquième', 'La Première', 'La Troisième', 'La Dixième'], e: "On écrit aussi « Ve République ». Elle existe depuis 1958." },
    { q: 'Qui a fondé la Ve République ?', r: ['Charles de Gaulle', 'Napoléon Ier', 'François Mitterrand', 'Jules Ferry'], e: "Le général de Gaulle a proposé une nouvelle Constitution, et les Français l'ont acceptée par un vote." },
    { q: 'Pourquoi l\'année 1958 est-elle importante pour la France ?', r: ['La Ve République commence', "L'euro remplace le franc", 'La Révolution commence', 'La tour Eiffel est construite'], e: "La Constitution de 1958 est toujours celle de la France aujourd'hui." },
    { q: 'En 1944, quel droit les femmes ont-elles obtenu ?', r: ['Le droit de vote', "Le droit d'aller à l'école", 'Le droit de se marier', 'Le droit de travailler'], e: "Les femmes françaises ont voté pour la première fois en 1945." },
    { q: 'Quelle peine a été supprimée en 1981 ?', r: ['La peine de mort', "L'amende", 'La prison', 'Le retrait du permis'], e: "Robert Badinter, ministre de la Justice, a défendu l'abolition de la peine de mort." },
    { q: 'Quelle organisation pour la paix a été créée en 1945 ?', r: ["L'ONU", 'La FIFA', 'La Croix-Rouge', "L'Union européenne"], e: "L'Organisation des Nations unies réunit presque tous les pays du monde. La France est l'un de ses fondateurs." },
    { q: 'Quel grand système de protection a été créé en France en 1945 ?', r: ['La Sécurité sociale', 'La police nationale', 'Le baccalauréat', 'Le permis de conduire'], e: "La Sécurité sociale aide à payer les soins, les retraites et les allocations familiales." },
    { q: 'Quel continent a été le plus concerné par la décolonisation française ?', r: ["L'Afrique", "L'Europe", "L'Océanie", "L'Amérique"], e: "Après 1945, beaucoup de pays d'Afrique sont devenus indépendants, comme le Sénégal et le Maroc." },
    { q: 'En 1951, qu\'est-ce que six pays d\'Europe ont mis en commun ?', r: ["Le charbon et l'acier", 'Le blé et le lait', "Le vin et l'huile", "L'or et l'argent"], e: "Ce premier accord s'appelait la CECA. Le but était de rendre une nouvelle guerre impossible." },
    { q: 'Depuis quand le président est-il élu directement par tous les Français ?', r: ['Depuis 1962', 'Depuis 1789', 'Depuis 1905', 'Depuis 2002'], e: "Les Français ont choisi cette règle par référendum en 1962." },
  ],
  // 6. La géographie
  [
    { q: 'Quelle mer se situe entre la France et l\'Angleterre ?', r: ['La Manche', 'La mer Baltique', 'La mer Méditerranée', 'La mer Noire'], e: "Un tunnel sous la Manche relie la France et l'Angleterre en train." },
    { q: 'Quel océan borde la côte ouest de la France ?', r: ["L'océan Atlantique", "L'océan Indien", "L'océan Pacifique", "L'océan Arctique"], e: "Brest, La Rochelle et Biarritz sont au bord de l'océan Atlantique." },
    { q: 'Quelles montagnes sont entre la France et l\'Espagne ?', r: ['Les Pyrénées', 'Les Alpes', 'Les Vosges', 'Le Jura'], e: "Les Pyrénées forment une frontière naturelle entre la France et l'Espagne." },
    { q: 'Dans quelles montagnes se trouve le mont Blanc ?', r: ['Les Alpes', 'Les Pyrénées', 'Les Vosges', 'Le Massif central'], e: "Le mont Blanc est le plus haut sommet des Alpes. Il est près de la frontière avec l'Italie." },
    { q: 'Quel pays a une frontière avec la France au nord-est ?', r: ["L'Allemagne", 'Le Portugal', "L'Espagne", 'La Grèce'], e: "L'Alsace et la Lorraine touchent l'Allemagne." },
    { q: 'Quelle grande ville est un port de la mer Méditerranée ?', r: ['Marseille', 'Toulouse', 'Strasbourg', 'Le Havre'], e: "Marseille est un grand port et la deuxième ville de France." },
    { q: 'Combien d\'habitants y a-t-il en France ?', r: ['Presque 70 millions', 'Environ 10 millions', 'Environ 150 millions', 'Environ 300 millions'], e: "La France a presque 70 millions d'habitants, avec l'outre-mer." },
    { q: 'Quelle région est la plus peuplée ?', r: ["L'Île-de-France", 'La Bretagne', 'La Corse', 'La Normandie'], e: "L'Île-de-France est la région de Paris. Plus de 12 millions de personnes y habitent." },
    { q: 'Où habite la majorité des Français ?', r: ['Dans les villes', 'À la montagne', 'Sur des îles', 'Dans des fermes'], e: "La plupart des habitants vivent en ville ou tout près d'une ville." },
    { q: 'Où se situe la Corse ?', r: ['Dans la mer Méditerranée', 'Dans la mer du Nord', "Dans l'océan Atlantique", 'Dans la Manche'], e: "La Corse est une grande île au sud-est de la France. Ajaccio et Bastia sont ses deux grandes villes." },
  ],
  // 7. L'outre-mer
  [
    { q: 'Qu\'est-ce que la France d\'outre-mer ?', r: ["Des territoires français hors d'Europe", 'Les plages du sud de la France', 'Les pays voisins de la France', "Les Français qui vivent à l'étranger"], e: "Ces territoires sont surtout en Amérique, dans l'océan Indien et dans l'océan Pacifique." },
    { q: 'Quelle île française se trouve dans l\'océan Indien ?', r: ['La Réunion', 'La Martinique', 'La Corse', 'La Guadeloupe'], e: "La Réunion est à l'est de Madagascar. Elle a un volcan très actif, le Piton de la Fournaise." },
    { q: 'Quelle île est un département d\'outre-mer français ?', r: ['La Guadeloupe', 'Madagascar', 'Cuba', 'La Sicile'], e: "La Guadeloupe est une île des Antilles. Elle est à la fois un département et une région." },
    { q: 'Dans quelle mer se trouve la Martinique ?', r: ['La mer des Caraïbes', 'La mer Méditerranée', 'La mer du Nord', 'La mer Rouge'], e: "La Martinique et la Guadeloupe font partie des Antilles, près de l'Amérique." },
    { q: 'Où se trouve la Guyane française ?', r: ['En Amérique du Sud', 'En Afrique', 'En Asie', 'En Océanie'], e: "La Guyane est à côté du Brésil. Une grande forêt, l'Amazonie, couvre presque tout le territoire." },
    { q: 'De quel territoire français partent les fusées Ariane ?', r: ['De la Guyane', 'De la Corse', 'De la Martinique', 'De Mayotte'], e: "Les fusées européennes partent de Kourou, en Guyane." },
    { q: 'Combien y a-t-il de départements d\'outre-mer ?', r: ['Cinq', 'Deux', 'Douze', 'Vingt'], e: "Ce sont la Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte." },
    { q: 'De quel territoire français Tahiti fait-elle partie ?', r: ['La Polynésie française', 'La Guyane', 'La Guadeloupe', 'Saint-Pierre-et-Miquelon'], e: "La Polynésie française est un groupe d'îles dans l'océan Pacifique." },
    { q: 'Avec quelle monnaie paie-t-on à La Réunion ?', r: ["L'euro", 'Le dollar', 'La roupie', 'Le rand'], e: "La Réunion est un département français. On y utilise l'euro, comme à Paris." },
    { q: 'Où se trouve Mayotte ?', r: ['Près de Madagascar', 'Près du Canada', "Près de l'Australie", "Près de l'Irlande"], e: "Mayotte est une petite île de l'océan Indien, entre Madagascar et l'Afrique." },
  ],
  // 8. Les monuments et les musées
  [
    { q: 'Dans quel musée peut-on voir la Joconde ?', r: ['Au Louvre', "Au musée d'Orsay", 'Au Centre Pompidou', 'Au musée Rodin'], e: "La Joconde est un tableau de Léonard de Vinci, un peintre italien venu en France." },
    { q: 'Quelle cathédrale célèbre a brûlé en partie en 2019 ?', r: ['Notre-Dame de Paris', 'La cathédrale de Reims', 'La cathédrale de Chartres', 'La cathédrale de Strasbourg'], e: "Après cinq ans de travaux, Notre-Dame a rouvert ses portes en décembre 2024." },
    { q: 'Où se trouve la tombe du Soldat inconnu ?', r: ["Sous l'Arc de triomphe", 'Sous la tour Eiffel', 'Au musée du Louvre', 'Au château de Versailles'], e: "Cette tombe rend hommage aux soldats morts pour la France. Une flamme y brûle jour et nuit." },
    { q: 'Où se trouve le château de Versailles ?', r: ['Près de Paris', 'Près de Nice', 'En Bretagne', 'En Corse'], e: "Versailles est à une vingtaine de kilomètres de Paris. Des millions de personnes le visitent chaque année." },
    { q: 'Qu\'est-ce que le Mont-Saint-Michel ?', r: ['Une abbaye sur un rocher', 'Une montagne des Alpes', 'Un stade de football', 'Un musée de Paris'], e: "Le Mont-Saint-Michel est en Normandie. À marée haute, la mer l'entoure." },
    { q: 'Que se passe-t-il en septembre pendant les Journées du patrimoine ?', r: ['On visite beaucoup de lieux gratuitement', 'Tous les magasins ferment deux jours', 'Les élèves ont une semaine de vacances', 'Les citoyens élisent leur maire'], e: "Des monuments et des palais officiels, comme l'Élysée, ouvrent leurs portes au public." },
    { q: 'Qui est honoré au Panthéon, à Paris ?', r: ['De grandes figures de la France', 'Les gagnants du Tour de France', 'Les empereurs romains', 'Les actrices de cinéma'], e: "Victor Hugo, Marie Curie, Simone Veil et Joséphine Baker sont honorés au Panthéon." },
    { q: 'Qui a construit le pont du Gard ?', r: ['Les Romains', 'Les Anglais', 'Napoléon Ier', 'Gustave Eiffel'], e: "Ce pont a environ 2 000 ans. Il portait l'eau jusqu'à la ville de Nîmes." },
    { q: 'Que peut-on voir au musée d\'Orsay, à Paris ?', r: ['Des tableaux du XIXe siècle', 'Des fusées et des avions', 'Des animaux vivants', 'Des voitures de course'], e: "Le musée d'Orsay est une ancienne gare. On y voit des tableaux de Monet, Renoir et Cézanne." },
    { q: 'Quel fleuve est connu pour les châteaux des rois de France ?', r: ['La Loire', 'Le Rhin', 'Le Rhône', 'La Garonne'], e: "Les châteaux de la Loire les plus connus sont Chambord, Chenonceau et Amboise." },
  ],
  // 9. Les artistes et les écrivains
  [
    { q: 'Qui était Molière ?', r: ['Un auteur de théâtre', 'Un roi de France', 'Un général', 'Un peintre'], e: "Molière a écrit des pièces drôles, comme « L'Avare ». On dit que le français est « la langue de Molière »." },
    { q: 'Qui a écrit la fable « Le Corbeau et le Renard » ?', r: ['Jean de La Fontaine', 'Émile Zola', 'Albert Camus', 'Victor Hugo'], e: "Les enfants apprennent souvent les fables de La Fontaine à l'école. Chaque histoire donne une leçon." },
    { q: 'Qui était une chanteuse française célèbre ?', r: ['Édith Piaf', 'Marie Curie', 'Simone Veil', "Jeanne d'Arc"], e: "Édith Piaf a chanté « La Vie en rose » et « Non, je ne regrette rien »." },
    { q: 'Quel peintre est français ?', r: ['Claude Monet', 'Pablo Picasso', 'Léonard de Vinci', 'Vincent van Gogh'], e: "Claude Monet a peint les Nymphéas dans son jardin de Giverny, en Normandie." },
    { q: 'Qui était Auguste Rodin ?', r: ['Un sculpteur', 'Un chanteur', 'Un écrivain', 'Un explorateur'], e: "Rodin a créé la célèbre statue « Le Penseur »." },
    { q: 'Qui était Simone de Beauvoir ?', r: ['Une écrivaine féministe', 'Une reine de France', "Une chanteuse d'opéra", 'Une championne de tennis'], e: "Simone de Beauvoir a défendu l'égalité entre les femmes et les hommes dans ses livres." },
    { q: 'Qui était Joséphine Baker ?', r: ['Une artiste et une résistante', 'Une femme médecin et ministre', 'Une reine venue d\'Autriche', 'Une scientifique et une juge'], e: "Née aux États-Unis, elle est devenue française. Elle a aidé la Résistance et lutté contre le racisme." },
    { q: 'Que faisait Paul Cézanne ?', r: ['De la peinture', 'Du cinéma', 'De la danse', 'De la politique'], e: "Paul Cézanne a peint de nombreuses fois une montagne de Provence, la Sainte-Victoire." },
    { q: 'Qui a écrit le roman « L\'Étranger » ?', r: ['Albert Camus', 'Molière', 'Charles Baudelaire', 'Jean de La Fontaine'], e: "Albert Camus est né en Algérie. Il a reçu le prix Nobel de littérature." },
    { q: 'Qui était un célèbre musicien français ?', r: ['Maurice Ravel', 'Mozart', 'Beethoven', 'Vivaldi'], e: "Maurice Ravel a écrit le « Boléro », une musique connue dans le monde entier." },
  ],
  // 10. Révision finale
  [
    { q: 'Combien y a-t-il eu de républiques en France ?', r: ['Cinq', 'Deux', 'Huit', 'Dix'], e: "La Première République date de 1792. La Cinquième a commencé en 1958." },
    { q: 'Sous quel président la peine de mort a-t-elle été abolie ?', r: ['François Mitterrand', 'Charles de Gaulle', 'Georges Pompidou', 'Jacques Chirac'], e: "François Mitterrand a été élu en 1981. La peine de mort a été abolie la même année." },
    { q: 'Quel est le plus long fleuve de France ?', r: ['La Loire', 'La Seine', 'La Garonne', 'La Somme'], e: "La Loire mesure environ 1 000 kilomètres. Elle finit dans l'océan Atlantique." },
    { q: 'Quel surnom donne-t-on à la France métropolitaine ?', r: ["L'Hexagone", 'Le Triangle', 'La Botte', 'Le Grand Carré'], e: "Sur une carte, la France a une forme à six côtés, comme un hexagone." },
    { q: 'Pourquoi étudie-t-on la Shoah à l\'école ?', r: ['Pour ne pas oublier ce crime', 'Pour apprendre une langue', 'Pour préparer un métier', 'Pour gagner un concours'], e: "Connaître cette histoire aide à lutter contre l'antisémitisme et le racisme." },
    { q: 'Qui a été le premier président de la Ve République ?', r: ['Charles de Gaulle', 'Jacques Chirac', 'Philippe Pétain', 'François Mitterrand'], e: "Le général de Gaulle a été président de 1959 à 1969." },
    { q: 'Qui était George Sand ?', r: ['Une écrivaine française', 'Un président français', 'Un général américain', 'Un peintre anglais'], e: "George Sand était une femme. Elle a pris un nom d'homme pour publier ses livres." },
    { q: 'Où vivent la plupart des personnes qui parlent français ?', r: ['En Afrique', 'En Asie', 'En Océanie', 'En Amérique du Sud'], e: "Le français est l'une des langues les plus parlées du monde, et surtout en Afrique." },
    { q: 'Parmi ces pays, lequel attire le plus de visiteurs chaque année ?', r: ['La France', 'Le Canada', 'La Suisse', 'La Norvège'], e: "La France est l'un des pays les plus visités du monde. Le tourisme donne du travail à beaucoup de gens." },
    { q: 'Quelle fête remplit les rues de concerts chaque 21 juin ?', r: ['La Fête de la musique', 'La fête du Travail', 'La Toussaint', 'Le Mardi gras'], e: "La Fête de la musique est née en France. Tout le monde peut jouer dehors, et c'est gratuit." },
  ],
];

export default NIVEAUX;
