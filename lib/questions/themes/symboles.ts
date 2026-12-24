import type { QuestionSource } from '../types';

/** Symboles de la République : ce qu'on voit et ce qu'on entend. 10 niveaux de 10 questions, la bonne réponse toujours en premier. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'Quel pays a un drapeau bleu, blanc, rouge ?', r: ['La France', "L'Italie", "L'Allemagne", 'Le Brésil'], e: 'Le drapeau français a trois bandes : bleue, blanche et rouge.' },
    { q: "Comment s'appelle l'hymne national de la France ?", r: ['La Marseillaise', 'La Parisienne', "L'Ode à la joie", 'La Vie en rose'], e: 'La Marseillaise est le chant officiel de la France.' },
    { q: 'Quelle est la date de la fête nationale française ?', r: ['Le 14 juillet', 'Le 1er mai', 'Le 11 novembre', 'Le 25 décembre'], e: "Le 14 juillet, il y a un grand défilé à Paris et des feux d'artifice partout en France." },
    { q: '« Cocorico ! » est le cri de quel animal, symbole de la France ?', r: ['Le coq', 'Le chien', 'Le chat', 'Le canard'], e: 'On voit le coq sur les maillots des équipes de France. On dit parfois « Cocorico ! » quand la France gagne.' },
    { q: 'Quelle femme représente la République française ?', r: ['Marianne', "Jeanne d'Arc", 'Marie Curie', 'Édith Piaf'], e: 'On voit Marianne dans les mairies et sur les timbres.' },
    { q: 'Quels mots peut-on lire sur beaucoup de mairies ?', r: ['Liberté, Égalité, Fraternité', 'Travail, Honneur, Famille', 'Un pour tous, tous pour un', 'La loi, le roi, la foi'], e: "C'est la devise de la République française." },
    { q: 'Quel monument de Paris est connu dans le monde entier ?', r: ['La tour Eiffel', 'La tour de Pise', 'Big Ben', 'Le Colisée'], e: "La tour Eiffel est l'image de la France la plus connue à l'étranger." },
    { q: 'Que veulent dire les lettres « RF » sur les bâtiments officiels ?', r: ['République française', 'Région de France', 'Royaume de France', 'Route fermée'], e: 'On voit « RF » sur des mairies, des écoles et des documents officiels.' },
    { q: 'Où voit-on souvent le drapeau français ?', r: ['Devant les mairies', 'Devant les garages', 'Devant les pharmacies', 'Devant les boulangeries'], e: 'Le drapeau est sur les bâtiments publics : mairies, écoles, préfectures.' },
    { q: 'Quel symbole de la France a trois couleurs ?', r: ['Le drapeau', 'La tour Eiffel', 'Le coq', "L'hymne"], e: 'On dit que le drapeau français est « tricolore » : il a trois couleurs.' },
  ],
  // 2. Le drapeau
  [
    { q: 'Que veut dire « le drapeau tricolore » ?', r: ['Il a trois couleurs', 'Il a trois étoiles', 'Il a trois côtés', 'Il a trois cents ans'], e: '« Tri » veut dire trois. « Tricolore » veut dire : de trois couleurs.' },
    { q: 'Quelle couleur est au milieu du drapeau français ?', r: ['Le blanc', 'Le bleu', 'Le rouge', 'Le jaune'], e: "L'ordre est toujours le même : bleu, blanc, rouge." },
    { q: 'Sur le drapeau français, quelle couleur est à côté du mât ?', r: ['Le bleu', 'Le blanc', 'Le rouge', 'Le vert'], e: "Le bleu est du côté du mât, à gauche. Le rouge est de l'autre côté." },
    { q: 'Comment sont les bandes du drapeau français ?', r: ["Debout, l'une à côté de l'autre", "Couchées, l'une sur l'autre", 'En forme de croix', 'En forme de cercle'], e: 'Les trois bandes sont verticales et ont la même taille.' },
    { q: 'Avant la Révolution, le blanc était la couleur :', r: ['Du roi', 'Des marchands', 'Des paysans', 'De la ville de Paris'], e: 'Le blanc du roi est entre le bleu et le rouge de Paris : le roi et le peuple ensemble.' },
    { q: 'Le bleu et le rouge du drapeau sont les couleurs de quelle ville ?', r: ['Paris', 'Marseille', 'Lyon', 'Strasbourg'], e: 'Le bleu et le rouge sont les couleurs de Paris depuis longtemps.' },
    { q: 'À quelle époque est né le drapeau bleu, blanc, rouge ?', r: ['Pendant la Révolution française', 'Pendant la Seconde Guerre mondiale', 'Au temps des Romains', 'Au temps de Louis XIV'], e: 'Les trois couleurs sont réunies en 1789, au début de la Révolution.' },
    { q: 'Un homme brûle un drapeau français en public. Que dit la loi ?', r: ["C'est interdit", "C'est une tradition", "C'est permis aux adultes", "C'est permis le 14 juillet"], e: 'Le drapeau est un symbole de la République. La loi punit une personne qui le détruit en public.' },
    { q: 'Après un grand malheur, le drapeau est placé plus bas sur le mât. Pourquoi ?', r: ['En signe de deuil', 'Pour le nettoyer', 'À cause du vent', 'Pour annoncer une fête'], e: 'On dit que les drapeaux sont « en berne ». La France rend hommage aux victimes.' },
    { q: 'Quel drapeau voit-on souvent à côté du drapeau français sur les mairies ?', r: ['Le drapeau européen', 'Le drapeau américain', 'Le drapeau olympique', 'Le drapeau anglais'], e: "La France est membre de l'Union européenne. Son drapeau est bleu avec douze étoiles jaunes." },
  ],
  // 3. La Marseillaise
  [
    { q: "Qu'est-ce que la Marseillaise ?", r: ["L'hymne de la France", 'Un plat du sud de la France', 'Un journal de Marseille', 'Une danse de mariage'], e: "Un hymne est le chant officiel d'un pays." },
    { q: 'Qui a écrit la Marseillaise ?', r: ['Rouget de Lisle', 'Victor Hugo', 'Molière', 'Napoléon Ier'], e: "Rouget de Lisle était un officier de l'armée française. Il a écrit ce chant à Strasbourg." },
    { q: 'Quand la Marseillaise a-t-elle été écrite ?', r: ['Pendant la Révolution', 'Pendant le Moyen Âge', 'Après la guerre de 1945', "Après l'an 2000"], e: 'Elle a été écrite en 1792, quand la France était en guerre.' },
    { q: 'Complétez la Marseillaise : « Aux armes, […] ! Formez vos bataillons »', r: ['citoyens', 'soldats', 'Français', 'mes amis'], e: 'Le refrain commence par : « Aux armes, citoyens ! »' },
    { q: 'Complétez la Marseillaise : « Allons enfants de la patrie, […] »', r: ['Le jour de gloire est arrivé', 'Le soleil vient de se lever', 'La guerre est enfin finie', 'Le roi est de retour ici'], e: 'Ce sont les premiers mots de la Marseillaise.' },
    { q: "Pourquoi l'hymne s'appelle-t-il « La Marseillaise » ?", r: ["Des soldats de Marseille l'ont chanté", 'Il raconte une fête à Marseille', 'Son auteur est né à Marseille', 'Il parle du port de Marseille'], e: "Des hommes venus de Marseille l'ont chanté en arrivant à Paris, en 1792." },
    { q: 'Quand entend-on souvent la Marseillaise ?', r: ["Avant un match de l'équipe de France", 'Avant un film au cinéma', 'Quand un train part de la gare', 'Quand un magasin ouvre le matin'], e: 'On la chante aussi le 14 juillet et dans les cérémonies officielles.' },
    { q: 'Au début, à quoi servait la Marseillaise ?', r: ['À donner du courage aux soldats', 'À fêter la naissance du roi', 'À faire danser les villages', 'À endormir les enfants'], e: "C'était un chant de guerre pour les soldats qui défendaient la France." },
    { q: 'Dans une cérémonie, que fait-on en général pendant la Marseillaise ?', r: ['On se lève', "On s'assoit", 'On quitte la salle', 'On téléphone'], e: 'Se lever et rester calme est une marque de respect.' },
    { q: 'Où les enfants apprennent-ils la Marseillaise en France ?', r: ["À l'école", 'À la poste', "À l'hôpital", 'À la banque'], e: "L'hymne fait partie du programme de l'école, comme les autres symboles de la République." },
  ],
  // 4. Marianne
  [
    { q: 'Quelles idées Marianne représente-t-elle ?', r: ['La République et la liberté', 'La beauté et la richesse', 'La famille et la maison', 'La guerre et la victoire'], e: 'Marianne est une femme imaginaire. Son visage est celui de la République française.' },
    { q: 'Que porte souvent Marianne sur la tête ?', r: ['Un bonnet rouge', "Un chapeau de paille", 'Un casque de soldat', 'Un chapeau noir'], e: "Ce bonnet s'appelle le bonnet phrygien. Les révolutionnaires le portaient." },
    { q: 'Que représente le bonnet de Marianne ?', r: ['La liberté', 'La richesse', 'La religion', 'Le travail'], e: "Dans l'Antiquité, les esclaves devenus libres portaient ce type de bonnet." },
    { q: 'Dans quel bâtiment public trouve-t-on une statue de Marianne ?', r: ['À la mairie', 'À la gare', 'À la piscine', "À l'aéroport"], e: 'Dans la salle des mariages, on voit souvent un buste de Marianne : la tête et les épaules.' },
    { q: 'Pour envoyer une lettre, sur quel petit objet voit-on Marianne ?', r: ['Le timbre', 'Le stylo', 'La règle', 'Le cahier'], e: 'Les timbres courants montrent le visage de Marianne.' },
    { q: 'Marianne a-t-elle vraiment existé ?', r: ["Non, c'est un personnage inventé", "Oui, c'était une reine", "Oui, c'était une ministre", "Oui, c'était une résistante"], e: "Marianne n'est pas une vraie personne. C'est une image de la République." },
    { q: 'À quelle époque Marianne est-elle apparue ?', r: ['Pendant la Révolution française', 'Pendant la Première Guerre mondiale', 'Pendant le règne de Louis XIV', "Au moment de la création de l'euro"], e: "La République avait besoin d'une image pour remplacer celle du roi." },
    { q: 'Sur quel document peut-on voir Marianne ?', r: ["La carte d'identité", 'Le ticket de caisse', 'Le ticket de cinéma', 'La carte de fidélité'], e: "Marianne est aussi sur beaucoup de papiers de l'administration, comme la déclaration d'impôts." },
    { q: 'Pourquoi a-t-on choisi le prénom « Marianne » ?', r: ["C'était un prénom très courant", "C'était le prénom de la reine", "C'était le nom d'un village", "C'était le nom d'un bateau"], e: 'Avec un prénom du peuple, on montre que la République est celle de tout le monde.' },
    { q: "En haut d'une lettre, vous voyez Marianne en bleu, blanc, rouge. De qui vient en général la lettre ?", r: ["De l'État", "D'un supermarché", "D'un club de sport", "D'un journal"], e: "C'est le logo de l'État. On le voit sur les lettres des ministères et des préfectures." },
  ],
  // 5. La devise
  [
    { q: 'Complétez la devise : « Liberté, Égalité, […] »', r: ['Fraternité', 'Propriété', 'Laïcité', 'Autorité'], e: 'La devise complète est : « Liberté, Égalité, Fraternité ».' },
    { q: 'Combien de mots y a-t-il dans la devise de la République ?', r: ['Trois', 'Deux', 'Quatre', 'Cinq'], e: 'Les trois mots sont : Liberté, Égalité, Fraternité.' },
    { q: 'Quel est le premier mot de la devise ?', r: ['Liberté', 'Égalité', 'Fraternité', 'République'], e: 'On dit toujours les trois mots dans le même ordre : Liberté, Égalité, Fraternité.' },
    { q: 'Où peut-on lire la devise de la République ?', r: ['Sur la façade des mairies', 'Sur la vitrine des magasins', 'Sur les panneaux des autoroutes', 'Sur les billets de train'], e: 'La devise est aussi sur les écoles, les tribunaux et les préfectures.' },
    { q: 'Sur quelles pièces de monnaie peut-on lire la devise française ?', r: ['Des pièces de 1 et 2 euros', "Des pièces d'un dollar", "Des pièces d'une livre anglaise", 'Des pièces de 5 francs suisses'], e: 'Sur les pièces françaises de 1 et 2 euros, on voit un arbre et la devise.' },
    { q: 'La devise « Liberté, Égalité, Fraternité » est née :', r: ['Pendant la Révolution française', 'Pendant la guerre de 1914-1918', "Avec l'arrivée de l'euro", 'Au temps des rois du Moyen Âge'], e: 'Elle apparaît pendant la Révolution, puis devient la devise officielle en 1848.' },
    { q: 'Dans quel texte trouve-t-on la devise de la République ?', r: ['La Constitution', 'Le Code de la route', 'Le règlement du métro', 'Le Code du travail'], e: "La Constitution donne la langue, le drapeau, l'hymne et la devise de la République." },
    { q: 'Quel mot ne fait pas partie de la devise ?', r: ['Travail', 'Liberté', 'Égalité', 'Fraternité'], e: "La devise parle de liberté, d'égalité et de fraternité." },
    { q: 'Dans les écoles publiques, où est écrite la devise ?', r: ["Sur la façade de l'école", 'Sur les cartables des élèves', 'Sur les chaises de la classe', 'Sur les ballons de sport'], e: "La loi demande de mettre la devise et les drapeaux français et européen sur la façade des écoles." },
    { q: "Au-dessus d'une porte, vous lisez « Liberté, Égalité, Fraternité ». Quel est ce bâtiment ?", r: ['Un tribunal', 'Un supermarché', 'Un hôtel', 'Un cinéma'], e: 'La devise est écrite sur les bâtiments publics : tribunaux, mairies, écoles.' },
  ],
  // 6. Le 14 juillet
  [
    { q: "Le 14 juillet, c'est :", r: ['La fête nationale', 'La fête du Travail', 'La fête de la Musique', "Le jour de l'An"], e: 'La fête du Travail est le 1er mai et la fête de la Musique le 21 juin.' },
    { q: "Que s'est-il passé le 14 juillet 1789 ?", r: ['La prise de la Bastille', 'La mort de Napoléon', 'La fin de la guerre', "La création de l'euro"], e: 'La prise de la Bastille marque le début de la Révolution française.' },
    { q: "En 1789, qu'était la Bastille ?", r: ['Une prison', 'Une école', 'Un théâtre', 'Une gare'], e: "Cette prison de Paris montrait le pouvoir du roi. Le peuple l'a prise puis détruite." },
    { q: 'Sur quelle avenue de Paris a lieu en général le défilé du 14 juillet ?', r: ['Les Champs-Élysées', 'La rue de Rivoli', 'Le boulevard Saint-Michel', "L'avenue de l'Opéra"], e: "Le défilé descend les Champs-Élysées depuis l'Arc de Triomphe." },
    { q: 'Qui défile à Paris le matin du 14 juillet ?', r: ['Des militaires', 'Des acteurs', 'Des cuisiniers', 'Des touristes'], e: 'On voit des soldats, des pompiers, des chevaux, des chars et des avions.' },
    { q: 'Que regarde-t-on souvent dans le ciel le soir du 14 juillet ?', r: ["Un feu d'artifice", 'Des cerfs-volants', 'Des lanternes rouges', "Des ballons d'eau"], e: "Beaucoup de villes offrent un feu d'artifice gratuit aux habitants." },
    { q: 'Le 14 juillet est un jour :', r: ['Férié', 'De vote', 'De rentrée scolaire', 'De grève'], e: "Un jour férié est un jour de fête. Beaucoup de personnes ne travaillent pas." },
    { q: 'Le 14 juillet, quelles couleurs laissent les avions dans le ciel de Paris ?', r: ['Bleu, blanc, rouge', 'Vert, blanc, rouge', 'Rouge et jaune', 'Orange et noir'], e: 'Les avions de la Patrouille de France font des fumées aux couleurs du drapeau.' },
    { q: 'Quelle fête populaire a souvent lieu le 13 ou le 14 juillet ?', r: ['Le bal des pompiers', 'Le carnaval de Nice', 'Le marché de Noël', 'La fête des Rois'], e: 'Dans beaucoup de villes, les pompiers ouvrent leur caserne et tout le monde danse.' },
    { q: 'Quelle personne importante assiste au défilé du 14 juillet à Paris ?', r: ['Le président de la République', 'Le roi de France', 'Le maire de Marseille', 'Le directeur de la tour Eiffel'], e: 'Le président est le chef des armées. Il salue les troupes au début du défilé.' },
  ],
  // 7. Le coq et les emblèmes
  [
    { q: 'Pourquoi le coq est-il un symbole de la France ?', r: ['En latin, « coq » et « Gaulois » se disent pareil', "C'était l'animal préféré de Napoléon Ier", 'Un coq a réveillé le roi Louis XIV', 'Il y a des coqs seulement en France'], e: 'En latin, « gallus » veut dire coq et Gaulois. Les Gaulois vivaient en France il y a très longtemps.' },
    { q: 'Où voit-on souvent le coq français ?', r: ['Sur le maillot des sportifs', 'Sur les feux de la route', 'Sur les billets de banque', 'Sur les boîtes aux lettres'], e: 'Les équipes de France de football et de rugby ont un coq sur leur maillot.' },
    { q: 'Que porte le maire en bleu, blanc, rouge pendant un mariage ?', r: ['Une écharpe', 'Un chapeau', 'Un manteau', 'Des gants'], e: "L'écharpe tricolore montre que le maire représente la République." },
    { q: "Qu'est-ce qu'une cocarde tricolore ?", r: ['Un rond bleu, blanc, rouge', 'Un gâteau du 14 juillet', 'Une danse de village', 'Un chapeau de soldat'], e: 'Pendant la Révolution, on portait la cocarde sur ses vêtements. On la voit aussi sur les avions militaires.' },
    { q: "Pourquoi appelle-t-on la France « l'Hexagone » ?", r: ['À cause de sa forme sur la carte', 'À cause de ses six rois', 'À cause de ses six montagnes', "À cause du nom d'une ville"], e: 'Un hexagone est une forme à six côtés. La France métropolitaine ressemble à cette forme.' },
    { q: 'La fleur de lys était le symbole :', r: ['Des rois de France', 'De la République', "De l'Union européenne", 'Des pompiers de Paris'], e: "On voit la fleur de lys dans les châteaux. Ce n'est pas un symbole de la République." },
    { q: 'Quelle décoration récompense des personnes qui ont beaucoup fait pour la France ?', r: ["La Légion d'honneur", "Le Ballon d'or", "La Palme d'or", 'Le prix Goncourt'], e: "La Légion d'honneur a été créée par Napoléon. Son ruban est rouge." },
    { q: 'Le coq est-il un symbole officiel, comme le drapeau ?', r: ['Non, mais il est très utilisé', 'Oui, il est sur le drapeau', 'Non, et il est interdit', "Oui, depuis l'an 2000"], e: "Le drapeau, l'hymne et la devise sont des symboles officiels. Le coq est un symbole populaire." },
    { q: 'Qui garde le sceau, le grand cachet officiel de la République ?', r: ['Le ministre de la Justice', 'Le ministre des Sports', 'Le maire de Paris', "Le chef de l'armée"], e: 'On appelle aussi ce ministre « le garde des Sceaux ». Le sceau sert pour les textes très importants.' },
    { q: 'Dans les villages français, où voit-on souvent un coq en métal ?', r: ["En haut de l'église", 'Sur le toit de la gare', "Sur la porte de l'école", 'Au milieu du stade'], e: "Ce coq tourne avec le vent. C'est une vieille tradition des villages." },
  ],
  // 8. Les monuments
  [
    { q: "Sur quelle avenue célèbre se trouve l'Arc de Triomphe ?", r: ['Les Champs-Élysées', 'La rue de Rivoli', "L'avenue de l'Opéra", 'Le boulevard Saint-Germain'], e: "L'Arc de Triomphe est en haut des Champs-Élysées. Napoléon l'a voulu pour honorer ses soldats." },
    { q: "D'où vient le nom de la tour Eiffel ?", r: ['Du nom de Gustave Eiffel', "Du nom d'une rue de Paris", "Du nom d'un roi de France", "Du nom d'un fleuve"], e: "L'entreprise de Gustave Eiffel a construit la tour. Elle est en fer." },
    { q: 'Pour quel événement la tour Eiffel a-t-elle été construite ?', r: ['Une exposition universelle', 'Les premiers Jeux olympiques', "Le mariage d'un roi", "La fin d'une guerre"], e: "C'était en 1889, pour les 100 ans de la Révolution française." },
    { q: 'À Paris, dans quel monument se trouvent les tombes de grandes personnes de France ?', r: ['Le Panthéon', 'Le Louvre', 'Le Moulin-Rouge', "L'Opéra Garnier"], e: 'Au Panthéon, la France rend hommage à Victor Hugo, Marie Curie, Jean Moulin ou Simone Veil.' },
    { q: 'Quelle femme célèbre a sa tombe au Panthéon ?', r: ['Marie Curie', 'Édith Piaf', 'Coco Chanel', 'Marie-Antoinette'], e: "Marie Curie, née en Pologne, était une grande scientifique. Elle a reçu deux prix Nobel." },
    { q: 'Quelle statue célèbre la France a-t-elle offerte aux États-Unis ?', r: ['La statue de la Liberté', 'La statue de Jules César', 'La Vénus de Milo', 'La statue de Zeus'], e: "Elle est à New York. C'est un cadeau pour montrer l'amitié et la liberté." },
    { q: 'Dans quel château près de Paris vivait le roi Louis XIV ?', r: ['Versailles', 'Chenonceau', "Le château d'If", 'Le château de Nantes'], e: "Le château de Versailles montre la puissance des rois. Aujourd'hui, tout le monde peut le visiter." },
    { q: 'À Paris, où se trouve la tombe de Napoléon Ier ?', r: ['Aux Invalides', 'Au Louvre', 'À Notre-Dame', 'À la tour Eiffel'], e: "Les Invalides ont un grand toit doré. On y trouve aussi le musée de l'Armée." },
    { q: 'Quelle grande statue voit-on place de la République, à Paris ?', r: ['Marianne', 'Napoléon Ier', 'Louis XIV', "Jeanne d'Arc"], e: 'Beaucoup de personnes se réunissent autour de cette statue pour défendre leurs idées.' },
    { q: "Quand peut-on visiter gratuitement des lieux comme le palais de l'Élysée ?", r: ['Aux Journées du patrimoine', 'Tous les lundis matin', 'Le matin du jour de Noël', 'Pendant les élections'], e: 'En septembre, pendant un week-end, beaucoup de lieux publics ouvrent leurs portes.' },
  ],
  // 9. Les lieux de mémoire
  [
    { q: "Que lit-on sur le monument aux morts d'une commune ?", r: ['Les noms des soldats tués', 'Les noms des anciens maires', 'Les noms des rues', 'Les noms des rois'], e: 'Presque toutes les communes ont un monument pour les habitants morts à la guerre.' },
    { q: 'Où se trouve la tombe du Soldat inconnu ?', r: ["Sous l'Arc de Triomphe", 'Sous la tour Eiffel', 'Dans le Panthéon', 'Dans le château de Versailles'], e: 'Ce soldat représente tous les soldats français morts pendant la Première Guerre mondiale.' },
    { q: 'Que fait-on chaque soir sur la tombe du Soldat inconnu ?', r: ['On ravive la flamme', 'On joue une pièce de théâtre', "On tire un feu d'artifice", 'On vend des fleurs'], e: 'La flamme brûle toujours. Chaque soir, une cérémonie rappelle le souvenir des soldats.' },
    { q: 'Le 11 novembre, de quoi la France se souvient-elle ?', r: ['De la fin de la guerre de 1914-1918', "De la mort du roi Louis XVI", 'De la prise de la Bastille', 'De la construction de la tour Eiffel'], e: "Le 11 novembre 1918, les combats s'arrêtent. Ce jour férié rend hommage à tous les morts pour la France." },
    { q: 'Dans une cérémonie, que fait-on pour rendre hommage aux morts ?', r: ['Une minute de silence', 'Un grand repas', 'Un match de football', 'Une course à pied'], e: 'On reste debout, sans parler, pour penser aux victimes.' },
    { q: 'Dans quelle région se trouvent les plages du débarquement du 6 juin 1944 ?', r: ['En Normandie', 'En Corse', 'En Alsace', 'En Bourgogne'], e: 'Des soldats américains, anglais, canadiens et français sont arrivés par la mer pour libérer la France.' },
    { q: 'Quelle ville est connue pour une grande bataille de la Première Guerre mondiale ?', r: ['Verdun', 'Cannes', 'Toulouse', 'Bordeaux'], e: 'La bataille de Verdun a eu lieu en 1916. On y voit de grands cimetières de soldats.' },
    { q: 'À qui rend hommage le Mémorial de la Shoah, à Paris ?', r: ['Aux Juifs tués par les nazis', 'Aux soldats de Napoléon', 'Aux rois et aux reines', 'Aux victimes de la route'], e: 'Sur un mur, on lit les noms des Juifs de France déportés pendant la Seconde Guerre mondiale.' },
    { q: 'Quelle fleur bleue porte-t-on en France en souvenir des soldats ?', r: ['Le bleuet', 'La rose', 'La tulipe', 'Le tournesol'], e: "On porte le bleuet surtout le 8 mai et le 11 novembre. L'argent aide les victimes de guerre." },
    { q: 'À Nantes, un grand mémorial rend hommage aux victimes :', r: ["De l'esclavage", 'De la route', 'Des tempêtes', 'Des incendies'], e: "Des bateaux partaient de Nantes pour le commerce d'esclaves. Chaque 10 mai, la France se souvient des victimes." },
  ],
  // 10. Révision finale
  [
    { q: "Comment s'appelle le bonnet rouge de Marianne ?", r: ['Le bonnet phrygien', 'Le béret basque', 'La casquette royale', 'Le bonnet de Noël'], e: "Le bonnet phrygien est un symbole de liberté depuis la Révolution." },
    { q: 'Au stade, des supporters chantent « Allons enfants de la patrie ». Que chantent-ils ?', r: ["L'hymne national", "L'hymne européen", "Une chanson d'école", 'Un chant de Noël'], e: 'Ce sont les premiers mots de la Marseillaise.' },
    { q: 'Quel jour la France fête-t-elle le souvenir de la prise de la Bastille ?', r: ['Le 14 juillet', 'Le 8 mai', 'Le 11 novembre', 'Le 1er janvier'], e: "Le 14 juillet rappelle 1789, mais aussi la grande fête de l'union des Français en 1790." },
    { q: "Insulter l'hymne national pendant une cérémonie officielle, c'est :", r: ['Interdit par la loi', 'Une vieille tradition', 'Un geste de politesse', 'Permis aux supporters'], e: "La loi protège le drapeau et l'hymne. Une personne qui les insulte risque une amende." },
    { q: 'Quels symboles représentent officiellement la République ?', r: ['Marianne et le drapeau', 'Le vin et le fromage', 'Le béret et la baguette', 'Le lion et la couronne'], e: "Les symboles officiels sont le drapeau, l'hymne, la devise, Marianne et le 14 juillet." },
    { q: "Que rappelle la flamme sous l'Arc de Triomphe ?", r: ['Les soldats morts pour la France', 'Les Jeux olympiques de Paris', "L'incendie de Notre-Dame", 'Les rois morts à Versailles'], e: 'Cette flamme brûle sur la tombe du Soldat inconnu depuis 1923.' },
    { q: "À la mairie, vous voyez la tête d'une femme avec un bonnet. Qui est-ce ?", r: ['Marianne', "Jeanne d'Arc", 'Simone Veil', 'La femme du maire'], e: "Ce buste montre que la mairie est un bâtiment de la République." },
    { q: 'Quelle équipe de football porte un coq sur son maillot ?', r: ["L'équipe de France", "L'équipe d'Italie", "L'équipe d'Espagne", "L'équipe du Brésil"], e: "Le coq est l'emblème des sportifs français dans le monde entier." },
    { q: 'Quel mot est au milieu de la devise de la République ?', r: ['Égalité', 'Liberté', 'Fraternité', 'Patrie'], e: 'Liberté, Égalité, Fraternité : « Égalité » est le deuxième mot.' },
    { q: 'Avec le bleu et le rouge, quelle couleur complète le drapeau français ?', r: ['Le blanc', 'Le noir', 'Le vert', 'Le jaune'], e: 'Bleu, blanc, rouge : ces trois couleurs ont été réunies pendant la Révolution.' },
  ],
];

export default NIVEAUX;
