import type { QuestionSource } from '../types';

/** Droits et devoirs : 10 niveaux de 10 questions, la bonne réponse toujours en premier. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'En France, la peine de mort est :', r: ['Interdite', 'Autorisée', 'Réservée aux voleurs', 'Décidée par le maire'], e: 'La peine de mort a été supprimée en 1981. Personne ne peut être condamné à mort en France.' },
    { q: "Frapper quelqu'un, c'est :", r: ['Interdit', 'Permis en famille', 'Permis si on est en colère', 'Permis dans sa maison'], e: 'Toutes les violences sont interdites, dans la rue comme à la maison.' },
    { q: 'En France, tous les enfants ont droit :', r: ["À l'école", 'Au permis de conduire', 'À un salaire', 'Au vote'], e: "L'école publique est gratuite et ouverte à tous les enfants." },
    { q: "Payer ses impôts, c'est :", r: ['Une obligation', 'Une punition', 'Un choix personnel', 'Un don à une association'], e: 'Chacun participe aux dépenses du pays selon ses moyens.' },
    { q: "Fumer dans la salle d'un restaurant, c'est :", r: ['Interdit', 'Permis après le repas', 'Permis près de la fenêtre', 'Permis le soir'], e: 'Il est interdit de fumer dans les lieux publics fermés : restaurants, bureaux, gares. Cela protège la santé de tous.' },
    { q: 'Une femme mariée a-t-elle le droit de travailler ?', r: ['Oui, librement', 'Non, jamais', 'Oui, si son mari accepte', "Oui, si elle n'a pas d'enfant"], e: "Une femme choisit son travail et gère son argent. Elle n'a pas besoin de l'accord de son mari." },
    { q: "Prendre un petit objet dans un magasin sans payer, c'est :", r: ['Un vol, interdit par la loi', 'Permis une fois par an', 'Permis pour les enfants', 'Permis pendant les soldes'], e: "Un vol reste un vol, même pour un petit objet." },
    { q: 'En voiture, que doit-on faire au feu rouge ?', r: ["S'arrêter", 'Accélérer', 'Klaxonner', 'Passer très vite'], e: 'Respecter le Code de la route est une obligation. Cela protège tout le monde.' },
    { q: 'Une personne étrangère vit en France. Quelles lois doit-elle respecter ?', r: ['Les lois françaises', "Les lois de son pays d'origine", 'Les lois de son choix', "Aucune loi la première année"], e: 'En France, la loi française est la même pour tous, Français et étrangers.' },
    { q: 'En France, qui peut être défendu par un avocat ?', r: ['Tout le monde', 'Les Français seulement', 'Les riches seulement', 'Les élus seulement'], e: "Chacun a le droit de se défendre. L'État peut aider à payer l'avocat si on a peu d'argent." },
  ],
  // 2. Les grandes libertés
  [
    { q: 'Que garantit la liberté de la presse ?', r: ["Des journaux libres d'informer", 'Des journaux gratuits pour tous', "Des journaux écrits par l'État", 'Un seul journal dans le pays'], e: "Les journalistes peuvent informer et critiquer. L'État ne choisit pas ce qu'ils écrivent." },
    { q: 'Des habitants préparent une manifestation dans leur ville. Que doivent-ils faire avant ?', r: ['La déclarer aux autorités', "Payer une taxe à l'État", "Attendre l'accord des voisins", 'Choisir un nouveau maire'], e: "On déclare le jour, l'heure et le trajet à la mairie ou à la préfecture. Manifester dans le calme est un droit." },
    { q: "Un patron peut-il renvoyer un salarié parce qu'il fait grève ?", r: ['Non, la grève est un droit', 'Oui, dès le premier jour', 'Oui, après une semaine', "Oui, s'il trouve un remplaçant"], e: "Le droit de grève est protégé par la Constitution. Pendant la grève, le salarié n'est pas payé, mais il garde son emploi." },
    { q: 'Quelle liberté permet de croire en la religion de son choix ?', r: ['La liberté de conscience', 'La liberté de la presse', 'La liberté de circulation', 'La liberté du commerce'], e: "La liberté de conscience, c'est croire, ne pas croire ou changer de religion." },
    { q: "Un salarié a-t-il le droit d'entrer dans un syndicat ?", r: ["Oui, c'est un choix libre", "Oui, c'est obligatoire", "Non, c'est interdit", 'Non, sauf pour les chefs'], e: "Un syndicat défend les droits des travailleurs. Personne n'est obligé d'en faire partie." },
    { q: 'Un voisin peut-il ouvrir votre courrier sans votre accord ?', r: ['Non, le courrier est privé', "Oui, si vous êtes absent", 'Oui, après une semaine', "Oui, s'il habite à côté"], e: 'La loi protège la vie privée : le courrier, les messages et le téléphone.' },
    { q: 'Que veut dire le droit de propriété ?', r: ['Avoir des biens, comme une maison', 'Prendre les biens des autres', 'Recevoir une maison gratuite', 'Habiter partout sans payer'], e: 'On peut acheter, garder et vendre ses biens. Personne ne peut les prendre sans raison prévue par la loi.' },
    { q: "Léa veut publier sur internet la photo d'une amie. Que dit la loi ?", r: ["Il faut l'accord de l'amie", "C'est toujours permis", "Il faut l'accord du maire", 'Il faut payer une taxe'], e: "Chacun a un droit sur son image. On demande l'accord avant de publier une photo." },
    { q: 'Quelle action est contraire à la dignité humaine ?', r: ['Traiter une personne en esclave', 'Donner une amende à un conducteur', "Refuser l'invitation d'un voisin", 'Demander le loyer à un locataire'], e: "La dignité, c'est le respect dû à chaque personne. Personne ne peut être vendu, torturé ou traité comme un objet." },
    { q: 'Pourquoi la loi peut-elle limiter certaines libertés ?', r: ['Pour protéger tout le monde', 'Pour punir les pauvres', 'Pour aider les entreprises', 'Pour faire plaisir aux élus'], e: 'La sécurité, la santé et les droits des autres sont des raisons de limiter une liberté.' },
  ],
  // 3. Les textes importants
  [
    { q: "Quelle liberté est écrite dans la Déclaration des droits de l'homme et du citoyen ?", r: ["S'exprimer librement", 'Partir en congés payés', 'Rouler sans limite de vitesse', 'Habiter sans payer de loyer'], e: "Ce texte de 1789 protège la liberté de parler et d'écrire. Il est toujours valable aujourd'hui." },
    { q: 'Une loi peut-elle dire le contraire de la Constitution ?', r: ['Non, la Constitution passe avant', 'Oui, si le président le décide', "Oui, si les maires sont d'accord", 'Oui, pendant un an seulement'], e: 'La Constitution est le texte le plus important du pays. Le Conseil constitutionnel peut refuser une loi qui ne la respecte pas.' },
    { q: 'De quand date la Constitution actuelle de la France ?', r: ['1958', '1789', '1905', '1981'], e: "C'est la Constitution de la Ve République, voulue par le général de Gaulle." },
    { q: 'Complétez cette phrase de 1789 : « Les hommes naissent et demeurent libres et […] en droits »', r: ['égaux', 'riches', 'heureux', 'forts'], e: "C'est le premier article de la Déclaration des droits de l'homme et du citoyen." },
    { q: 'Que trouve-t-on dans la Constitution ?', r: ['Les règles du pouvoir et les droits', 'Les noms de tous les citoyens', 'Les prix dans les magasins', 'Les horaires des administrations'], e: 'Elle explique le rôle du président, du Gouvernement et du Parlement, et elle protège les droits.' },
    { q: "Que protège la Charte de l'environnement ?", r: ['La nature et la santé', 'Les monuments anciens', 'Les marques de voitures', 'Les langues régionales'], e: "Elle dit que chacun a le droit de vivre dans un environnement sain et le devoir de le protéger." },
    { q: 'Quel texte fixe les règles entre les salariés et les employeurs ?', r: ['Le Code du travail', 'Le Code de la route', "La Charte de l'environnement", 'La loi de 1905'], e: 'Il parle du contrat, des horaires, des congés et de la sécurité au travail.' },
    { q: "Pendant quel événement a-t-on écrit la Déclaration des droits de l'homme et du citoyen ?", r: ['La Révolution française', 'La Première Guerre mondiale', 'La Seconde Guerre mondiale', "La création de l'euro"], e: 'Le peuple voulait la fin des privilèges et les mêmes droits pour tous.' },
    { q: 'Où peut-on lire gratuitement les lois françaises ?', r: ['Sur le site Légifrance', 'Sur le site de la SNCF', 'Sur les billets de banque', 'Sur les tickets de métro'], e: "Légifrance est le site officiel des lois. Le site service-public.gouv.fr explique les droits avec des mots simples." },
    { q: 'Après la guerre de 1939-1945, quel texte a défendu les droits humains dans le monde entier ?', r: ['La Déclaration universelle', 'Le Code civil', 'Le traité de Maastricht', 'La loi sur la laïcité'], e: "La Déclaration universelle des droits de l'homme a été adoptée par l'ONU à Paris, en 1948." },
  ],
  // 4. Les femmes et les hommes
  [
    { q: 'En 1944, quel droit les femmes ont-elles obtenu en France ?', r: ['Le droit de vote', 'Le droit de conduire', "Le droit d'aller à l'école", 'Le droit de se marier'], e: 'Les femmes ont voté pour la première fois en 1945.' },
    { q: 'Une femme mariée veut ouvrir un compte en banque. Que doit-elle faire ?', r: ['Elle décide seule', "Demander l'accord du mari", "Demander l'accord du maire", 'Attendre dix ans de mariage'], e: 'Chaque personne du couple peut avoir son compte et gérer son salaire.' },
    { q: "Être marié à deux personnes en même temps, c'est :", r: ['Interdit', 'Permis pour les hommes', 'Permis pour les étrangers', "Permis avec l'accord du maire"], e: "Cela s'appelle la polygamie. La loi française l'interdit pour tous." },
    { q: 'La répudiation (un mari renvoie sa femme sans divorce) est :', r: ['Interdite', 'Permise une seule fois', 'Permise après dix ans', 'Permise avec un témoin'], e: "En France, pour finir un mariage, il faut un divorce. La femme et l'homme ont les mêmes droits." },
    { q: 'Quand une femme se marie, doit-elle prendre le nom de son mari ?', r: ['Non, elle choisit', "Oui, c'est obligatoire", 'Oui, pendant un an', 'Oui, si elle a des enfants'], e: "Chacun garde son nom de naissance toute sa vie. Utiliser le nom de l'autre est un choix, pour la femme comme pour le mari." },
    { q: 'Qui décide de faire un avortement (IVG) ?', r: ['La femme enceinte', 'Son mari', 'Ses parents', 'Son médecin de famille'], e: "Une femme peut choisir d'arrêter sa grossesse, dans le délai prévu par la loi. L'accord du mari n'est pas nécessaire." },
    { q: 'Que veut dire « PMA » ?', r: ['Procréation médicalement assistée', 'Protection des mères actives', 'Paiement mensuel des aides', 'Permis de mariage accordé'], e: "La médecine aide des personnes à avoir un enfant. La PMA est ouverte aux couples et aux femmes seules." },
    { q: 'Un homme frappe sa femme à la maison. Que dit la loi ?', r: ['Il peut aller en prison', "C'est une affaire privée", "Il doit juste s'excuser", 'La police ne peut rien faire'], e: 'Les violences dans le couple sont punies plus sévèrement. La victime peut appeler le 17 ou le 3919.' },
    { q: 'Des parents veulent obliger leur fille à se marier. Que dit la loi ?', r: ['Le mariage forcé est interdit', 'Les parents peuvent décider', "C'est permis à l'étranger", "C'est permis à 18 ans"], e: "Les deux personnes doivent être d'accord et avoir 18 ans. Le mariage forcé est puni, même à l'étranger." },
    { q: 'En France, le mariage entre deux femmes ou entre deux hommes est :', r: ['Permis par la loi', 'Interdit par la loi', 'Permis à Paris seulement', 'Permis après 40 ans'], e: 'Deux personnes majeures peuvent se marier, quel que soit leur sexe.' },
  ],
  // 5. Respecter la loi
  [
    { q: "Quelle est l'infraction la plus grave ?", r: ['Le crime', 'Le délit', 'La contravention', "L'impolitesse"], e: 'Il y a trois niveaux : la contravention, puis le délit, puis le crime.' },
    { q: 'Quel acte est un crime ?', r: ["Tuer quelqu'un", 'Voler un téléphone', 'Faire du bruit la nuit', 'Mal garer sa voiture'], e: 'Les crimes, comme le meurtre ou le viol, sont punis de très longues peines de prison.' },
    { q: 'Quel acte est un délit ?', r: ['Voler un portefeuille', 'Arriver en retard au travail', 'Oublier un rendez-vous', 'Refuser une invitation'], e: 'Le vol est un délit. Un tribunal peut donner une amende et une peine de prison.' },
    { q: 'On a volé le vélo de Paul. Il connaît le voleur. Que doit-il faire ?', r: ['Porter plainte', 'Aller le frapper', 'Voler un autre vélo', 'Casser sa porte'], e: "Personne n'a le droit de se venger soi-même. La police fait l'enquête, puis un juge décide de la peine." },
    { q: "Qu'est-ce qu'une infraction ?", r: ['Un acte interdit par la loi', 'Un accident de voiture', 'Un papier de la mairie', 'Une maladie contagieuse'], e: "Rouler trop vite, voler ou frapper quelqu'un sont des infractions." },
    { q: 'Le voisin de Marc met la musique très fort toute la nuit. Que dit la loi ?', r: ["C'est interdit, il risque une amende", "C'est permis, il est chez lui", "C'est permis le samedi soir", "C'est permis s'il est propriétaire"], e: "Le bruit la nuit s'appelle le « tapage nocturne ». On parle d'abord au voisin, puis on peut appeler la police." },
    { q: "Conduire une voiture sans permis, c'est :", r: ['Interdit et puni', 'Permis à la campagne', 'Permis pour un petit trajet', 'Permis avec un ami'], e: "C'est un délit. On risque une forte amende et même la prison." },
    { q: 'Tom dit au juge : « Je ne connaissais pas cette loi. » Que se passe-t-il ?', r: ["La loi s'applique quand même", 'Tom ne risque aucune peine', 'La loi est annulée', 'Tom revient dans un an'], e: "Ne pas connaître la loi n'est pas une excuse. On peut s'informer à la mairie ou sur les sites officiels." },
    { q: "L'excision d'une petite fille est :", r: ['Interdite et punie sévèrement', "Permise avec l'accord des parents", 'Permise pendant un voyage', 'Permise chez un médecin'], e: "C'est une violence très grave. Elle est punie même si elle est faite dans un autre pays." },
    { q: 'Donner des gifles ou des fessées à un enfant, est-ce permis ?', r: ["Non, c'est interdit", "Oui, pour les parents", "Oui, à l'école", 'Oui, avant 10 ans'], e: "La loi dit que l'on élève un enfant sans violence." },
  ],
  // 6. Police, justice et secours
  [
    { q: 'Quel est le rôle de la police et de la gendarmerie ?', r: ['Protéger les gens et les biens', 'Voter les lois au Parlement', 'Juger les voleurs au tribunal', "Soigner les malades à l'hôpital"], e: 'Elles aident les victimes, cherchent les coupables et protègent la population.' },
    { q: "Au tribunal, qui décide de la peine d'un voleur ?", r: ['Un juge', 'Un policier', 'Le maire', 'La victime'], e: 'La police arrête les personnes, mais seul un juge peut les condamner.' },
    { q: 'Un voleur entre chez vous la nuit. Quel numéro appelez-vous ?', r: ['Le 17', 'Le 15', 'Le 18', 'Le 115'], e: 'Le 17 est le numéro de la police. Le 112 marche aussi pour toutes les urgences en Europe.' },
    { q: 'Un policier vous demande vos papiers dans la rue. Que faites-vous ?', r: ['Je montre mes papiers', 'Je pars en courant', 'Je crie très fort', 'Je demande ses papiers'], e: 'On reste calme et poli. Une personne étrangère montre son passeport ou son titre de séjour.' },
    { q: 'Où peut-on porter plainte après un vol ?', r: ['Au commissariat de police', 'À la bibliothèque de la ville', 'À la préfecture', "À l'agence bancaire"], e: "On peut aller dans tous les commissariats et toutes les gendarmeries. C'est gratuit." },
    { q: 'Avant le jugement, une personne accusée est :', r: ['Présumée innocente', 'Déjà coupable', 'Toujours en prison', "Privée d'avocat"], e: "Une personne est innocente tant que la justice n'a pas prouvé qu'elle est coupable." },
    { q: 'Sofia voit un accident grave dans la rue. Que doit-elle faire ?', r: ['Appeler les secours', 'Filmer la scène', 'Partir très vite', 'Attendre le lendemain'], e: 'On appelle le 15, le 18 ou le 112, et on reste en sécurité. Aider est une obligation.' },
    { q: 'Quel comportement est puni par la loi ?', r: ["Ne pas aider quelqu'un en danger", 'Ne pas dire bonjour à un voisin', "Ne pas prêter d'argent à un ami", 'Ne pas aimer son travail'], e: "Cela s'appelle la non-assistance à personne en danger. Appeler les secours, c'est déjà aider." },
    { q: 'Quel numéro gratuit écoute et conseille les femmes victimes de violences ?', r: ['Le 3919', 'Le 3615', 'Le 1515', 'Le 2020'], e: "Le 3919 est gratuit et anonyme. En cas de danger immédiat, il faut appeler le 17." },
    { q: 'Qui assure surtout la sécurité à la campagne et sur les routes ?', r: ['Les gendarmes', 'Les juges', 'Les préfets', 'Les facteurs'], e: 'La police travaille surtout dans les villes, la gendarmerie surtout à la campagne.' },
  ],
  // 7. Impôts et cotisations
  [
    { q: "Quel impôt paie chaque année le propriétaire d'un logement ?", r: ['La taxe foncière', 'Le dépôt de garantie', 'Le loyer', 'La carte grise'], e: 'La taxe foncière aide surtout la commune à payer ses services. Le locataire, lui, paie un loyer.' },
    { q: 'Quels adultes doivent déclarer leurs revenus chaque année ?', r: ['Ceux qui habitent en France', "Les chefs d'entreprise seulement", 'Les propriétaires seulement', 'Les Français seulement'], e: 'On fait la déclaration même avec un petit revenu ou sans revenu. Les étrangers qui vivent en France la font aussi.' },
    { q: 'Sur quel site officiel déclare-t-on ses revenus ?', r: ['impots.gouv.fr', 'ameli.fr', 'francetravail.fr', 'sncf-connect.com'], e: 'La déclaration se fait au printemps. Le centre des impôts peut aider gratuitement.' },
    { q: 'Quelle taxe paie-t-on quand on achète un produit dans un magasin ?', r: ['La TVA', 'Le SMIC', 'Le RSA', 'La CAF'], e: 'La TVA est déjà dans le prix. Tout le monde la paie en faisant ses courses.' },
    { q: 'Que paient les cotisations sociales des salariés et des employeurs ?', r: ['La santé et la retraite', 'Les vacances du patron', 'Les films au cinéma', "Les meubles de l'entreprise"], e: "Elles financent aussi le chômage et les aides aux familles. C'est la solidarité." },
    { q: "Qui paie le plus d'impôt sur le revenu ?", r: ['Les personnes qui gagnent le plus', 'Les étudiants sans aucun revenu', 'Les personnes au chômage', 'Les familles avec trois enfants'], e: 'Chacun participe selon ses moyens. Une personne avec un très petit revenu ne paie pas cet impôt.' },
    { q: "Comment un salarié paie-t-il en général l'impôt sur le revenu ?", r: ['Il est retiré de son salaire', "Il l'apporte à la mairie", 'Il le donne au facteur', 'Il le paie au supermarché'], e: "L'employeur envoie l'argent aux impôts chaque mois. Il faut quand même faire sa déclaration." },
    { q: 'Que risque une personne qui cache ses revenus aux impôts ?', r: ['Une forte amende', 'Une prime', 'Un simple merci', 'Un jour de repos'], e: 'La fraude est punie. Dans les cas graves, le juge peut donner une peine de prison.' },
    { q: 'Quel service est payé grâce aux impôts ?', r: ["L'école publique", 'Le cinéma', 'Le restaurant', 'Le salon de coiffure'], e: "L'école publique est gratuite pour les familles parce que les impôts la financent." },
    { q: 'Grâce aux cotisations, que peut recevoir un salarié en arrêt maladie ?', r: ["De l'argent pour vivre", 'Une nouvelle voiture', 'Un voyage gratuit', 'Un nouveau logement'], e: "L'Assurance maladie remplace une partie du salaire pendant l'arrêt de travail." },
  ],
  // 8. L'environnement
  [
    { q: 'Pourquoi trie-t-on ses déchets ?', r: ['Pour les recycler', 'Pour les compter', 'Pour les garder', 'Pour les brûler chez soi'], e: 'Avec les déchets triés, on fabrique de nouveaux objets. Cela protège la nature.' },
    { q: 'Où jette-t-on une bouteille en verre vide ?', r: ['Dans le conteneur à verre', 'Avec les vieux vêtements', 'Dans les toilettes', 'Au bord de la route'], e: "Le verre se recycle très bien. Il y a des conteneurs dans presque tous les quartiers." },
    { q: 'Jeter un mégot de cigarette par terre est :', r: ['Interdit et puni', 'Permis sur le trottoir', "Permis s'il est éteint", 'Permis dans un parc'], e: "On risque une amende. Un seul mégot pollue beaucoup d'eau." },
    { q: 'Le frigo de Moussa ne marche plus. Où peut-il le déposer ?', r: ['À la déchetterie', 'Sur le trottoir', 'Dans la forêt', 'Dans la rivière'], e: "La déchetterie est ouverte aux habitants. Le magasin peut aussi reprendre l'ancien appareil quand on en achète un neuf." },
    { q: "Quel geste économise l'eau ?", r: ['Prendre une douche courte', 'Laisser couler le robinet', 'Prendre deux bains par jour', 'Laver sa voiture chaque jour'], e: "Une douche courte utilise beaucoup moins d'eau qu'un bain." },
    { q: 'Quel moyen de transport pollue le moins ?', r: ['Le vélo', "L'avion", 'La voiture', 'Le camion'], e: 'Marcher, prendre le vélo, le bus ou le train pollue moins que prendre sa voiture.' },
    { q: "En France, qui a le devoir de protéger l'environnement ?", r: ['Tout le monde', 'Les agriculteurs seulement', 'Les usines seulement', 'Les enfants seulement'], e: "Ce devoir est écrit dans la Charte de l'environnement. Chaque petit geste compte." },
    { q: "Où rapporte-t-on les médicaments que l'on n'utilise plus ?", r: ['À la pharmacie', "À l'école", 'À la poste', 'À la bibliothèque'], e: "Il ne faut pas les jeter dans l'évier ou les toilettes : ils polluent l'eau." },
    { q: 'Comment réduire ses déchets quand on fait ses courses ?', r: ['Apporter son propre sac', 'Choisir des objets jetables', 'Acheter plus que nécessaire', "Prendre beaucoup d'emballages"], e: "Le meilleur déchet est celui qu'on ne produit pas. Un sac solide sert des centaines de fois." },
    { q: "En été, pourquoi est-il souvent interdit de fumer en forêt ?", r: ['Pour éviter les incendies', 'Pour laisser dormir les animaux', 'Pour garder les chemins propres', 'Pour vendre moins de cigarettes'], e: 'Beaucoup de feux de forêt commencent par une cigarette ou un barbecue.' },
  ],
  // 9. Les gestes du citoyen
  [
    { q: 'Quelle action est une participation citoyenne ?', r: ['Voter aux élections', 'Regarder un film', 'Acheter une voiture', 'Partir en vacances'], e: "Voter, aider une association ou aller à une réunion de quartier, c'est participer à la vie du pays." },
    { q: 'En France, est-on puni si on ne vote pas ?', r: ['Non, le vote est un droit', 'Oui, on paie une amende', 'Oui, on va en prison', 'Oui, on perd son emploi'], e: "Le vote n'est pas obligatoire. Mais c'est un devoir important pour la démocratie." },
    { q: 'À 16 ans, que doit faire un jeune Français à la mairie ?', r: ['Se faire recenser', 'Passer le permis', 'Payer un impôt', 'Voter pour le maire'], e: "Ce recensement est obligatoire pour les filles et les garçons. Le jeune sera ensuite inscrit pour voter à 18 ans." },
    { q: 'Qui peut être choisi au hasard pour participer à un jugement comme juré ?', r: ['Un électeur français', 'Un touriste étranger', 'Un enfant de dix ans', "L'ami de la victime"], e: 'Les jurés sont des citoyens de plus de 23 ans, tirés au sort. Avec des juges, ils jugent des crimes.' },
    { q: "En France, donner son sang, c'est :", r: ['Un don gratuit qui sauve des vies', 'Un travail payé chaque mois', 'Une obligation chaque année', 'Un geste interdit aux femmes'], e: 'Une personne en bonne santé, de 18 à 70 ans, peut donner son sang. On vérifie sa santé avant.' },
    { q: 'Dans le bus, une femme enceinte est debout. Que faites-vous ?', r: ['Je lui laisse ma place', 'Je regarde ailleurs', 'Je lui dis de descendre', 'Je garde deux places'], e: 'Des places sont réservées aux femmes enceintes, aux personnes âgées et aux personnes handicapées.' },
    { q: 'Un habitant peut-il assister à une réunion du conseil municipal ?', r: ['Oui, elle est ouverte à tous', 'Non, elle est secrète', 'Oui, mais il doit payer sa place', 'Non, sauf les policiers'], e: 'Les réunions du conseil municipal sont publiques. On écoute, mais on ne vote pas.' },
    { q: "Qu'est-ce que le service civique ?", r: ['Une mission utile pour les jeunes', 'Une punition donnée par un juge', 'Un impôt pour les étudiants', 'Un voyage pour les retraités'], e: "Des jeunes de 16 à 25 ans aident une association ou un service public. Ils reçoivent un peu d'argent chaque mois." },
    { q: 'Un agent vient chez vous pour le recensement de la population. Que faites-vous ?', r: ['Je réponds aux questions', "Je lui donne de l'argent", 'Je refuse de répondre', 'Je lui donne mes clés'], e: "Répondre est obligatoire et gratuit. Cela aide à prévoir les écoles, les logements et les transports." },
    { q: 'Votre chien fait ses besoins sur le trottoir. Que devez-vous faire ?', r: ['Tout ramasser', 'Partir plus vite', 'Appeler la mairie', 'Attendre la pluie'], e: 'La rue est à tout le monde. Si on ne ramasse pas, on risque une amende.' },
  ],
  // 10. Révision finale
  [
    { q: "Sur les réseaux sociaux, a-t-on le droit de menacer quelqu'un ?", r: ["Non, c'est puni par la loi", 'Oui, avec un faux nom', "Oui, si c'est pour rire", 'Oui, dans un groupe privé'], e: "La loi est la même sur internet et dans la rue. On peut garder une copie des messages et porter plainte." },
    { q: 'Quel texte dit que tous les hommes naissent libres et égaux ?', r: ['La Déclaration de 1789', 'Le Code de la route', "La Charte de l'environnement", 'Le Code du travail'], e: "La Déclaration des droits de l'homme et du citoyen protège toujours nos libertés." },
    { q: "Anna veut divorcer, mais son mari n'est pas d'accord. Que dit la loi ?", r: ['Elle peut demander le divorce', 'Elle doit attendre vingt ans', "Il faut l'accord de sa famille", 'Seul son mari peut décider'], e: "Personne n'est obligé de rester marié. Un avocat peut aider Anna." },
    { q: 'La police peut-elle refuser votre plainte pour un vol ?', r: ['Non, elle doit la prendre', 'Oui, si vous êtes étranger', 'Oui, si le voleur est parti', "Oui, si l'objet est petit"], e: 'Toute victime a le droit de porter plainte, même si elle ne connaît pas le voleur.' },
    { q: "Dans un couple marié, une personne refuse une relation sexuelle. Que dit la loi ?", r: ["L'autre doit respecter ce refus", 'Le mariage oblige à accepter', 'Le mari décide pour les deux', "Il faut l'avis de la famille"], e: "Sans accord, c'est un viol, même entre mari et femme. Le viol est un crime." },
    { q: 'Quel exemple montre une liberté limitée pour protéger tout le monde ?', r: ['La vitesse limitée sur la route', 'Le choix de son métier', 'Le choix de son journal préféré', 'Le choix de ses amis'], e: 'On peut conduire librement, mais pas trop vite, pour ne pas mettre les autres en danger.' },
    { q: "Qu'est-ce que la traite des êtres humains ?", r: ["Exploiter des personnes pour l'argent", 'Transporter des voyageurs en bus', "Soigner des malades à l'hôpital", 'Apprendre un métier à des jeunes'], e: "Par exemple, forcer une personne à travailler sans la payer. C'est interdit et puni très sévèrement." },
    { q: 'Quelle obligation concerne toutes les personnes qui vivent en France ?', r: ['Respecter la loi', 'Voter à chaque élection', 'Avoir une religion', 'Parler deux langues'], e: 'Respecter la loi, payer ses impôts et aider une personne en danger sont des devoirs pour tous.' },
    { q: "Vous pensez qu'un enfant est frappé chez vos voisins. Que pouvez-vous faire ?", r: ['Appeler le 119', 'Attendre un an', 'Déménager', 'Ne rien dire'], e: "Le 119 est gratuit et ouvert jour et nuit pour les enfants en danger. En urgence, appelez le 17." },
    { q: "Quel geste respecte l'environnement ?", r: ['Éteindre la lumière en sortant', 'Chauffer avec la fenêtre ouverte', 'Jeter ses piles dans la nature', "Laisser couler l'eau chaude"], e: "Économiser l'électricité, l'eau et le chauffage protège la nature et coûte moins cher." },
  ],
];

export default NIVEAUX;
