import type { QuestionExamenSource } from './types';

/** Le mini examen de 10 questions offert aux inscrits : aucune de ces questions n'est dans les cinq examens. */
const EXTRAIT: QuestionExamenSource[] = [
  { theme: 'principes', q: 'Où peut-on voir la devise de la République ?', r: ['Sur les mairies et les écoles', 'Sur les restaurants', 'Sur les magasins', 'Sur les maisons'], e: '« Liberté, Égalité, Fraternité » est écrit sur beaucoup de bâtiments publics, et aussi sur des pièces de monnaie.' },
  { theme: 'principes', q: 'Que garantit la liberté de circulation ?', r: ['Le droit de se déplacer', 'Le droit de rouler sans permis', 'Le transport gratuit', "Le droit d'entrer chez les autres"], e: "Chacun peut voyager dans le pays et choisir la ville où il veut vivre, en respectant la loi." },
  { theme: 'principes', situation: true, q: "Au travail, Victor insulte souvent Léo parce qu'il est handicapé. Que dit la loi ?", r: ["C'est interdit et puni", "C'est permis entre collègues", "C'est permis si c'est une blague", 'Léo doit changer de bureau'], e: 'Insulter une personne à cause de son handicap est une infraction. Léo peut en parler à son employeur et porter plainte.' },
  { theme: 'institutions', q: 'À partir de quel âge a-t-on le droit de voter ?', r: ['18 ans', '16 ans', '20 ans', '21 ans'], e: "18 ans est l'âge de la majorité en France. Pour voter, il faut aussi être inscrit sur les listes électorales." },
  { theme: 'institutions', q: 'Pour combien de temps est élu le président de la République française ?', r: ['5 ans', '3 ans', '7 ans', '10 ans'], e: "On dit « le quinquennat ». Les citoyens français élisent le président directement." },
  { theme: 'droits', q: 'Que signifie le droit de manifester ?', r: ['Défiler pour dire ses idées', 'Casser pour être entendu', 'Bloquer les hôpitaux', 'Ne pas payer ses impôts'], e: "On peut défiler dans la rue avec d'autres, dans le calme. Les organisateurs doivent prévenir les autorités avant." },
  { theme: 'droits', q: 'Que doit faire une victime de violences ?', r: ['Porter plainte', 'Se venger', 'Garder le silence', 'Payer une amende'], e: "Elle peut aller au commissariat ou à la gendarmerie. En urgence, elle appelle le 17, ou envoie un SMS au 114." },
  { theme: 'droits', situation: true, q: "Nina met sur Internet une photo de sa voisine, sans lui demander. La voisine n'est pas d'accord. Que peut faire la voisine ?", r: ['Demander de retirer la photo', 'Entrer chez Nina', 'Prendre le téléphone de Nina', "Rien, Internet est libre"], e: "Chacun a un droit sur son image. Il faut demander l'accord d'une personne avant de publier sa photo." },
  { theme: 'histoire', q: 'Que célèbre-t-on le 14 juillet ?', r: ['La fête nationale', 'La fin de la guerre', 'La fête du Travail', "La journée de l'Europe"], e: "Cette date rappelle la prise de la Bastille, en 1789, et la grande fête de l'année suivante." },
  { theme: 'societe', q: 'Quelle est la durée légale du temps de travail par semaine ?', r: ['35 heures', '25 heures', '45 heures', '50 heures'], e: "Au-delà de 35 heures, ce sont des heures supplémentaires. Elles sont payées plus cher ou récupérées en repos." },
];

export default EXTRAIT;
