import type { QuestionExamenSource } from './types';

/**
 * Le test de 10 questions d'un visiteur sans compte, dans cet ordre.
 * Réglage voulu : environ 7 sur 10 pour une personne qui vit en France depuis
 * deux ans. Faciles : 1, 2, 4, 6, 10. Moyennes : 3, 7, 9. Difficiles : 5, 8.
 */
const TEST: QuestionExamenSource[] = [
  { theme: 'principes', q: 'Quelle est la devise de la France ?', r: ['Liberté, Égalité, Fraternité', 'Liberté, Travail, Famille', 'Paix, Justice, Solidarité', 'Un pour tous, tous pour un'], e: "C'est la devise de la République. On la lit sur les mairies et les écoles." },
  { theme: 'histoire', q: 'Quelle est la capitale de la France ?', r: ['Paris', 'Lyon', 'Marseille', 'Bordeaux'], e: "Le président, le Gouvernement et le Parlement sont à Paris. C'est aussi la plus grande ville du pays." },
  { theme: 'societe', q: "Quel numéro d'urgence permet d'appeler les pompiers ?", r: ['Le 18', 'Le 15', 'Le 17', 'Le 119'], e: 'Le 18 pour les pompiers, le 15 pour le SAMU, le 17 pour la police. Le 112 marche partout en Europe.' },
  { theme: 'droits', q: "En France, est-ce légal d'être marié à plusieurs personnes en même temps ?", r: ["Non, c'est interdit", 'Oui, avec deux personnes', "Oui, si tout le monde est d'accord", 'Oui, après 30 ans'], e: "La polygamie est interdite en France. Pour se remarier, il faut d'abord divorcer." },
  { theme: 'institutions', q: 'Qui vote les lois ?', r: ['Le Parlement', 'Le président de la République', 'Le Premier ministre', 'Les juges'], e: "Le Parlement, ce sont les députés et les sénateurs. Le président signe la loi, mais il ne la vote pas." },
  { theme: 'societe', q: 'À quoi sert la carte Vitale ?', r: ['À se faire rembourser ses soins', 'À prendre le train', 'À voter aux élections', "À retirer de l'argent"], e: "On la montre chez le médecin et à la pharmacie. L'Assurance maladie rembourse ensuite une partie des soins." },
  { theme: 'histoire', q: 'En quelle année a débuté la Révolution française ?', r: ['En 1789', 'En 1914', 'En 1945', 'En 1958'], e: "Le 14 juillet 1789, le peuple de Paris a pris la Bastille. C'est l'origine de la fête nationale." },
  { theme: 'principes', q: 'Que garantit le principe de laïcité ?', r: ['La liberté de croire ou non', "L'interdiction des religions", 'Une religion pour tout le pays', "L'argent pour construire des églises"], e: "La laïcité ne supprime pas les religions. L'État est neutre, et chacun est libre de croire ou de ne pas croire." },
  { theme: 'droits', q: 'Quelle proposition constitue une obligation ?', r: ['Payer ses impôts', 'Voter aux élections', 'Avoir une religion', 'Entrer dans un syndicat'], e: "Les impôts paient les écoles, les hôpitaux et les routes. Voter est un droit, mais ce n'est pas obligatoire." },
  { theme: 'institutions', q: 'Quelle est la monnaie utilisée en France ?', r: ["L'euro", 'Le franc', 'Le dollar', 'La livre'], e: "Les Français paient en euros depuis 2002. Avant, la monnaie était le franc." },
];

export default TEST;
