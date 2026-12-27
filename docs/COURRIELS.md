# Tous les e-mails du site, avec leur condition

Écrit le 27/12/2026. Deux moteurs, une seule voix : les **rappels** des comptes (`lib/rappels`) et la **suite** des ressources
gratuites (`lib/contacts`). Ils partent du même passage (`POST /api/rappels/envoyer`, chaque heure), de la même adresse
(`notification@testciviquefrance.fr`) et sous le même plafond. Aucune IA : des règles écrites, les mêmes pour tout le monde.

## Les règles communes

| Règle | Où elle tient |
| --- | --- |
| Un seul e-mail automatique par jour et par personne, les deux moteurs confondus | `prochainRappel`, `prochainMessage`, et la base (`une_seule_voix`) |
| Entre 9 h et 20 h 59, heure de Paris, à partir de l'heure où la personne a dit oui | `PREMIERE_HEURE`, `DERNIERE_HEURE` |
| Rien le jour de l'examen | les deux cerveaux |
| 250 e-mails par jour en tout, dont 180 au plus de ressources demandées ; 60 par passage | `lib/rappels/expedier.ts`, `lib/contacts/base.ts` |
| Ordre d'un passage : ressources en attente, puis rappels, puis suite | `passer` (`lib/rappels/envoi.ts`) |
| La ligne d'envoi est écrite avant l'e-mail : deux passages qui se croisent n'en envoient qu'un | `rappels_envois`, `contacts_envois` |
| Un arrêt vaut pour les deux moteurs ; « réussi » arrête tout | `contacts_arreter`, `accorder_les_voix` |
| Une adresse refusée ou un signalement chez Brevo arrête les envois | `adressesRefusees` |
| Un lien ouvert par un robot ne compte pas : clic et réponse partent de la page affichée, en POST | `vraimentOuvert.ts` |
| Désinscription en un appui dans la messagerie (`List-Unsubscribe`, RFC 8058) et dans chaque pied d'e-mail | `expedier` |

**Qui écrit ?** Un compte qui a accepté les rappels et n'a jamais payé : les rappels. Tous les autres qui ont dit oui : la suite.
Le même message reçu d'un moteur ne repart pas de l'autre (`EQUIVALENT`, dans `lib/contacts/cerveau.ts` et dans la migration).

## 1. La ressource demandée

Elle part tout de suite, même si un autre e-mail est parti dans la journée. Rien d'automatique ne part après elle ce jour-là.

| Modèle | Objet | Condition |
| --- | --- | --- |
| `ressource_pdf` | Vos questions de l'examen civique, avec les réponses | PDF demandé |
| `ressource_planning` | Votre planning jusqu'au … / Votre planning de révision, … minutes par jour | planning demandé, avec ou sans date |
| `ressource_defi` | Votre défi 7 jours est ouvert | défi demandé |

- **Deux boutons** : la ressource et le défi, ou la ressource seule. Le texte lu, la date et la page sont gardés (`accord_texte`, `accord_le`, `accord_page`).
- **Ressource seule** : aucun autre e-mail ne part, jamais. Le pied dit « Ce n'est pas vous ? Effacer cette adresse ».
- **Adresse déjà connue, ou celle d'un compte** : rien ne change avant le clic dans l'e-mail. N'importe qui peut taper l'adresse d'un autre.
- **Plafond atteint ou panne** : la demande est reprise à chaque passage pendant trois jours.
- Quatre demandes au plus par adresse en 24 heures, quinze par heure depuis la même connexion.

## 2. La suite des ressources (`lib/contacts/cerveau.ts`)

Le premier message dont la condition est vraie part. L'ordre du tableau est l'ordre de priorité.

| Modèle | Objet | Condition |
| --- | --- | --- |
| `veille` | C'est demain : ce qu'il faut préparer ce soir | examen demain, même pendant le défi |
| `semaine` | Votre examen est dans 7 jours | 7 ou 6 jours avant, même pendant le défi |
| `lendemain` | Alors, cet examen ? | 1 ou 2 jours après, sans résultat donné. Ensuite, silence jusqu'à une réponse |
| `quinzaine` | Dans 14 jours, auriez-vous 32 sur 40 ? | 14 ou 13 jours avant, défi fini |
| `mois` | Votre examen est dans 30 jours | 30 à 28 jours avant, défi fini |
| `defi_1` à `defi_7` | la question, ou « Question 3 sur 7 : … » | un par jour, dès le lendemain de l'accord. Un sujet raté revient deux jours plus tard |
| `bilan` | Votre défi : 5 sur 7 / Vos 7 questions vous attendent | le jour après la 7e question, dans les 10 jours |
| `repasser` | Avant de repayer un passage | examen raté |
| `date` | Quel jour passez-vous l'examen ? | 14 jours après l'accord, sans date |
| `vente_prix` | Un échec, c'est 60 à 80 € à repayer | jamais acheté |
| `vente_faible` | Votre point faible : … | jamais acheté, avec au moins un thème raté |
| `vente_situations` | 12 questions sur 40 ne sont publiées nulle part | jamais acheté |
| `vente_blanc` | 40 questions en 45 minutes | jamais acheté |
| `vente_dix_minutes` | Dix minutes par jour, et quoi faire dedans | jamais acheté |
| `vente_essai` | Tout le programme pendant un jour, pour 0 € | jamais acheté. Le dernier message sur les formules |
| `conseil` 1 à 12 | Trois questions officielles : … | 14 jours après le dernier e-mail, examen à plus de 7 jours ou sans date |
| `continuer` | On continue, ou on arrête ? | voir « Le silence » |

