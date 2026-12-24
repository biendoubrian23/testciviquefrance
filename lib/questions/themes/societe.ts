import type { QuestionSource } from '../types';

/** Vivre dans la société française. */
const NIVEAUX: QuestionSource[][] = [
  // 1. Les bases
  [
    { q: 'Quel numéro appelle-t-on pour les pompiers ?', r: ['Le 18', 'Le 15', 'Le 17', 'Le 36'], e: "Le 18 est gratuit, jour et nuit. On l'appelle pour un incendie ou un accident." },
    { q: 'Quel est l\'âge de la majorité en France ?', r: ['18 ans', '16 ans', '20 ans', '21 ans'], e: "À 18 ans, on devient majeur : on peut voter et signer un contrat seul." },
    { q: 'La carte Vitale sert à :', r: ['Rembourser les soins', 'Payer le train', 'Conduire une voiture', 'Voter à la mairie'], e: "On la montre chez le médecin et à la pharmacie pour être remboursé plus vite." },
    { q: 'Où va un enfant de 4 ans ?', r: ["À l'école maternelle", 'Au collège', 'Au lycée', "À l'université"], e: "L'école maternelle accueille les enfants de 3 à 6 ans." },
    { q: 'Que célèbre-t-on le 1er mai ?', r: ['La fête du Travail', 'La fête nationale', 'Le Nouvel An', 'La fête des Pères'], e: "Le 1er mai est un jour férié. On offre souvent du muguet, une petite fleur blanche." },
    { q: 'Où achète-t-on des médicaments ?', r: ['À la pharmacie', 'À la boulangerie', 'À la mairie', 'À la gare'], e: "Une croix verte signale les pharmacies. Certains médicaments demandent une ordonnance du médecin." },
    { q: 'Que signe-t-on quand on commence un travail ?', r: ['Un contrat de travail', 'Un acte de naissance', 'Une ordonnance', 'Un contrat de mariage'], e: "Le contrat dit quel est le travail, le salaire et les horaires. Il faut le lire avant de signer." },
    { q: 'Où se célèbre un mariage reconnu par la loi ?', r: ['À la mairie', 'À la préfecture', 'À la banque', 'Au commissariat'], e: "Seul le mariage à la mairie est reconnu par l'État. Une cérémonie religieuse est possible après." },
    { q: 'Que paie un locataire chaque mois à son propriétaire ?', r: ['Un loyer', 'Un salaire', 'Une amende', 'Une retraite'], e: "Le locataire paie un loyer pour habiter le logement. Il peut demander une quittance, qui prouve le paiement." },
    { q: 'Quel organisme aide à trouver un emploi ?', r: ['France Travail', 'La préfecture', "L'Assurance maladie", 'La gendarmerie'], e: "France Travail s'appelait avant Pôle emploi. Ses services sont gratuits." },
  ],
  // 2. S'installer et se loger
  [
    { q: 'Pour louer un logement, le contrat (le bail) doit être :', r: ['Écrit et signé', 'Dit au téléphone', 'Écrit par un voisin', 'Gardé secret'], e: "Le bail est signé par le propriétaire et le locataire. Chacun garde un exemplaire." },
    { q: 'À quoi sert l\'état des lieux ?', r: ["À noter l'état du logement", "À fixer le prix de l'eau", 'À choisir ses voisins', "À changer d'adresse"], e: "On le fait à l'arrivée et au départ. On compare les deux pour voir s'il y a des dégâts." },
    { q: 'Vous quittez un logement en bon état et sans dette. Que devient le dépôt de garantie ?', r: ['Le propriétaire le rend', 'La mairie le garde', 'Le voisin le reçoit', 'Il est perdu'], e: "Le dépôt de garantie est l'argent donné à l'arrivée. Le propriétaire doit le rendre s'il n'y a pas de dégâts." },
    { q: 'Le propriétaire peut-il entrer chez son locataire sans prévenir ?', r: ["Non, il faut l'accord du locataire", 'Oui, une fois par mois', "Oui, s'il a gardé une clé", "Oui, quand le locataire est absent"], e: "Le logement loué est le domicile du locataire. La loi protège sa vie privée." },
    { q: 'Un locataire veut quitter son logement. Que doit-il faire ?', r: ['Prévenir le propriétaire par écrit', 'Laisser la clé à un voisin', 'Arrêter de payer le loyer', 'Vendre les meubles du propriétaire'], e: "Il doit respecter un délai, le préavis : 1 ou 3 mois selon le logement et la ville." },
    { q: 'Que veut dire la « trêve hivernale » ?', r: ["On n'expulse pas les locataires", 'On ne paie pas le loyer', 'On ne chauffe pas le logement', 'On ne peut pas déménager'], e: "Du 1er novembre au 31 mars, un locataire ne peut presque jamais être expulsé. Il doit quand même payer son loyer." },
    { q: 'Un propriétaire refuse de louer à Awa à cause de son origine. Que dit la loi ?', r: ["C'est interdit", "C'est permis chez soi", "C'est permis sans contrat", "C'est permis en ville"], e: "C'est une discrimination. Awa peut porter plainte ou contacter le Défenseur des droits." },
    { q: 'Quelle assurance un locataire doit-il avoir ?', r: ["L'assurance habitation", "L'assurance voyage", "L'assurance-vie", "L'assurance chômage"], e: "Elle paie les dégâts en cas d'incendie ou de fuite d'eau. Le propriétaire peut demander une attestation." },
    { q: 'Qui peut aider à payer le loyer quand on a peu d\'argent ?', r: ['La CAF', 'Le commissariat', 'La Banque de France', "L'ambassade"], e: "La Caisse d'allocations familiales (CAF) peut verser une aide au logement, selon les revenus et la situation." },
    { q: 'Qu\'est-ce qu\'un logement social (HLM) ?', r: ['Un logement au loyer plus bas', 'Un logement sans loyer', 'Un hôtel pour touristes', 'Un bureau de la mairie'], e: "Les logements sociaux sont pour les personnes aux revenus modestes. Il faut faire une demande, et l'attente peut être longue." },
  ],
  // 3. Les démarches
  [
    { q: "Où un Français demande-t-il sa carte d'identité ?", r: ['À la mairie', 'À la banque', 'À France Travail', 'Au tribunal'], e: 'On dépose la demande à la mairie, comme pour le passeport. On y déclare aussi les naissances.' },
    { q: 'Quand faut-il déclarer la naissance d\'un bébé ?', r: ['Dans les 5 jours', 'Dans les 6 mois', 'Dans les 2 ans', "Avant l'entrée à l'école"], e: "Après 5 jours, il faut passer par un tribunal. C'est plus long et plus compliqué." },
    { q: 'Quelle administration s\'occupe des titres de séjour ?', r: ['La préfecture', 'La mairie', 'France Travail', 'La Poste'], e: "La préfecture étudie les demandes. Beaucoup de démarches se font maintenant sur Internet." },
    { q: 'À quoi sert un titre de séjour ?', r: ['À vivre en France légalement', 'À voter pour le président', 'À conduire une voiture', 'À voyager gratuitement'], e: "Le titre de séjour donne le droit de vivre en France. Il faut penser à le renouveler avant sa date de fin." },
    { q: 'Lina a une carte de séjour de 4 ans et elle déménage. Que doit-elle faire ?', r: ['Déclarer sa nouvelle adresse', 'Attendre la fin de sa carte', "Repasser l'examen civique", 'Rendre sa carte à la mairie'], e: "Elle a 3 mois pour déclarer sa nouvelle adresse. La démarche se fait en ligne." },
    { q: 'Vous avez le permis et une voiture. Que faut-il encore pour conduire ?', r: ['Une assurance', "Une lettre du maire", "Un diplôme de mécanicien", 'Un contrat de travail'], e: "Assurer sa voiture est obligatoire. L'assurance aide les victimes en cas d'accident." },
    { q: 'Pour avoir le permis de conduire, que faut-il réussir avant la conduite ?', r: ['Le code de la route', 'Le baccalauréat', 'Un test de natation', "Un examen d'anglais"], e: "L'examen du code vérifie que l'on connaît les panneaux et les règles de la route." },
    { q: 'Quel site officiel explique les démarches en France ?', r: ['service-public.gouv.fr', 'wikipedia.org', 'leboncoin.fr', 'facebook.com'], e: "Les sites officiels de l'État finissent souvent par « .gouv.fr ». L'information y est gratuite." },
    { q: 'Quel papier peut prouver votre adresse ?', r: ["Une facture d'électricité", 'Un ticket de supermarché', 'Une carte de fidélité', "Un billet de train"], e: "On appelle cela un justificatif de domicile. Une quittance de loyer est aussi acceptée." },
    { q: 'On vous a volé vos papiers dans le bus. Où aller en premier ?', r: ['Au commissariat', "À l'école", 'À France Travail', 'Au tribunal'], e: "La police ou la gendarmerie enregistre le vol. Ce document aide ensuite à refaire vos papiers." },
  ],
  // 4. Se soigner
  [
    { q: 'Quel numéro permet d\'appeler le SAMU ?', r: ['Le 15', 'Le 17', 'Le 20', 'Le 36'], e: "Le 15 répond jour et nuit pour une urgence médicale grave." },
    { q: 'Vous êtes un peu malade, sans urgence. Qui faut-il voir en premier ?', r: ['Le médecin traitant', 'Les pompiers', "Les urgences de l'hôpital", 'Le SAMU'], e: "Les urgences sont pour les cas graves. Pour un rhume, le médecin traitant suffit." },
    { q: 'Quel est le rôle du médecin traitant ?', r: ['Il suit la santé du patient', 'Il vend les médicaments', 'Il rembourse les soins', "Il conduit l'ambulance"], e: "On choisit soi-même son médecin traitant. Avec lui, on est mieux remboursé." },
    { q: 'Quand doit-on aller aux urgences de l\'hôpital ?', r: ['Pour un problème grave', 'Pour un petit rhume', 'Pour un vaccin de voyage', 'Pour un certificat de sport'], e: "On y va par exemple pour une forte douleur à la poitrine ou une grosse blessure." },
    { q: 'Quel organisme rembourse une partie des frais de santé ?', r: ["L'Assurance maladie", 'France Travail', 'La préfecture', 'La mairie'], e: "L'Assurance maladie fait partie de la Sécurité sociale. Son site s'appelle ameli.fr." },
    { q: "L'Assurance maladie ne rembourse pas tout. Qui peut payer le reste ?", r: ['La mutuelle santé', 'La préfecture', 'France Travail', 'Le médecin traitant'], e: "On paie sa mutuelle chaque mois. Dans une entreprise privée, l'employeur en propose une et paie au moins la moitié." },
    { q: 'Pourquoi certains vaccins sont-ils obligatoires pour les enfants ?', r: ['Pour les protéger et protéger les autres', 'Pour les faire grandir plus vite', "Pour avoir de meilleures notes à l'école", 'Pour voyager sans passeport'], e: "Les vaccins évitent des maladies graves. L'école ou la crèche demande de prouver que l'enfant est vacciné." },
    { q: 'Votre médecin peut-il parler de votre maladie à votre patron ?', r: ["Non, c'est secret", "Oui, s'il le demande", 'Oui, par téléphone', "Oui, si c'est grave"], e: "C'est le secret médical. Le patron sait que vous êtes absent, mais pas pourquoi." },
    { q: 'Qui peut utiliser un moyen de contraception en France ?', r: ['Toute personne qui le souhaite', 'Seulement les femmes mariées', 'Seulement les plus de 30 ans', 'Seulement les Français'], e: "Une personne mineure peut aussi demander une contraception, sans l'accord de ses parents." },
    { q: 'Pour une personne qui travaille en France, être inscrite à l\'Assurance maladie est :', r: ['Obligatoire', 'Interdit', 'Réservé aux Français', 'Réservé aux malades'], e: "Chacun cotise selon ses revenus, et chacun est aidé quand il est malade. C'est la solidarité." },
  ],
  // 5. Travailler
  [
    { q: 'Qui décide du montant du salaire minimum, le SMIC ?', r: ["L'État", 'Le maire', 'Chaque patron', 'La banque'], e: 'Le SMIC est le même pour tous les métiers. Un salarié adulte ne peut pas être payé moins.' },
    { q: 'Quelle est la durée légale du travail par semaine ?', r: ['35 heures', '20 heures', '45 heures', '60 heures'], e: "Pour un temps plein, la durée légale est de 35 heures. Au-delà, ce sont des heures supplémentaires." },
    { q: 'Travailler sans être déclaré, « au noir », est :', r: ['Interdit', 'Permis le week-end', 'Permis entre amis', 'Permis pour les étudiants'], e: "Sans déclaration, le salarié est mal protégé : ce travail ne compte ni pour le chômage, ni pour la retraite." },
    { q: 'Quelle est la mission de France Travail ?', r: ['Aider à trouver un emploi', 'Payer les retraites', 'Juger les employeurs', 'Donner des titres de séjour'], e: "France Travail aide aussi les entreprises à recruter et verse les allocations chômage." },
    { q: 'Vous cherchez un emploi. Quelle est la première démarche ?', r: ["S'inscrire à France Travail", 'Écrire au président', 'Aller au tribunal', 'Appeler la préfecture'], e: "L'inscription se fait sur Internet. Un conseiller vous aide ensuite à chercher." },
    { q: 'Qu\'est-ce qu\'un CDI ?', r: ['Un contrat sans date de fin', 'Un contrat de trois mois', 'Un contrat sans salaire', "Un contrat pour l'été"], e: "CDI veut dire « contrat à durée indéterminée ». Un CDD a une date de fin." },
    { q: 'En général, à partir de quel âge peut-on travailler ?', r: ['16 ans', '8 ans', '10 ans', '12 ans'], e: "Il y a des exceptions, comme de petits travaux dès 14 ans pendant les vacances, avec une autorisation." },
    { q: 'Une femme mariée veut créer son entreprise. Que dit la loi ?', r: ['Elle décide seule', 'Son mari doit signer', 'Son père doit accepter', "C'est réservé aux hommes"], e: "Les femmes et les hommes ont les mêmes droits : travailler, ouvrir un compte, créer une entreprise." },
    { q: 'Un étranger en situation régulière veut ouvrir un restaurant. Est-ce possible ?', r: ['Oui, si son titre le permet', "Non, c'est réservé aux Français", 'Non, sauf dans un village', "Oui, et sans payer d'impôts"], e: "Certains titres de séjour permettent de créer une entreprise. Il faut vérifier avant de commencer." },
    { q: 'Quel document l\'employeur donne-t-il chaque mois avec le salaire ?', r: ['Le bulletin de paie', 'Le livret de famille', 'La carte grise', 'Le bail'], e: "On l'appelle aussi « fiche de paie ». Il faut garder toutes ses fiches jusqu'à la retraite." },
  ],
  // 6. Les droits au travail
  [
    { q: 'Combien de semaines de congés payés un salarié a-t-il par an ?', r: ['5 semaines', '1 semaine', '2 semaines', '10 semaines'], e: "Chaque salarié a droit à 5 semaines de congés payés pour une année complète de travail." },
    { q: 'Quels conflits le conseil de prud\'hommes juge-t-il ?', r: ['Entre salarié et employeur', 'Entre locataire et propriétaire', 'Entre mari et femme', 'Entre deux voisins'], e: "On y va par exemple pour un salaire non payé ou un licenciement injuste." },
    { q: 'Que permet le droit de grève ?', r: ["D'arrêter le travail pour protester", 'De partir en vacances sans prévenir', 'De prendre la place du patron', "De travailler moins d'heures à vie"], e: "Les salariés arrêtent le travail ensemble pour défendre une demande. Ils ne sont pas payés pendant la grève." },
    { q: 'Un salarié veut entrer dans un syndicat. Que dit la loi ?', r: ['Il est libre de le faire', 'Son patron doit accepter', "C'est interdit", "C'est obligatoire"], e: "Un syndicat défend les droits des salariés. L'employeur ne peut pas punir un salarié pour cela." },
    { q: 'Un salarié fait des heures supplémentaires. Que doit faire l\'employeur ?', r: ['Les payer ou donner du repos', 'Le remercier, sans le payer', 'Les payer moins cher', "Les cacher à l'État"], e: "Les heures supplémentaires sont mieux payées que les heures normales." },
    { q: 'Un employeur peut-il renvoyer une femme parce qu\'elle est enceinte ?', r: ["Non, c'est interdit", "Oui, s'il la prévient", 'Oui, après trois mois', "Oui, dans une petite entreprise"], e: "La loi protège les femmes enceintes. Après le congé maternité, la salariée retrouve son emploi." },
    { q: 'Pour le même travail, une femme et un homme doivent recevoir :', r: ['Le même salaire', "Un salaire selon l'âge", 'Un salaire selon la famille', 'Un salaire selon la religion'], e: "La loi impose un salaire égal pour un travail égal." },
    { q: 'Au travail, un chef insulte Sofia tous les jours. Que peut-elle faire ?', r: ["Demander de l'aide et porter plainte", 'Se taire, car le chef a raison', 'Rien, le chef fait ce qu\'il veut', 'Se venger sur ses collègues'], e: "C'est du harcèlement, et la loi le punit. Sofia peut en parler au médecin du travail ou à un syndicat." },
    { q: 'Vous êtes malade et ne pouvez pas travailler. Que faut-il envoyer à l\'employeur ?', r: ["L'arrêt de travail", "L'ordonnance", 'La carte Vitale', "Le livret de famille"], e: "Le médecin donne l'arrêt de travail. Il faut l'envoyer vite, dans les 48 heures." },
    { q: 'Quelle condition faut-il remplir pour toucher les allocations chômage ?', r: ['Avoir déjà travaillé', 'Avoir plus de 50 ans', 'Avoir trois enfants', 'Être propriétaire'], e: "Il faut avoir travaillé assez longtemps, être inscrit à France Travail et chercher un emploi." },
  ],
  // 7. La famille
  [
    { q: 'À partir de quel âge peut-on se marier en France ?', r: ['18 ans', '14 ans', '16 ans', '25 ans'], e: "Les deux personnes doivent avoir 18 ans. C'est la même règle pour les femmes et les hommes." },
    { q: 'Peut-on être marié à deux personnes en même temps ?', r: ["Non, c'est interdit", 'Oui, avec leur accord', 'Oui, après 40 ans', 'Oui, dans deux villes'], e: "La polygamie est interdite en France. Il faut divorcer avant de se remarier." },
    { q: "Que faut-il pour qu'un mariage à la mairie soit valable ?", r: ["L'accord libre des deux personnes", "L'accord écrit des parents", "La présence d'un religieux", 'Une fête avec la famille'], e: "Chacun doit dire oui sans être forcé. Le mariage forcé est interdit, et un juge peut l'annuler." },
    { q: 'Deux femmes peuvent-elles se marier ensemble en France ?', r: ['Oui, la loi le permet', 'Non, jamais', 'Seulement à Paris', "Seulement à l'étranger"], e: "Depuis 2013, deux femmes ou deux hommes peuvent se marier." },
    { q: 'Après un divorce, qui décide pour l\'enfant, en général ?', r: ['Les deux parents', 'Le père seul', 'La mère seule', 'Les grands-parents'], e: "Les parents gardent tous les deux l'autorité parentale : école, santé, éducation. Un juge peut décider autrement." },
    { q: 'Quelle est l\'obligation des parents envers leur enfant ?', r: ["Le protéger et l'éduquer", 'Lui choisir un mari', 'Lui donner une religion', 'Lui trouver un travail'], e: "C'est l'autorité parentale. Les parents s'occupent de la santé, de la sécurité et de l'éducation de l'enfant." },
    { q: 'Un parent peut-il frapper son enfant pour l\'éduquer ?', r: ["Non, la loi l'interdit", 'Oui, à la maison', "Oui, s'il désobéit", 'Oui, avant 10 ans'], e: "L'éducation doit se faire sans violence, ni avec des coups, ni avec des insultes." },
    { q: 'Dans un couple marié, qui peut demander le divorce ?', r: ['La femme ou le mari', 'Le mari seulement', 'Les parents du couple', 'Le maire seulement'], e: "Le divorce est un droit pour les deux. Il peut se faire avec ou sans l'accord de l'autre." },
    { q: 'Qu\'est-ce que le pacs ?', r: ['Un contrat entre deux adultes', 'Une aide pour les bébés', 'Un contrat de travail', 'Un diplôme de français'], e: "Le pacs organise la vie en couple. Il est plus simple que le mariage et se signe souvent à la mairie." },
    { q: 'Qui peut demander un congé parental pour s\'occuper d\'un jeune enfant ?', r: ['Le père ou la mère', 'La mère seulement', 'Le père seulement', 'Les grands-parents'], e: "Le père et la mère ont le même droit. Il faut travailler dans l'entreprise depuis au moins un an." },
  ],
  // 8. L'école
  [
    { q: 'À quel âge commence l\'instruction obligatoire ?', r: ['3 ans', '5 ans', '7 ans', '8 ans'], e: "Depuis 2019, l'instruction est obligatoire dès 3 ans, à l'école maternelle." },
    { q: "Noé a 14 ans et veut arrêter l'école pour travailler. Que dit la loi ?", r: ["Il doit continuer jusqu'à 16 ans", 'Il peut arrêter dès maintenant', 'Son futur patron décide', 'Ses parents décident seuls'], e: "L'instruction est obligatoire de 3 à 16 ans. Ensuite, un jeune doit encore se former ou travailler jusqu'à 18 ans." },
    { q: 'Où inscrit-on son enfant à l\'école publique pour la première fois ?', r: ['À la mairie', 'À la préfecture', 'Au commissariat', 'À France Travail'], e: "La mairie indique l'école du quartier. Ensuite, on rencontre le directeur ou la directrice." },
    { q: 'Quel diplôme passe-t-on à la fin du collège ?', r: ['Le brevet', 'Le baccalauréat', 'La licence', 'Le master'], e: "Les élèves passent le brevet en classe de troisième, vers 14 ou 15 ans." },
    { q: 'À quoi sert le baccalauréat ?', r: ["À entrer à l'université", 'À conduire une voiture', 'À voter plus tôt', 'À entrer au collège'], e: 'On passe « le bac » à la fin du lycée, en général vers 18 ans.' },
    { q: 'Où vont les élèves juste après l\'école élémentaire ?', r: ['Au collège', 'Au lycée', "À l'université", 'À la crèche'], e: "L'ordre est : école maternelle, école élémentaire, collège, puis lycée." },
    { q: 'Un enfant ne parle pas encore français. Peut-il aller à l\'école ?', r: ['Oui, et il y sera aidé', "Non, il doit d'abord apprendre", "Non, pas avant 10 ans", 'Oui, si ses parents paient'], e: "L'école accueille tous les enfants. Des cours de français existent pour les élèves qui arrivent en France." },
    { q: 'Qui peut manger à la cantine de l\'école ?', r: ['Tous les élèves inscrits', 'Seulement les Français', 'Seulement les bons élèves', 'Seulement les plus grands'], e: "Dans beaucoup de villes, le prix dépend des revenus de la famille." },
    { q: 'Quel motif d\'absence l\'école accepte-t-elle ?', r: ['Une maladie', 'Un anniversaire', 'Un match à la télévision', 'Un billet d\'avion moins cher'], e: "Les parents doivent prévenir l'école vite et donner la raison de l'absence." },
    { q: 'Que peuvent faire les parents d\'élèves ?', r: ["Être élus au conseil d'école", 'Changer les notes', 'Renvoyer un professeur', 'Choisir les leçons'], e: "Des parents sont élus chaque année. Ils représentent les familles et parlent de la vie de l'école." },
  ],
  // 9. La vie quotidienne
  [
    { q: 'Où peut-on déposer un lave-vaisselle cassé ?', r: ['À la déchetterie', 'Sur le trottoir', 'Dans la forêt', 'Dans la poubelle jaune'], e: "Le magasin qui vous livre un appareil neuf doit aussi reprendre l'ancien gratuitement." },
    { q: 'Quel numéro permet d\'appeler la police ?', r: ['Le 17', 'Le 15', 'Le 18', 'Le 36'], e: "Le 17 est pour les urgences : un vol, une agression, un danger. L'appel est gratuit." },
    { q: 'Quand ont lieu les vacances scolaires de Noël ?', r: ['En décembre et janvier', 'En février et mars', 'En juillet et août', 'En octobre et novembre'], e: "Elles durent deux semaines, avec Noël et le Nouvel An." },
    { q: 'Votre voisin met la musique très fort toutes les nuits. Que dit la loi ?', r: ["Il n'en a pas le droit", 'Il est libre chez lui', "C'est permis le samedi", "C'est permis avant minuit"], e: "Le bruit qui gêne les voisins peut être puni d'une amende. On commence par en parler calmement." },
    { q: 'Vous achetez une robe sur Internet et vous changez d\'avis. Que dit la loi ?', r: ['Vous avez 14 jours pour la rendre', 'Vous avez 2 ans pour la rendre', 'Vous devez la garder', 'Vous devez la donner'], e: "Pour un achat en ligne, on a en général 14 jours pour changer d'avis, sans donner de raison." },
    { q: 'En voiture, qui doit mettre sa ceinture ?', r: ['Tout le monde', 'Seulement le conducteur', 'Seulement les enfants', "Seulement les gens à l'avant"], e: "La ceinture est obligatoire à l'avant et à l'arrière. Elle sauve des vies." },
    { q: 'Au volant, tenir son téléphone à la main est :', r: ['Interdit', 'Permis en ville', 'Permis au feu rouge', 'Permis sur autoroute'], e: "On risque une amende et la perte de points sur le permis, même arrêté au feu rouge." },
    { q: 'Quel numéro d\'urgence marche dans toute l\'Union européenne ?', r: ['Le 112', 'Le 100', 'Le 911', 'Le 999'], e: "Le 112 est gratuit. Il permet de joindre les secours en France et dans les autres pays de l'Union." },
    { q: 'À partir de quel âge peut-on acheter de l\'alcool ou des cigarettes ?', r: ['18 ans', '14 ans', '16 ans', '21 ans'], e: "Il est interdit d'en vendre aux mineurs. Le vendeur peut demander une pièce d'identité." },
    { q: 'Un message vous demande votre code de carte bancaire. Que faut-il faire ?', r: ['Ne jamais le donner', 'Répondre très vite', 'Donner la moitié du code', "L'envoyer à un ami"], e: "Votre banque ne demande jamais votre code par message ou par téléphone. C'est une arnaque." },
  ],
  // 10. Révision finale
  [
    { q: 'Pour quelle situation appelle-t-on un numéro d\'urgence ?', r: ['Une personne en danger', 'Une question sur les impôts', 'Une panne de télévision', 'Un rendez-vous à la mairie'], e: "Les principaux numéros sont le 15, le 17, le 18 et le 112. Il faut dire où l'on est et ce qui se passe." },
    { q: 'Une personne a peu d\'argent et a besoin d\'un avocat. Quelle aide existe ?', r: ["L'aide juridictionnelle", "L'aide au logement", 'La prime de Noël', 'La bourse scolaire'], e: "Avec cette aide, l'État paie l'avocat, en totalité ou en partie, selon les revenus." },
    { q: 'Pour qui l\'école est-elle obligatoire ?', r: ['Pour tous les enfants', 'Pour les Français seulement', 'Pour les garçons seulement', "Pour ceux qui aiment l'école"], e: "Filles et garçons, français ou étrangers : tous les enfants de 3 à 16 ans doivent être instruits." },
    { q: 'Un employeur peut-il payer un salarié adulte moins que le SMIC ?', r: ["Non, c'est interdit", 'Oui, si le salarié accepte', 'Oui, le premier mois', 'Oui, dans un petit commerce'], e: "Le SMIC est le minimum légal. Même si le salarié est d'accord, l'employeur doit le respecter." },
    { q: 'À l\'école et au collège, utiliser son téléphone portable est :', r: ['Interdit', 'Permis en classe', 'Permis à la récréation', 'Obligatoire'], e: "Cette règle aide les élèves à se concentrer. Depuis la rentrée 2026, elle vaut aussi au lycée." },
    { q: 'Vous pensez qu\'un enfant est maltraité. Quel numéro peut vous aider ?', r: ['Le 119', 'Le 36', 'Le 200', 'Le 300'], e: "Le 119 protège les enfants en danger. Il est gratuit, jour et nuit, et l'appel reste secret." },
    { q: 'Des parents refusent toute instruction à leur enfant. Que risquent-ils ?', r: ['Une amende et la prison', 'Rien du tout', 'Un simple courrier', 'La perte de leur logement'], e: "La peine peut aller jusqu'à 6 mois de prison et 7 500 euros d'amende." },
    { q: 'Un propriétaire change la serrure pour faire partir son locataire. Que dit la loi ?', r: ["C'est interdit sans juge", "C'est permis en été", "C'est permis après un retard", "C'est permis avec un témoin"], e: "Seule la justice peut décider une expulsion, même si le locataire ne paie plus son loyer." },
    { q: 'Une personne sans travail a un accident grave. L\'hôpital va-t-il la soigner ?', r: ['Oui, comme tout le monde', 'Non, il faut un salaire', 'Non, il faut être français', 'Oui, si elle paie avant'], e: "En cas d'urgence, l'hôpital soigne toute personne, avec ou sans travail, avec ou sans papiers." },
    { q: 'Un salarié n\'a pas reçu son salaire. À qui peut-il demander justice ?', r: ["Au conseil de prud'hommes", 'Au conseil municipal', "Au conseil d'école", 'Au bureau de poste'], e: "Le conseil de prud'hommes juge les conflits entre salariés et employeurs. L'avocat n'y est pas obligatoire." },
  ],
];

export default NIVEAUX;
