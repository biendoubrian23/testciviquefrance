import type { QuestionExamenSource } from './types';

/**
 * Les 10 questions envoyées par e-mail aux inscrits, une à la fois, dans cet
 * ordre : les thèmes alternent. Deux par thème, sans mise en situation.
 * Intitulé de 90 caractères au plus, réponses de 1 à 5 mots.
 */
const RAPPELS: QuestionExamenSource[] = [
  { theme: 'histoire', q: 'Avec quel pays la France a-t-elle sa plus longue frontière ?', r: ['Le Brésil', "L'Espagne", "L'Allemagne", 'La Belgique'], e: "Environ 730 kilomètres ! C'est grâce à la Guyane, un territoire français en Amérique du Sud, juste à côté du Brésil." },
  { theme: 'institutions', q: 'À partir de quel âge peut-on devenir président de la République ?', r: ['18 ans', '25 ans', '35 ans', '40 ans'], e: "Un Français peut être candidat dès 18 ans. Le plus difficile est d'obtenir la signature d'au moins 500 élus." },
  { theme: 'societe', q: "En magasin, vous changez d'avis : le vendeur doit-il vous rembourser ?", r: ["Non, rien ne l'oblige", 'Oui, pendant 14 jours', 'Oui, pendant 30 jours', 'Oui, avec le ticket'], e: "Les 14 jours pour changer d'avis existent pour les achats sur Internet. En magasin, le commerçant décide, sauf si le produit a un défaut." },
  { theme: 'principes', q: "Lequel de ces jours fériés n'est pas une fête religieuse ?", r: ['Le 1er mai', 'Le 15 août', 'Le 1er novembre', 'Le 25 décembre'], e: "Le 1er mai est la fête du Travail. Les trois autres viennent de fêtes chrétiennes : la France est laïque, mais ces jours sont restés fériés." },
  { theme: 'droits', q: "Jeter un mégot dans la rue : combien coûte l'amende ?", r: ['135 euros', '15 euros', '35 euros', '1 000 euros'], e: "C'est 135 euros pour un seul mégot, et encore plus si on paie en retard. Dans la nature, un mégot pollue pendant des années." },
  { theme: 'histoire', q: 'Dans quel pays est née la scientifique Marie Curie ?', r: ['En Pologne', 'En France', 'En Belgique', 'En Suisse'], e: "Elle est venue étudier à Paris, puis elle est devenue française. Elle est la première femme à avoir reçu un prix Nobel." },
  { theme: 'institutions', q: "Quel pays de l'Union européenne a gardé sa propre monnaie ?", r: ['Le Danemark', "L'Italie", 'Le Portugal', 'La Grèce'], e: "Les Danois paient en couronnes. Sur les 27 pays de l'Union européenne, 21 utilisent l'euro, dont la France." },
  { theme: 'droits', q: 'Un vigile de magasin peut-il fouiller votre sac ?', r: ['Oui, avec votre accord', 'Oui, toujours', 'Non, jamais', 'Oui, après 20 heures'], e: "Il peut vous demander d'ouvrir votre sac, mais pas mettre la main dedans sans votre accord. Si vous refusez, il peut appeler la police." },
  { theme: 'societe', q: 'En danger, sans pouvoir parler : à quel numéro envoyer un SMS ?', r: ['Le 114', 'Le 15', 'Le 17', 'Le 18'], e: "Le 114 répond par écrit, jour et nuit. Il aide les personnes sourdes, et aussi les victimes qui ne peuvent pas parler." },
  { theme: 'principes', q: 'Au collège public, un élève peut-il porter une petite croix autour du cou ?', r: ['Oui, si elle est discrète', 'Non, jamais', "Oui, avec l'accord du maire", 'Seulement pendant les fêtes'], e: "La loi interdit aux élèves les signes religieux très visibles. Un petit bijou discret reste permis, pour toutes les religions." },
];

export default RAPPELS;
