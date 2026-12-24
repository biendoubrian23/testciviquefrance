import type { QuestionSource } from '../types';

/** Histoire, géographie et culture. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'Laquelle de ces villes est en France ?', r: ['Paris', 'Londres', 'Berlin', 'Rome'], e: "Paris est la capitale de la France. Londres, Berlin et Rome sont les capitales d'autres pays." },
    { q: 'Quel monument de Paris est une grande tour en fer ?', r: ['La tour Eiffel', "L'Arc de triomphe", 'Notre-Dame', 'Le Panthéon'], e: "La tour Eiffel mesure 330 mètres. C'est le monument français le plus connu dans le monde." },
    { q: 'Sur quel continent se trouve la France métropolitaine ?', r: ["L'Europe", "L'Afrique", "L'Asie", "L'Amérique"], e: "La France métropolitaine est à l'ouest de l'Europe." },
    { q: 'Lequel de ces fleuves coule en France ?', r: ['La Seine', 'Le Nil', 'Le Mississippi', 'Le Danube'], e: 'La Seine traverse Paris. La Loire, la Garonne et le Rhône coulent aussi en France.' },
    { q: 'Que fête-t-on le 1er janvier ?', r: ['Le Nouvel An', 'La fête nationale', 'La fête du Travail', 'La victoire de 1945'], e: "C'est le premier jour de l'année et un jour férié. On se dit « Bonne année ! »." },
    { q: 'En quelle année a commencé la Révolution française ?', r: ['1789', '1914', '1945', '1958'], e: "En 1789, le peuple se révolte contre le roi. C'est le début de la Révolution." },
    { q: 'Quelle mer se trouve au sud de la France ?', r: ['La mer Méditerranée', 'La mer du Nord', 'La mer Noire', 'La mer Rouge'], e: "Nice, Marseille et Montpellier sont près de la mer Méditerranée." },
    { q: 'Quand célèbre-t-on Noël ?', r: ['Le 25 décembre', 'Le 1er janvier', 'Le 31 octobre', 'Le 1er mai'], e: "Le 25 décembre est un jour férié. Beaucoup de familles se retrouvent ce jour-là." },
    { q: 'Quel pain long et doré est célèbre en France ?', r: ['La baguette', 'La pizza', 'La tortilla', 'Le bagel'], e: "Le savoir-faire de la baguette est inscrit au patrimoine de l'UNESCO depuis 2022." },
    { q: 'Qui était Charles de Gaulle ?', r: ['Un président français', 'Un roi de France', 'Un peintre', 'Un chanteur'], e: 'Ce général a dirigé la France libre pendant la guerre. Il a ensuite été président de la République.' },
  ],
  // 2. Les rois et la Révolution
  [
    { q: 'Pourquoi appelle-t-on Louis XIV « le Roi-Soleil » ?', r: ['Le soleil était son symbole', 'Il vivait dans le sud', 'Il avait les cheveux blonds', 'Il aimait les pays chauds'], e: 'Louis XIV voulait montrer que tout le pays tournait autour de lui. Il a été roi pendant 72 ans.' },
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
    { q: 'Quelles lois ont rendu Jules Ferry célèbre ?', r: ["Les lois sur l'école", 'Les lois sur les routes', 'Les lois sur la chasse', 'Les lois sur les prisons'], e: "Avec ces lois, l'école publique est devenue gratuite et laïque, et l'instruction obligatoire pour tous les enfants." },
    { q: "Que s'est-il passé en 1848 dans les colonies françaises ?", r: ["L'esclavage a été aboli", 'Un roi a été couronné', "L'euro a été créé", 'Une guerre mondiale a commencé'], e: "« Aboli » veut dire supprimé. Cette année-là, l'esclavage a pris fin pour toujours dans les colonies françaises." },
    { q: 'Qui a lutté pour l\'abolition de l\'esclavage en France ?', r: ['Victor Schoelcher', 'Gustave Eiffel', 'Napoléon Ier', 'Louis XIV'], e: "Victor Schoelcher a préparé le texte qui a mis fin à l'esclavage. Les esclaves se sont aussi révoltés." },
    { q: 'Quel moyen de transport a changé la France au XIXe siècle ?', r: ['Le train', "L'avion", 'La voiture électrique', 'La fusée'], e: 'Les chemins de fer ont relié les grandes villes. Les personnes et les marchandises voyageaient beaucoup plus vite.' },
    { q: 'Pourquoi Louis Pasteur est-il célèbre ?', r: ['Il a créé un vaccin', 'Il a construit un pont', 'Il a gagné une guerre', 'Il a écrit des chansons'], e: "Louis Pasteur était un savant. Il a créé le vaccin contre la rage." },
    { q: 'Depuis quelle année l\'école publique est-elle gratuite ?', r: ['1881', '1789', '1918', '1958'], e: "L'école publique est gratuite depuis 1881. L'année suivante, elle est devenue laïque et l'instruction obligatoire." },
    { q: 'Qui a écrit le roman « Les Misérables » ?', r: ['Victor Hugo', 'Molière', 'Albert Camus', 'Jean de La Fontaine'], e: "Victor Hugo était un écrivain et un homme politique. Il défendait les pauvres dans ses livres." },
    { q: 'Quel pays a été colonisé par la France au XIXe siècle ?', r: ["L'Algérie", 'Le Brésil', 'Le Japon', 'La Russie'], e: "La France a colonisé une partie de l'Afrique et de l'Asie. L'Algérie est indépendante depuis 1962." },
  ],
  // 4. Les deux guerres mondiales
  [
    { q: 'Quand a eu lieu la Première Guerre mondiale ?', r: ['De 1914 à 1918', 'De 1939 à 1945', 'De 1789 à 1799', 'De 1954 à 1962'], e: "On l'appelle aussi la Grande Guerre. Plus d'un million de soldats français sont morts." },
    { q: 'Le 11 novembre est un jour férié. Que rappelle cette date ?', r: ['La fin de la guerre de 1914-1918', 'La fin de la guerre de 1939-1945', 'La prise de la Bastille', "La fin de l'esclavage"], e: "Le 11 novembre 1918, l'armistice a arrêté les combats de la Première Guerre mondiale." },
    { q: 'Quel pays a perdu la guerre en Europe le 8 mai 1945 ?', r: ["L'Allemagne nazie", 'Le Royaume-Uni', 'Les États-Unis', 'La Pologne'], e: 'Le 8 mai est un jour férié. On fête la victoire et la fin de la Seconde Guerre mondiale en Europe.' },
    { q: 'En quelle année a commencé la Seconde Guerre mondiale ?', r: ['1939', '1905', '1918', '1958'], e: "La Seconde Guerre mondiale a duré de 1939 à 1945." },
    { q: 'De quand date l\'appel à la résistance du général de Gaulle ?', r: ['Du 18 juin 1940', 'Du 14 juillet 1789', 'Du 11 novembre 1918', 'Du 9 mai 1950'], e: "Le général de Gaulle a parlé à la radio, depuis Londres, pour continuer le combat." },
    { q: 'Où a eu lieu le débarquement du 6 juin 1944 ?', r: ['En Normandie', 'En Corse', 'En Alsace', 'En Auvergne'], e: "Des soldats américains, britanniques, canadiens et français sont arrivés par la mer pour libérer la France." },
    { q: "Pendant la Seconde Guerre mondiale, qu'était Auschwitz ?", r: ['Un camp de la mort nazi', 'Un hôpital militaire anglais', 'Une base de la Résistance', 'Une plage du débarquement'], e: "Les nazis y ont tué environ un million de Juifs, dont des dizaines de milliers venus de France. Ce génocide s'appelle la Shoah." },
    { q: 'Qui était une figure de la Résistance française ?', r: ['Jean Moulin', 'Louis XIV', 'Gustave Eiffel', 'Molière'], e: "Jean Moulin a réuni les groupes de résistants. Il est mort en 1943 après son arrestation par les nazis." },
    { q: 'Comment appelait-on les soldats français de la guerre de 1914-1918 ?', r: ['Les poilus', 'Les mousquetaires', 'Les chevaliers', 'Les gladiateurs'], e: "Les poilus vivaient dans les tranchées, dans le froid et la boue." },
    { q: 'Qui dirigeait le régime de Vichy, qui a collaboré avec les nazis ?', r: ['Philippe Pétain', 'Charles de Gaulle', 'Jean Moulin', 'Jules Ferry'], e: "Le régime de Vichy a aidé les nazis à arrêter des Juifs. Après la guerre, Pétain a été condamné." },
  ],
  // 5. La France depuis 1945
  [
    { q: 'Dans quelle République vit-on aujourd\'hui ?', r: ['La Cinquième', 'La Première', 'La Troisième', 'La Dixième'], e: "On écrit aussi « Ve République ». Elle existe depuis 1958." },
    { q: 'En 1958, qui a accepté la Constitution de la Ve République ?', r: ['Les citoyens, par un vote', 'Le roi, par un ordre', 'Les militaires, par la force', 'Les juges, par un procès'], e: "Ce vote s'appelle un référendum. Le général de Gaulle, fondateur de la Ve République, proposait ce nouveau texte." },
    { q: 'Pourquoi l\'année 1958 est-elle importante pour la France ?', r: ['La Ve République commence', "L'euro remplace le franc", 'La Révolution commence', 'La tour Eiffel est construite'], e: "La Constitution de 1958 est toujours celle de la France aujourd'hui." },
    { q: 'En 1944, quel droit les femmes ont-elles obtenu ?', r: ['Le droit de vote', "Le droit d'aller à l'école", 'Le droit de se marier', 'Le droit de travailler'], e: "Les femmes françaises ont voté pour la première fois en 1945." },
    { q: 'Quel ministre a défendu la fin de la peine de mort en 1981 ?', r: ['Robert Badinter', 'Jules Ferry', 'Jean Moulin', 'Gustave Eiffel'], e: "Robert Badinter était ministre de la Justice. Depuis 2025, la France l'honore au Panthéon." },
    { q: 'Quelle organisation pour la paix a été créée en 1945 ?', r: ["L'ONU", 'La FIFA', 'La Croix-Rouge', "L'Union européenne"], e: "L'Organisation des Nations unies réunit presque tous les pays du monde. La France est l'un de ses fondateurs." },
    { q: 'Quel grand système de protection a été créé en France en 1945 ?', r: ['La Sécurité sociale', 'La police nationale', 'Le baccalauréat', 'Le permis de conduire'], e: "La Sécurité sociale aide à payer les soins, les retraites et les allocations familiales." },
    { q: 'Quel continent a été le plus concerné par la décolonisation française ?', r: ["L'Afrique", "L'Europe", "L'Océanie", "L'Amérique"], e: "Après 1945, beaucoup de pays d'Afrique sont devenus indépendants, comme le Sénégal et le Maroc." },
    { q: 'En 1951, qu\'est-ce que six pays d\'Europe ont mis en commun ?', r: ["Le charbon et l'acier", 'Le blé et le lait', "Le vin et l'huile", "L'or et l'argent"], e: "Ce premier accord s'appelait la CECA. Le but était de rendre une nouvelle guerre impossible." },
    { q: 'Depuis quand le président est-il élu directement par tous les Français ?', r: ['Depuis 1962', 'Depuis 1789', 'Depuis 1905', 'Depuis 2002'], e: "Les Français ont choisi cette règle par référendum en 1962." },
  ],
  // 6. La géographie
  [
    { q: 'Comment va-t-on de France en Angleterre en train ?', r: ['Par un tunnel sous la mer', 'Par un très grand pont', 'Par la route des Alpes', "C'est impossible"], e: "Le tunnel sous la Manche existe depuis 1994. La Manche est la mer entre la France et l'Angleterre." },
    { q: 'Quel océan borde la côte ouest de la France ?', r: ["L'océan Atlantique", "L'océan Indien", "L'océan Pacifique", "L'océan Arctique"], e: "Brest, La Rochelle et Biarritz sont au bord de l'océan Atlantique." },
    { q: 'Quelles montagnes sont entre la France et l\'Espagne ?', r: ['Les Pyrénées', 'Les Alpes', 'Les Vosges', 'Le Jura'], e: "Les Pyrénées forment une frontière naturelle entre la France et l'Espagne." },
    { q: 'Dans quelles montagnes se trouve le mont Blanc ?', r: ['Les Alpes', 'Les Pyrénées', 'Les Vosges', 'Le Massif central'], e: "Le mont Blanc est le plus haut sommet des Alpes. Il est près de la frontière avec l'Italie." },
    { q: 'Quel pays a une frontière avec la France au nord-est ?', r: ["L'Allemagne", 'Le Portugal', "L'Espagne", 'La Grèce'], e: "L'Alsace et la Lorraine touchent l'Allemagne." },
    { q: 'Quelle grande ville est un port de la mer Méditerranée ?', r: ['Marseille', 'Toulouse', 'Strasbourg', 'Le Havre'], e: "Marseille est un grand port et la deuxième ville de France." },
    { q: 'Combien d\'habitants y a-t-il en France ?', r: ['Presque 70 millions', 'Environ 10 millions', 'Environ 150 millions', 'Environ 300 millions'], e: "La France a presque 70 millions d'habitants, avec l'outre-mer." },
    { q: 'Dans quelle région se trouve Paris ?', r: ["L'Île-de-France", 'La Bretagne', 'La Normandie', "L'Occitanie"], e: "L'Île-de-France est la région la plus peuplée. Plus de 12 millions de personnes y habitent." },
    { q: 'Quelles sont les trois plus grandes villes de France ?', r: ['Paris, Marseille et Lyon', 'Nice, Brest et Dijon', 'Lille, Metz et Tours', 'Nantes, Reims et Pau'], e: "Ce sont les trois villes avec le plus d'habitants. La plupart des Français vivent en ville ou tout près d'une ville." },
    { q: 'Où se situe la Corse ?', r: ['Dans la mer Méditerranée', 'Dans la mer du Nord', "Dans l'océan Atlantique", 'Dans la Manche'], e: "La Corse est une grande île au sud-est de la France. Ajaccio et Bastia sont ses deux grandes villes." },
  ],
  // 7. L'outre-mer
  [
    { q: 'Que veut dire le mot « outre-mer » ?', r: ["De l'autre côté de la mer", 'Au fond de la mer', 'Au bord de la mer', 'Sans accès à la mer'], e: "La France d'outre-mer, ce sont les territoires français loin de l'Europe, comme la Guadeloupe ou la Polynésie." },
    { q: "Quel volcan très actif se trouve sur l'île de La Réunion ?", r: ['Le Piton de la Fournaise', 'Le mont Blanc', 'Le Vésuve', "L'Etna"], e: "La Réunion est une île française de l'océan Indien, à l'est de Madagascar." },
    { q: 'En Guadeloupe, quelle langue parle-t-on souvent, en plus du français ?', r: ['Le créole', 'Le breton', "L'alsacien", 'Le basque'], e: "La Guadeloupe est un département d'outre-mer. Le français y est la langue officielle, et beaucoup d'habitants parlent aussi créole." },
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
    { q: 'Quelle forme a la grande entrée en verre du musée du Louvre ?', r: ['Une pyramide', 'Un cube', 'Une étoile', 'Une tour ronde'], e: "Le Louvre est un ancien palais des rois, à Paris. La pyramide de verre est l'entrée du musée depuis 1989." },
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
    { q: 'Quelle pièce de théâtre est de Molière ?', r: ["« L'Avare »", '« Les Misérables »', "« L'Étranger »", '« Le Petit Prince »'], e: "Molière écrivait des pièces pour faire rire. « L'Avare » parle d'un homme qui aime trop l'argent." },
    { q: 'Qui a écrit la fable « Le Corbeau et le Renard » ?', r: ['Jean de La Fontaine', 'Émile Zola', 'Albert Camus', 'Victor Hugo'], e: "Les enfants apprennent souvent les fables de La Fontaine à l'école. Chaque histoire donne une leçon." },
    { q: 'Quel était le métier de Charles Aznavour ?', r: ['Chanteur', 'Architecte', 'Médecin', 'Juge'], e: "Né à Paris de parents arméniens, il a chanté « La Bohème ». Édith Piaf, autre grande voix française, l'a aidé à ses débuts." },
    { q: 'Quel peintre est français ?', r: ['Claude Monet', 'Pablo Picasso', 'Léonard de Vinci', 'Vincent van Gogh'], e: "Claude Monet a peint les Nymphéas dans son jardin de Giverny, en Normandie." },
    { q: "Qu'est-ce que « Le Penseur » d'Auguste Rodin ?", r: ['Une statue', 'Un roman', 'Une chanson', 'Un film'], e: 'Rodin était un grand sculpteur français. On peut voir cette statue au musée Rodin, à Paris.' },
    { q: 'Que défendait Simone de Beauvoir dans ses livres ?', r: ["L'égalité entre femmes et hommes", 'Le retour des rois de France', "La fin de l'école publique", 'La chasse dans les forêts'], e: 'Cette écrivaine et philosophe a écrit « Le Deuxième Sexe », un livre connu dans le monde entier.' },
    { q: "Pendant la Seconde Guerre mondiale, qu'a fait l'artiste Joséphine Baker ?", r: ['Elle a aidé la Résistance', 'Elle a aidé les nazis', 'Elle a dirigé un hôpital', 'Elle a écrit la Constitution'], e: 'Née aux États-Unis, elle est devenue française et a lutté contre le racisme. Elle est entrée au Panthéon en 2021.' },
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
    { q: 'Pourquoi le tourisme est-il important pour la France ?', r: ["Il crée beaucoup d'emplois", 'Il remplace tous les impôts', 'Il rend les trains gratuits', 'Il fixe le prix du pain'], e: "La France est l'un des pays les plus visités du monde. Les hôtels, les restaurants et les musées font travailler beaucoup de gens." },
    { q: 'Quelle fête remplit les rues de concerts chaque 21 juin ?', r: ['La Fête de la musique', 'La fête du Travail', 'La Toussaint', 'Le Mardi gras'], e: "La Fête de la musique est née en France. Tout le monde peut jouer dehors, et c'est gratuit." },
  ],
];

export default NIVEAUX;