- **Rythme** hors défi et dates : trois jours au moins entre deux messages, trois au plus en sept jours.
- **Ventes** : six au plus, une seule fois chacune, dans cet ordre, jamais à deux jours ou moins de l'examen.
- **Achat, même un essai** : plus aucune vente. Le défi, les dates et les conseils continuent.
- **Compte ouvert avec la même adresse** : les deux fiches sont reliées. S'il accepte les rappels, ce sont eux qui écrivent, et le défi reste ouvert sur la page.

### Le silence

- Trois envois de suite sans un clic : la suite se tait.
- Jamais un seul clic : plus rien, définitivement. L'adresse est peut-être celle de quelqu'un d'autre.
- Déjà un clic avant : seuls `semaine` et `veille` peuvent encore partir. Après 14 jours, `continuer` part une fois ; sans clic, c'est le dernier.
- Treize mois sans clic ni demande : la fiche est effacée (`contacts_menage`, au passage de 9 h).

## 3. Les rappels des comptes (`lib/rappels/decision.ts`)

Pour un compte qui a dit oui aux rappels et n'a jamais payé. Un achat arrête tout.

| Modèle | Objet | Condition |
| --- | --- | --- |
| `bienvenue` | selon son test : « Il vous manque … bonnes réponses », « 9 sur 10 : gardez ce niveau … » | une heure après l'accord |
| `paiement` | Votre essai gratuit vous attend | page de paiement refermée depuis 2 à 72 heures |
| `apres` | Alors, cet examen ? | date passée, ou période donnée dépassée. Ensuite, silence |
| `veille` | C'est demain : ce qu'il faut préparer ce soir | la veille |
| `j3` | Dans 3 jours, auriez-vous 32 sur 40 ? | 3 jours avant ou moins |
| `j7` | Votre examen est dans 7 jours | 7 à 5 jours avant |
| `repasser` | Avant de repayer un passage | examen raté |
| `question-1` et suivantes | la question elle-même | un e-mail sur deux environ, ses thèmes ratés d'abord |
| `essai` | Tout le programme aujourd'hui, pour 0 € | à son tour |
| `date` | Quel jour passez-vous l'examen ? | sans date, examen prévu bientôt |
| `echec` | Un échec, c'est 60 à 80 € à repayer | à son tour |
| `faible` | Votre point faible : … | test d'entrée raté |
| `mini-examen` | 10 questions pour savoir si vous êtes prêt | à son tour |
| `niveau` | Niveau 1 réussi. Et le niveau 2 ? | un niveau 1 réussi |
| `examen-blanc` | 40 questions en 45 minutes : avez-vous essayé ? | à son tour |
| `sans-abonnement` | Deux examens blancs pour 2,50 €, sans abonnement | à son tour |
| `dernier` | On arrête les e-mails ? | huit envois sans un signe. Ensuite, silence |

Rythme : tous les jours la dernière semaine, tous les 2 jours le dernier mois, tous les 4 à 7 jours quand l'examen est loin.

**Changé le 27/12/2026** : `paiement` attend le lendemain si un e-mail est déjà parti ce jour, et les e-mails de la suite comptent comme déjà reçus.

## Regarder et essayer

```
node scripts/essai-rappels.mjs                 les règles des rappels
node scripts/essai-contacts.mjs                les règles de la suite, puis 200 personnes sur 120 jours
node scripts/essai-contacts.mjs parcours       quatre personnes types, textes compris
node scripts/essai-contacts.mjs html <dossier> chaque e-mail en page HTML
node scripts/boite-essai.mjs                   une fausse boîte aux lettres locale (BREVO_URL dans .env.local)
scripts/essai-contacts-base.sql                ce que la base refuse, sur une base LOCALE
```

Les chiffres : `select * from contacts_bilan` (une ligne par ressource, par page d'entrée et par message), et `rappels_bilan` pour les rappels.

Changer un texte : `lib/contacts/messages.ts` ou `lib/rappels/modeles.ts`. Changer une condition : le cerveau, puis ce fichier, puis les essais.
