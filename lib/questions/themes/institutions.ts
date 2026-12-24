import type { QuestionSource } from '../types';

/** Système institutionnel et politique. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'Qui dirige une commune ?', r: ['Le maire', 'Le préfet', 'Le député', 'Le juge'], e: "Le maire dirige la commune avec le conseil municipal. Son bureau est à la mairie." },
    { q: 'À partir de quel âge peut-on voter en France ?', r: ['18 ans', '16 ans', '21 ans', '25 ans'], e: "On peut voter à partir de 18 ans. C'est l'âge de la majorité." },
    { q: 'Dans quel palais habite le président de la République ?', r: ["Le palais de l'Élysée", 'Le palais du Louvre', 'Le château de Versailles', 'Le palais de Chaillot'], e: "Le président vit et travaille au palais de l'Élysée, à Paris." },
    { q: 'La France est aujourd\'hui :', r: ['Une république', 'Un royaume', 'Un empire', 'Une dictature'], e: "La France est une république démocratique : les citoyens choisissent leurs dirigeants." },
    { q: 'Pour combien de temps le président de la République est-il élu ?', r: ['5 ans', '3 ans', '7 ans', '10 ans'], e: "Le mandat du président dure 5 ans. On l'appelle le quinquennat." },
    { q: 'Qui doit respecter la loi en France ?', r: ['Tout le monde', 'Seulement les adultes', 'Seulement les Français', 'Seulement les salariés'], e: "La loi est la même pour tous : Français, étrangers, élus et ministres." },
    { q: 'Quelle monnaie utilise-t-on en France ?', r: ["L'euro", 'Le franc', 'Le dollar', 'La livre'], e: "La France utilise l'euro, comme beaucoup de pays de l'Union européenne." },
    { q: 'Qui élit le président de la République ?', r: ['Les citoyens français', 'Les ministres', 'Les maires', 'Les juges'], e: "Les citoyens français de 18 ans et plus élisent directement le président." },
    { q: 'De quelle organisation la France est-elle membre ?', r: ["L'Union européenne", "L'Union africaine", 'La Ligue arabe', 'Le Mercosur'], e: "La France est l'un des pays qui ont commencé la construction de l'Europe." },
    { q: 'Dans une démocratie, qui choisit les dirigeants ?', r: ['Les citoyens', 'Les militaires', 'Les juges', 'Les plus riches'], e: "Dans une démocratie, le peuple choisit ses dirigeants par le vote." },
  ],
  // 2. Le droit de vote
  [
    { q: 'Est-ce que le vote est obligatoire en France ?', r: ["Non, c'est un droit", 'Oui, sinon on paie une amende', 'Oui, sinon on va en prison', 'Oui, à partir de 65 ans'], e: "Voter est un droit et un devoir de citoyen, mais ce n'est pas obligatoire." },
    { q: 'Où faut-il être inscrit pour pouvoir voter ?', r: ['Sur les listes électorales', 'À France Travail', "À l'Assurance maladie", 'Dans un parti politique'], e: "Il faut être inscrit sur les listes électorales. On peut s'inscrire à la mairie ou sur Internet." },
    { q: 'Le jour du vote, vous êtes absent. Un autre électeur peut-il voter pour vous ?', r: ['Oui, avec une procuration', 'Oui, sans aucun papier', "Oui, s'il a votre photo", 'Non, jamais'], e: "La procuration permet de choisir un autre électeur qui votera à votre place." },
    { q: 'Combien de voix a un électeur très riche ?', r: ['Une seule, comme les autres', "Deux voix au lieu d'une", "Autant qu'il veut en acheter", 'Aucune voix'], e: "C'est le suffrage universel : chaque citoyen majeur a une voix, homme ou femme, riche ou pauvre." },
    { q: 'Où l\'électeur met-il son bulletin dans l\'enveloppe ?', r: ["Dans l'isoloir", 'Devant le maire', 'Dans la rue', 'Devant les autres électeurs'], e: "L'isoloir cache l'électeur. Ainsi, le vote reste secret et chacun choisit librement." },
    { q: 'Quelle condition faut-il remplir pour élire le président de la République ?', r: ['Être de nationalité française', 'Avoir un travail', 'Avoir le permis de conduire', 'Être propriétaire de son logement'], e: "Pour cette élection, il faut être français, avoir 18 ans et être inscrit sur les listes électorales." },
    { q: 'En plus des Français, qui peut voter aux élections municipales ?', r: ["Les citoyens de l'Union européenne", 'Tous les touristes', 'Tous les étudiants étrangers', 'Tous les propriétaires étrangers'], e: "Un Italien ou une Espagnole qui vit en France peut voter aux élections municipales et européennes." },
    { q: 'Qui est élu lors des élections municipales ?', r: ['Les conseillers municipaux', 'Les députés', 'Les sénateurs', 'Les ministres'], e: "Les habitants élisent le conseil municipal. Ensuite, le conseil choisit le maire." },
    { q: 'Quel jour de la semaine vote-t-on le plus souvent en France ?', r: ['Le dimanche', 'Le lundi', 'Le mercredi', 'Le vendredi'], e: "On vote en général le dimanche, dans un bureau de vote de sa commune." },
    { q: 'Quel document montre-t-on au bureau de vote ?', r: ["Une pièce d'identité", 'Un bulletin de paie', 'Un diplôme', 'Une facture de téléphone'], e: "La pièce d'identité prouve qui vous êtes. La carte électorale aide aussi, mais on peut voter sans elle." },
  ],
  // 3. Le président de la République
  [
    { q: 'Comment le président de la République est-il choisi ?', r: ['Par le vote des citoyens', 'Par le vote des ministres', 'Par tirage au sort', 'Par le président précédent'], e: "Le président est élu directement par les citoyens, au suffrage universel." },
    { q: 'Qui est le chef de l\'État ?', r: ['Le président de la République', 'Le Premier ministre', "Le président de l'Assemblée", 'Le maire de Paris'], e: "Le président de la République est le chef de l'État. Le Premier ministre est le chef du Gouvernement." },
    { q: "Le président demande aux citoyens de voter « oui » ou « non ». Comment s'appelle ce vote ?", r: ['Un référendum', 'Une pétition', 'Un mandat', 'Une procuration'], e: "En 1962, par exemple, les Français ont dit oui à l'élection du président par tous les citoyens." },
    { q: 'De quoi le président de la République est-il aussi le chef ?', r: ['Des armées', 'Des tribunaux', 'Des journaux', 'Des mairies'], e: "Le président est le chef des armées. Il représente aussi la France dans le monde." },
    { q: 'Combien de mandats de suite un président peut-il faire ?', r: ['Deux', 'Un seul', 'Quatre', 'Autant qu\'il veut'], e: "Un président peut faire deux mandats de suite, donc dix ans de suite au maximum." },
    { q: 'À la fin de son mandat, le président peut-il décider de rester au pouvoir ?', r: ['Non, il faut une élection', "Oui, s'il le souhaite", "Oui, avec l'accord de l'armée", 'Oui, pendant un an'], e: "À la fin du mandat, les citoyens votent de nouveau. Personne ne peut garder le pouvoir seul." },
    { q: 'Est-ce que le président de la République a tous les pouvoirs ?', r: ['Non, les pouvoirs sont séparés', 'Oui, il décide de tout', 'Oui, comme un roi autrefois', 'Oui, pendant tout son mandat'], e: "Le Parlement vote les lois et les juges rendent la justice. Le président ne peut pas tout décider." },
    { q: 'Que peut faire le président avec l\'Assemblée nationale ?', r: ['La dissoudre', 'Choisir ses députés', 'Voter à sa place', 'La supprimer pour toujours'], e: "Si le président dissout l'Assemblée nationale, les citoyens élisent de nouveaux députés." },
    { q: 'Qui remplace le président de la République s\'il démissionne ?', r: ['Le président du Sénat', 'Le maire de Paris', "Le chef de l'armée", 'Un membre de sa famille'], e: "Le président du Sénat le remplace pendant quelques semaines, jusqu'à la nouvelle élection." },
    { q: 'Le président de la République a commis un crime. Quelle proposition est correcte ?', r: ['Il peut être jugé après son mandat', 'Il ne peut jamais être jugé', 'Il est jugé par ses ministres', 'Il est jugé par le maire de Paris'], e: "Le président est protégé pendant son mandat. Après, il peut être jugé comme tout le monde." },
  ],
  // 4. Le Gouvernement
  [
    { q: 'Comment devient-on Premier ministre ?', r: ['On est nommé par le président', 'On est élu par les citoyens', 'On est choisi par les maires', 'On réussit un concours'], e: 'Le président de la République choisit le Premier ministre, qui est ensuite le chef du Gouvernement.' },
    { q: 'De qui est composé le Gouvernement ?', r: ['Du Premier ministre et des ministres', 'Des députés et des sénateurs', 'Des juges et des avocats', 'Des maires et des préfets'], e: "Chaque ministre s'occupe d'un sujet : la santé, l'école, la justice, le travail…" },
    { q: 'Où travaille le Premier ministre ?', r: ["À l'hôtel de Matignon", "Au palais de l'Élysée", 'Au palais du Luxembourg', "À l'Hôtel de Ville de Paris"], e: "L'hôtel de Matignon n'est pas un hôtel pour touristes : c'est le bureau du Premier ministre, à Paris." },
    { q: 'Quel est le rôle du Gouvernement ?', r: ['Conduire la politique du pays', 'Juger les criminels', 'Élire le président', 'Diriger toutes les mairies'], e: "Le Gouvernement décide de la politique du pays et fait appliquer les lois." },
    { q: 'Quel pouvoir exercent le président et le Gouvernement ?', r: ['Le pouvoir exécutif', 'Le pouvoir législatif', 'Le pouvoir judiciaire', 'Le pouvoir religieux'], e: "Le pouvoir exécutif fait appliquer les lois. Il appartient au président et au Gouvernement." },
    { q: 'Qu\'est-ce que le pouvoir exécutif ?', r: ["Le pouvoir d'appliquer les lois", 'Le pouvoir de voter les lois', 'Le pouvoir de juger les personnes', "Le pouvoir d'informer les gens"], e: "Exécuter une loi veut dire la mettre en pratique, par exemple avec la police ou les administrations." },
    { q: 'Quel ministre s\'occupe des écoles ?', r: ["Le ministre de l'Éducation nationale", 'Le ministre de la Justice', 'Le ministre des Armées', "Le ministre de l'Agriculture"], e: "Le ministre de l'Éducation nationale s'occupe des écoles, des collèges et des lycées." },
    { q: 'Quel ministre s\'occupe de la police et de la sécurité ?', r: ["Le ministre de l'Intérieur", 'Le ministre de la Culture', 'Le ministre du Travail', 'Le ministre de la Santé'], e: "Le ministre de l'Intérieur s'occupe de la police, de la gendarmerie et des préfectures." },
    { q: 'Un ministre reçoit une amende sur la route. Que doit-il faire ?', r: ['La payer, comme tout le monde', 'La jeter, car il est ministre', "L'envoyer au président", 'Changer la loi le lendemain'], e: "Aucun ministre n'est au-dessus de la loi. S'il commet un délit ou un crime, il peut être jugé." },
    { q: 'Qui peut voter pour obliger le Gouvernement à partir ?', r: ['Les députés', 'Les maires', 'Les préfets', 'Les journalistes'], e: "Les députés peuvent voter une « motion de censure ». Si elle est adoptée, le Gouvernement démissionne." },
  ],
  // 5. Le Parlement
  [
    { q: 'Le Parlement français est composé de :', r: ["L'Assemblée nationale et le Sénat", "L'Élysée et Matignon", 'La mairie et la préfecture', 'La police et la gendarmerie'], e: "Le Parlement a deux chambres : l'Assemblée nationale avec les députés, le Sénat avec les sénateurs." },
    { q: 'Quel est le rôle principal du Parlement ?', r: ['Voter les lois', 'Arrêter les voleurs', 'Nommer les maires', "Diriger l'armée"], e: "Le Parlement discute les lois, les modifie et les vote." },
    { q: 'Qui élit les députés ?', r: ['Les citoyens français', 'Les sénateurs', 'Les ministres', 'Les préfets'], e: "Les citoyens français élisent les députés directement, au suffrage universel." },
    { q: 'Combien de députés y a-t-il à l\'Assemblée nationale ?', r: ['577', '101', '250', '1 000'], e: "Il y a 577 députés. Chacun est élu dans une partie du territoire, la circonscription." },
    { q: 'Pour combien de temps sont élus les sénateurs ?', r: ['6 ans', '2 ans', '10 ans', '15 ans'], e: "Les sénateurs sont élus pour 6 ans. Tous les 3 ans, on renouvelle la moitié du Sénat." },
    { q: 'Après cinq ans de mandat, un député veut continuer. Que doit-il faire ?', r: ['Se présenter à une élection', "Demander l'accord du maire", "Attendre l'accord d'un juge", 'Rien, il garde sa place'], e: "Les députés sont élus pour 5 ans. Les citoyens peuvent les choisir de nouveau, ou élire quelqu'un d'autre." },
    { q: 'Qu\'est-ce que le pouvoir législatif ?', r: ['Le pouvoir de voter les lois', 'Le pouvoir de juger', 'Le pouvoir de diriger la police', 'Le pouvoir de nommer les juges'], e: "« Législatif » vient d'un mot latin qui veut dire « loi ». Ce pouvoir appartient au Parlement." },
    { q: 'Comment s\'appellent les élections où l\'on choisit les députés ?', r: ['Les élections législatives', 'Les élections municipales', 'Les élections régionales', 'Les élections syndicales'], e: "Aux élections législatives, les citoyens élisent les députés de l'Assemblée nationale." },
    { q: 'Qui élit les sénateurs ?', r: ['Des élus locaux', 'Tous les citoyens', 'Le président seul', 'Les juges'], e: "Les sénateurs sont élus surtout par des conseillers municipaux. Le Sénat représente les communes, départements et régions." },
    { q: 'En plus de voter les lois, que fait un député ?', r: ['Il contrôle le Gouvernement', 'Il juge les voleurs', 'Il commande la police', 'Il dirige un hôpital'], e: "Les députés posent des questions aux ministres et surveillent l'action du Gouvernement." },
  ],
  // 6. La justice
  [
    { q: 'Qui décide de la peine d\'une personne coupable ?', r: ['Le juge', 'Le policier', 'Le maire', 'La victime'], e: "La police fait l'enquête. C'est le juge qui décide de la peine, selon la loi." },
    { q: 'Quel est le rôle d\'un avocat au tribunal ?', r: ['Défendre une personne', 'Arrêter les voleurs', 'Voter les lois', 'Décider de la peine'], e: "Toute personne a le droit de se défendre devant la justice avec l'aide d'un avocat." },
    { q: 'Avant la décision du tribunal, une personne accusée est :', r: ['Présumée innocente', 'Déjà coupable', 'Privée de tous ses droits', "Obligée de quitter le pays"], e: "C'est la présomption d'innocence : on n'est coupable que si la justice le décide." },
    { q: 'Les juges sont indépendants. Qu\'est-ce que cela signifie ?', r: ['Personne ne leur dicte leur décision', 'Ils inventent leurs propres lois', 'Ils travaillent sans aucune règle', 'Ils obéissent au maire de la ville'], e: "Le Gouvernement ne peut pas donner d'ordre à un juge. Le juge doit seulement suivre la loi." },
    { q: 'Qu\'est-ce que l\'État de droit ?', r: ['Un État où tous respectent la loi', 'Un État sans police ni tribunaux', 'Un État où le chef fait la loi', 'Un État où seuls les riches votent'], e: "Dans un État de droit, même les dirigeants et la police doivent respecter la loi." },
    { q: 'Quels sont les trois pouvoirs séparés en France ?', r: ['Législatif, exécutif, judiciaire', 'Police, armée, pompiers', 'Commune, département, région', 'Presse, école, hôpital'], e: "Le Parlement vote les lois, le Gouvernement les applique, les juges rendent la justice." },
    { q: 'Pourquoi les trois pouvoirs sont-ils séparés ?', r: ['Pour éviter les abus de pouvoir', "Pour payer moins d'impôts", 'Pour voter plus souvent', 'Pour avoir plus de ministres'], e: "Si une seule personne avait tous les pouvoirs, les libertés seraient en danger." },
    { q: 'Quel tribunal juge les crimes les plus graves, comme un meurtre ?', r: ["La cour d'assises", 'Le conseil municipal', 'Le conseil de prud\'hommes', 'Le tribunal de commerce'], e: "À la cour d'assises, des citoyens tirés au sort, les jurés, jugent avec des juges." },
    { q: "Une administration ne répond jamais aux lettres d'Ana. Qui peut l'aider gratuitement ?", r: ['Le Défenseur des droits', "La cour d'assises", 'Le Conseil constitutionnel', "L'Assemblée nationale"], e: 'Le Défenseur des droits aide en cas de problème avec un service public ou de discrimination. Il a des délégués partout en France.' },
    { q: 'Une personne n\'est pas d\'accord avec un jugement. Que peut-elle faire en général ?', r: ['Faire appel', 'Payer le juge', 'Changer la loi', 'Ignorer le jugement'], e: "Faire appel veut dire demander à d'autres juges d'étudier l'affaire une deuxième fois." },
  ],
  // 7. Communes, départements, régions
  [
    { q: 'Combien y a-t-il de régions en France, avec l\'outre-mer ?', r: ['18', '5', '50', '101'], e: "La France a 18 régions : 13 en métropole et 5 en outre-mer." },
    { q: 'Combien y a-t-il de départements en France ?', r: ['101', '27', '250', '577'], e: "Il y a 101 départements : 96 en métropole et 5 en outre-mer." },
    { q: 'Combien de communes existe-t-il en France ?', r: ['Environ 35 000', 'Environ 500', 'Environ 3 000', 'Environ 300 000'], e: "La France a environ 35 000 communes. Beaucoup sont de petits villages." },
    { q: 'Comment un préfet est-il choisi ?', r: ['Il est nommé par le président', 'Il est élu par les habitants', 'Il est choisi par les maires', 'Il est tiré au sort'], e: "Le préfet représente l'État dans le département. Il travaille à la préfecture." },
    { q: 'Qui s\'occupe du bâtiment de l\'école primaire du quartier ?', r: ['La commune', 'La région', 'Le département', "L'Union européenne"], e: "La commune construit et entretient les écoles maternelles et élémentaires." },
    { q: 'Qui s\'occupe des bâtiments des collèges ?', r: ['Le département', 'La commune', 'La région', "L'Assemblée nationale"], e: "Pour retenir : commune et écoles, département et collèges, région et lycées." },
    { q: 'Qui s\'occupe des lycées et des trains régionaux ?', r: ['La région', 'La commune', 'Le département', 'Le tribunal'], e: "La région gère les lycées et les trains régionaux, les TER." },
    { q: 'Quelle est la durée du mandat du maire et du conseil municipal ?', r: ['6 ans', '2 ans', '3 ans', '10 ans'], e: "Les élections municipales ont lieu tous les 6 ans." },
    { q: 'Qui élit le maire ?', r: ['Le conseil municipal', 'Le préfet', 'Le Gouvernement', 'Les députés'], e: "Les habitants élisent le conseil municipal, puis les conseillers élisent le maire." },
    { q: 'Comment le territoire français est-il organisé ?', r: ['En communes, départements et régions', 'En royaumes, duchés et villages', 'En États, provinces et cantons', 'En comtés, districts et paroisses'], e: "Une région regroupe plusieurs départements, et un département regroupe beaucoup de communes." },
  ],
  // 8. L'Union européenne
  [
    { q: 'Combien de pays font partie de l\'Union européenne ?', r: ['27', '10', '35', '50'], e: "L'Union européenne compte 27 pays depuis le départ du Royaume-Uni." },
    { q: 'Comment est le drapeau européen ?', r: ['Bleu avec des étoiles jaunes', 'Rouge avec des étoiles blanches', 'Vert avec une étoile rouge', 'Blanc avec un cercle bleu'], e: "Le drapeau européen est bleu, avec un cercle d'étoiles jaunes." },
    { q: 'Combien d\'étoiles y a-t-il sur le drapeau européen ?', r: ['12', '6', '27', '50'], e: "Il y a toujours 12 étoiles. Ce nombre représente l'unité, pas le nombre de pays." },
    { q: 'Quelle est la devise de l\'Union européenne ?', r: ['Unie dans la diversité', 'Liberté, Égalité, Fraternité', 'Un pour tous, tous pour un', 'Plus vite, plus haut, plus fort'], e: "Cette devise dit que les pays sont unis, avec leurs langues et leurs cultures différentes." },
    { q: 'Quel est l\'hymne de l\'Union européenne ?', r: ["L'Ode à la joie", 'La Marseillaise', 'Le Chant des partisans', 'Le Boléro'], e: "La musique de l'Ode à la joie a été écrite par Beethoven." },
    { q: "Pourquoi la France et l'Allemagne ont-elles voulu construire l'Europe après 1945 ?", r: ['Pour garder la paix', 'Pour avoir un seul roi', 'Pour parler la même langue', 'Pour avoir la même équipe'], e: "Après deux guerres mondiales, ces pays ont choisi de travailler ensemble. On fête l'Europe chaque année, le 9 mai." },
    { q: 'Quel pays a quitté l\'Union européenne en 2020 ?', r: ['Le Royaume-Uni', "L'Espagne", 'La Pologne', 'La Grèce'], e: "Ce départ s'appelle le Brexit. Les Britanniques l'ont décidé par un vote." },
    { q: 'Quel pays n\'est pas membre de l\'Union européenne ?', r: ['La Suisse', "L'Italie", 'Le Portugal', 'La Belgique'], e: "La Suisse est au centre de l'Europe, mais elle n'est pas dans l'Union européenne." },
    { q: 'Quel pays a fondé l\'Union européenne avec la France ?', r: ["L'Allemagne", "L'Espagne", 'La Suède', 'La Pologne'], e: "Les six pays fondateurs sont la France, l'Allemagne, l'Italie, la Belgique, les Pays-Bas et le Luxembourg." },
    { q: 'Depuis quelle année paie-t-on avec des pièces et des billets en euros ?', r: ['2002', '1945', '1981', '2015'], e: "Les pièces et les billets en euros ont remplacé le franc en 2002." },
  ],
  // 9. Les institutions européennes
  [
    { q: 'Dans quelle ville française est le siège du Parlement européen ?', r: ['Strasbourg', 'Paris', 'Marseille', 'Lille'], e: "Le Parlement européen a son siège à Strasbourg, en Alsace, près de l'Allemagne." },
    { q: 'Où est le siège de la Commission européenne ?', r: ['À Bruxelles', 'À Madrid', 'À Genève', 'À Lisbonne'], e: "La Commission européenne est à Bruxelles, en Belgique." },
    { q: 'Qui élit les députés européens ?', r: ["Les citoyens de l'Union européenne", 'Les présidents des pays membres', 'Les ministres des pays membres', 'Les maires des grandes villes'], e: "Les citoyens de chaque pays de l'Union européenne élisent leurs députés européens." },
    { q: 'À quelle fréquence ont lieu les élections européennes ?', r: ['Tous les 5 ans', 'Tous les ans', 'Tous les 2 ans', 'Tous les 10 ans'], e: "Les députés européens sont élus pour 5 ans. Le dernier vote a eu lieu en 2024." },
    { q: 'Quel traité a créé l\'Union européenne ?', r: ['Le traité de Maastricht', 'Le traité de Versailles', 'Le traité des Pyrénées', 'Le traité de Verdun'], e: "Ce traité porte le nom d'une ville des Pays-Bas, Maastricht, où il a été signé." },
    { q: 'En quelle année le traité de Maastricht a-t-il été signé ?', r: ['1992', '1918', '1945', '2010'], e: "Signé en 1992, il a créé l'Union européenne et préparé l'arrivée de l'euro." },
    { q: 'Quel est le rôle du Parlement européen ?', r: ['Voter les lois européennes', 'Élire le président français', 'Choisir les maires', "Diriger l'armée française"], e: "Le Parlement européen vote les lois européennes avec les ministres des pays membres." },
    { q: 'Quelle condition faut-il remplir pour voter aux élections européennes en France ?', r: ["Être citoyen d'un pays de l'Union", 'Être né à Strasbourg', 'Parler au moins trois langues', 'Avoir vécu dans plusieurs pays'], e: "Il faut aussi avoir 18 ans et être inscrit sur les listes électorales." },
    { q: 'Que fait la Commission européenne ?', r: ['Elle propose des lois européennes', 'Elle juge les voleurs', 'Elle élit les députés français', 'Elle organise les Jeux olympiques'], e: "La Commission propose les lois. Ensuite, le Parlement européen et les pays membres décident." },
    { q: 'Que permet l\'espace Schengen ?', r: ['De passer les frontières facilement', 'De voter dans tous les pays', "De ne plus payer d'impôts", 'De changer de nationalité'], e: "Dans l'espace Schengen, on voyage d'un pays à l'autre sans contrôle régulier aux frontières." },
  ],
  // 10. Révision finale
  [
    { q: 'Quel texte organise les pouvoirs en France ?', r: ['La Constitution', 'Le Code de la route', 'Le Code du travail', 'La Marseillaise'], e: "La Constitution est le texte le plus important. Toutes les lois doivent la respecter." },
    { q: 'Qui vérifie que les lois respectent la Constitution ?', r: ['Le Conseil constitutionnel', 'Le conseil municipal', 'Le conseil de classe', 'Le conseil de prud\'hommes'], e: "Si une loi ne respecte pas la Constitution, le Conseil constitutionnel peut la refuser." },
    { q: 'Qui vote les lois en France ?', r: ['Les députés et les sénateurs', 'Les juges et les avocats', 'Les préfets et les maires', 'Les policiers et les gendarmes'], e: "Les députés et les sénateurs forment le Parlement. Ils votent les lois au nom du peuple." },
    { q: 'Que fait le Premier ministre ?', r: ['Il dirige le Gouvernement', 'Il dirige les tribunaux', 'Il préside le Sénat', 'Il commande les maires'], e: "Le Premier ministre dirige le Gouvernement et fait appliquer les lois." },
    { q: 'Quel est le rôle principal du département ?', r: ["L'aide sociale", 'La défense du pays', 'La monnaie', 'La justice'], e: "Le département aide les familles, les enfants, les personnes âgées et les personnes handicapées." },
    { q: 'Un étranger d\'un pays hors de l\'Union européenne peut-il voter aux municipales ?', r: ['Non, sauf s\'il devient français', 'Oui, après un an en France', "Oui, s'il paie des impôts", "Oui, s'il a un travail"], e: "Les Français votent à toutes les élections. Les citoyens de l'Union votent aussi aux municipales et aux européennes." },
    { q: 'À quoi sert un parti politique ?', r: ['À défendre des idées aux élections', 'À juger les voleurs au tribunal', 'À distribuer le courrier du pays', 'À diriger les écoles du quartier'], e: "Il existe plusieurs partis en France. Chacun est libre d'en choisir un, d'en créer un ou de n'en avoir aucun." },
    { q: 'Quelle institution s\'occupe de l\'euro ?', r: ['La Banque centrale européenne', 'La mairie de Paris', 'Le Conseil constitutionnel', 'La Sécurité sociale'], e: "La Banque centrale européenne est à Francfort, en Allemagne." },
    { q: 'Une décision de la mairie vous semble contraire à la loi. Que pouvez-vous faire ?', r: ['Demander à un juge de décider', 'Casser la porte de la mairie', 'Ne plus respecter aucune loi', 'Rien, la mairie a toujours raison'], e: "Dans un État de droit, l'État et les mairies respectent aussi la loi. Un juge peut annuler leur décision." },
    { q: 'Que peut faire un maire ?', r: ['Célébrer un mariage', 'Voter les lois du pays', 'Juger un crime', 'Nommer les ministres'], e: "Le maire célèbre les mariages, s'occupe des écoles et de la vie de la commune." },
  ],
];

export default NIVEAUX;
