import type { Article } from "@/contenu/articles";

/**
 * Publié par le robot éditorial le 25/11/2026. Actualité parlementaire (pas de
 * texte au Journal officiel) : l'amendement n° I-332 rect. ter au projet de loi
 * de finances pour 2027, déposé au Sénat le 20/11/2026, lu sur senat.fr le
 * 25/11 (encore dans la liste des amendements restant à discuter ce jour-là).
 * Montants actuels lus le 25/11 sur Légifrance (CESEDA, L. 436-1 et L. 436-7)
 * et sur service-public (A18881, F2213).
 * Corrigé le 29/11/2026 : le Sénat a adopté l'amendement le 28/11 (sort
 * « Adopté » sur senat.fr ; compte rendu analytique de la séance du 28/11 :
 * avis favorable de la rapporteure générale, avis défavorable du
 * Gouvernement). Suite de la procédure : dossier législatif du PLF 2027
 * (séance publique au Sénat jusqu'au 9/12) et Constitution, art. 45 et 47,
 * lus le 29/11.
 * Mis à jour le 11/12/2026 : le Sénat a adopté l'ensemble du projet le 9/12
 * (T.A. n° 40), la commission mixte paritaire a échoué le même jour, et le
 * texte adopté par le Sénat (n° 3609, transmis à l'Assemblée nationale le
 * 9/12) porte la mesure en article 27 bis, avec entrée en vigueur au
 * 01/01/2027 ; nouvelle lecture à l'Assemblée (rapport n° 3615 de la
 * commission des finances, 10/12). Lus le 11/12 sur senat.fr et
 * assemblee-nationale.fr.
 * Mis à jour le 13/12/2026 : le 11/12, le Premier ministre a engagé la
 * responsabilité du Gouvernement (article 49, alinéa 3) sur la première partie
 * en nouvelle lecture, « dans sa version adoptée par le Sénat modifiée par les
 * amendements figurant en annexe » ; l'annexe porte, à l'article 27 bis,
 * l'amendement n° 1805 « Supprimer cet article ». Lettre et liste lues le
 * 13/12 sur assemblee-nationale.fr ; motion de censure n° 28 déposée le 11/12.
 * Mis à jour le 15/12/2026 : motions de censure rejetées le 14/12, puis
 * engagement de responsabilité sur la seconde partie (compte rendu de la
 * première séance du 14/12, lu le 15/12 sur assemblee-nationale.fr).
 * Mis à jour le 27/12/2026 : adoption définitive le 18/12 (texte n° 413, lu
 * en entier par recherche : ni L. 436-1, ni L. 436-7, ni timbre de
 * naturalisation modifiés), Conseil constitutionnel saisi le 21/12.
 * Mis à jour le 31/12/2026 : loi n° 2026-1330 du 30/12/2026 publiée au JORF
 * n° 0305 du 31/12, lue par recherche dans l'archive de la DILA : ni taxe de
 * titre de séjour, ni timbre de naturalisation modifiés (seul l'article 113
 * cite L. 436-1, pour la part versée à l'ANTS).
 */
const article: Article = {
  slug: "timbre-naturalisation-1000-euros-senat",
  titre: "Timbre de naturalisation à 1 000 € : la mesure n'est pas dans la loi de finances 2027. Combien payez-vous ?",
  titreSeo: "Timbre naturalisation 1 000 € : retiré du budget",
  resume: "Le budget 2027, publié le 31 décembre, ne contient pas le timbre de naturalisation à 1 000 € voté par le Sénat. Le montant reste 255 € : le point.",
  chapo: "Le Sénat avait voté un timbre de naturalisation à 1 000 € au lieu de 255 €, et des taxes de titre de séjour doublées. Le budget 2027, publié au Journal officiel le 31 décembre 2026, ==ne contient pas cette hausse==. ==Le timbre reste à 255 €== : les montants de mai 2026 s'appliquent.",
  publieLe: "2026-11-25",
  modifieLe: "2026-12-31",
  minutes: 8,
  theme: "Timbre de naturalisation et taxes de séjour : l'amendement du Sénat",
  motsCles: [
    "timbre fiscal naturalisation",
    "timbre naturalisation 1000 euros",
    "timbre fiscal titre de séjour 2027",
    "hausse timbre fiscal titre de séjour",
    "amendement sénat naturalisation",
    "taxe titre de séjour 2027",
  ],
  rubrique: "actualites",
  auteur: "Équipe Le Test Civique",
  couverture: {
    src: "/images/articles/timbre-naturalisation-senat.webp",
    alt: "Façade du palais du Luxembourg, siège du Sénat à Paris, vue depuis le bassin du jardin",
    largeur: 1200,
    hauteur: 694,
    credit: "Moonik, via Wikimedia Commons",
    licence: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Facade_of_Palais_du_Luxembourg,_Paris_6th_007.jpg",
  },
  blocs: [
    {
      type: "h2",
      texte: "Que propose cet amendement ?",
    },
    {
      type: "p",
      texte: "Chaque automne, le Parlement vote le budget de l'État de l'année suivante : c'est la loi de finances. Les sénateurs peuvent proposer d'y ajouter des règles. Une proposition de modification d'un texte s'appelle un amendement. L'[amendement n° I-332 rect. ter](https://www.senat.fr/amendements/2026-2027/155/Amdt_I-332.html), déposé le 20 novembre 2026 par M. Retailleau, M. Darnaud et d'autres sénateurs, prévoit deux mesures :",
    },
    {
      type: "liste",
      style: "puces",
      items: [
        "**le doublement** des taxes et du droit de timbre payés pour un titre de séjour, la carte qui autorise un étranger à vivre en France ;",
        "**le passage de 255 € à 1 000 €** du droit de timbre d'une demande de naturalisation, la demande pour devenir français.",
      ],
    },
    {
      type: "p",
      texte: "Le texte fixe une entrée en vigueur au ==1er janvier 2027==. Les auteurs l'ont présenté ainsi :",
    },
    {
      type: "citation",
      texte: "Il apparaît légitime que les bénéficiaires de ces démarches contribuent davantage à leur financement.",
      source: "Objet de l'amendement n° I-332 rect. ter, Sénat, 20 novembre 2026",
    },
    {
      type: "p",
      texte: "Les auteurs évaluent le gain pour l'État à 350 millions d'euros par an. C'est leur estimation, écrite dans l'amendement.",
    },
    {
      type: "h2",
      texte: "Qu'a voté le Sénat le 28 novembre ?",
    },
    {
      type: "p",
      texte: "Le samedi 28 novembre 2026, le Sénat a examiné l'amendement pendant le débat sur le budget. Selon le [compte rendu de la séance](https://www.senat.fr/cra/s20261128/s20261128_0.html), la rapporteure générale de la commission des finances a donné un avis favorable. Le ministre a donné un avis défavorable. Le compte rendu conclut : « L'amendement n° I-332 rectifié ter est adopté et devient un article additionnel. »",
    },
    {
      type: "p",
      texte: "Un article additionnel est un nouvel article ajouté au projet de loi. Sur la [page de l'amendement](https://www.senat.fr/amendements/2026-2027/155/Amdt_I-332.html), le sort affiché est désormais « Adopté ».",
    },
    {
      type: "h2",
      texte: "Combien aurait coûté un titre de séjour avec cet amendement ?",
    },
    {
      type: "p",
      texte: "Le prix d'un titre de séjour additionne deux sommes. La première est une taxe, fixée par l'article L. 436-1 du CESEDA. Le CESEDA, c'est le code qui regroupe les règles sur le séjour des étrangers. La seconde est un droit de timbre de 50 €, fixé par l'article L. 436-7 ([Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772038/)). L'amendement double les deux.",
    },
    {
      type: "tableau",
      entetes: ["Démarche", "Aujourd'hui (depuis le 1er mai 2026)", "Voté par le Sénat, puis retiré"],
      lignes: [
        ["Premier titre, tarif normal", "300 € + 50 € = **350 €**", "600 € + 100 € = **700 €**"],
        ["Premier titre, tarif minoré", "100 € + 50 € = **150 €**", "200 € + 100 € = **300 €**"],
        ["Renouvellement, tarif normal", "200 € + 50 € = **250 €**", "400 € + 100 € = **500 €**"],
        ["Renouvellement, tarif minoré", "50 € + 50 € = **100 €**", "100 € + 100 € = **200 €**"],
        ["Autorisation provisoire de séjour (APS)", "**100 €**", "**200 €**"],
        ["Naturalisation (droit de timbre)", "**255 €**", "**1 000 €**"],
      ],
      legende: "Montants actuels : CESEDA L. 436-1 et L. 436-7 (Légifrance) et service-public A18881, lus le 25/11/2026. Montants votés par le Sénat : amendement n° I-332 rect. ter, adopté le 28/11/2026, lu le 29/11/2026.",
    },
    {
      type: "p",
      texte: "Le tarif minoré vaut pour certaines cartes : par exemple celles des étudiants, des travailleurs saisonniers ou des personnes venues par regroupement familial ([service-public, A18881](https://www.service-public.gouv.fr/particuliers/actualites/A18881)). L'autorisation provisoire de séjour (APS) est un document de séjour de courte durée, délivré dans des cas précis. Le timbre de 50 € dû pour un duplicata ou un changement de carte passerait aussi à 100 €.",
    },
    {
      type: "p",
      texte: "L'amendement ne change pas le droit de visa de régularisation (300 €), ni la taxe du visa long séjour qui vaut titre de séjour (VLS-TS). Pour la Guyane, où le timbre de naturalisation est aujourd'hui de 127,50 € (A18881), le texte ne donne pas de montant à part.",
    },
    {
      type: "h2",
      texte: "Est-ce que ça change quelque chose aujourd'hui ?",
    },
    {
      type: "p",
      texte: "==Non.== La mesure était dans le projet de loi de finances pour 2027, le budget de l'État. Le 9 décembre 2026, le Sénat a adopté le budget en entier. La mesure y figurait, à l'article 27 bis, avec une entrée en vigueur au 1er janvier 2027 ([texte adopté par le Sénat, n° 3609](https://www.assemblee-nationale.fr/dyn/17/textes/l17b3609_projet-loi)). Elle a été retirée ensuite.",
    },
    {
      type: "p",
      texte: "Le même jour, la commission mixte paritaire (7 députés et 7 sénateurs qui cherchent un texte commun) a échoué ([dossier du Sénat](https://www.senat.fr/dossier-legislatif/pjlf2027.html)). Le texte est donc reparti à l'Assemblée nationale pour une nouvelle lecture.",
    },
    {
      type: "h3",
      texte: "Ce qui s'est passé les 11 et 14 décembre",
    },
    {
      type: "p",
      texte: "Le 11 décembre 2026, le Premier ministre a utilisé l'article 49, alinéa 3, de la Constitution. Cet article permet au Gouvernement de faire adopter un texte sans vote, sauf si les députés le renversent par une motion de censure. Il l'a fait sur la première partie du budget, « dans sa version adoptée par le Sénat modifiée par les amendements figurant en annexe » ([lettre et liste des amendements](https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1141598/file/PLF%202027%20P1%20nvelle%20lect%20liste%20des%20amendements%20retenus.pdf)).",
    },
    {
      type: "p",
      texte: "Dans cette annexe, l'article 27 bis porte l'amendement n° 1805 : « Supprimer cet article ». Le timbre à 1 000 € et le doublement des taxes ne sont donc ==plus dans le texte== sur lequel le Gouvernement s'engage. Des motions de censure ont été déposées le même jour ([motion n° 28](https://www.assemblee-nationale.fr/dyn/17/textes/l17b3609-n28_motion-censure)). Le 14 décembre, aucune n'a réuni les 288 voix nécessaires ([compte rendu de la séance](https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/premiere-seance-du-lundi-14-decembre-2026)). Voici où en est la procédure :",
    },
    {
      type: "frise",
      titre: "Le budget 2027, étape par étape",
      dates: [
        { date: "28 novembre 2026", texte: "Le Sénat adopte l'amendement : timbre à 1 000 €, taxes doublées." },
        { date: "9 décembre 2026", texte: "Le Sénat adopte tout le budget. La commission mixte paritaire échoue." },
        { date: "11 décembre 2026", texte: "Article 49.3 à l'Assemblée : le Gouvernement retire l'article 27 bis (amendement n° 1805).", fort: true },
        { date: "14 décembre 2026", texte: "Motions de censure rejetées. Nouveau 49.3, sur la seconde partie du budget." },
        { date: "18 décembre 2026", texte: "Adoption définitive à l'Assemblée (texte n° 413). La hausse n'y est pas.", fort: true },
        { date: "31 décembre 2026", texte: "La loi paraît au Journal officiel (où l'État publie ses lois), sans la hausse.", fort: true },
      ],
    },
    {
      type: "p",
      texte: "Le Sénat a rejeté le texte le 16 décembre. L'Assemblée a eu le dernier mot : le budget est considéré comme adopté définitivement le 18 décembre ([dossier du Sénat](https://www.senat.fr/dossier-legislatif/pjlf2027.html)). Nous avons lu ce [texte définitif, n° 413](https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire) : il ne change ni le timbre de naturalisation, ni les taxes des titres de séjour. Le Conseil constitutionnel, qui vérifie les lois, a rendu sa décision le 30 décembre. La [loi de finances du 30 décembre 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055398620) est parue le lendemain, sans cette hausse.",
    },
    {
      type: "encadre",
      titre: "À retenir",
      texte: "Un premier titre de séjour coûte 350 € au tarif normal, un renouvellement 250 €, et le timbre de naturalisation 255 €. Le budget 2027, publié le 31 décembre, ne prévoit pas de hausse. Pour la rétablir, il faudrait une nouvelle loi.",
      ton: "bleu",
    },
    {
      type: "h2",
      texte: "Faut-il déposer votre dossier de naturalisation avant le 1er janvier ?",
    },
    {
      type: "p",
      texte: "Rien ne vous y oblige : la hausse n'est pas dans la loi publiée. Pour la naturalisation, le timbre fiscal est une des pièces du dossier : il se paie au moment du dépôt ([service-public, F2213](https://www.service-public.gouv.fr/particuliers/vosdroits/F2213)).",
    },
    {
      type: "p",
      texte: "Surtout, ne déposez pas un dossier incomplet pour aller plus vite. Un dossier auquel il manque une condition est déclaré irrecevable. Il faut notamment le niveau de français B2 et la réussite à l'examen civique. Nous expliquons [les 7 erreurs qui font refuser une naturalisation](/articles/refus-naturalisation-7-erreurs-90-pourcent-candidats), et [que faire après un refus](/articles/naturalisation-francaise-refusee-2026-raisons-cachees-contester-recours).",
    },
    {
      type: "liste",
      style: "coches",
      items: [
        "Vérifiez que vous remplissez toutes les conditions avant de déposer.",
        "Passez l'examen civique et votre test de français B2 avant le dépôt.",
        "Achetez le timbre seulement sur timbres.impots.gouv.fr ou chez un buraliste agréé.",
        "Vérifiez le montant sur service-public le jour où vous achetez le timbre.",
      ],
    },
    {
      type: "cta",
      texte: "Si vous préparez votre dossier, l'examen civique en fait partie. Sur Test Civique France, les examens blancs de 40 questions vous donnent votre score et la correction de chaque question. L'inscription est gratuite.",
    },
    {
      type: "h2",
      texte: "Et pour un titre de séjour en cours ?",
    },
    {
      type: "p",
      texte: "Pour un titre de séjour, vous ne payez pas au dépôt : vous recevez un SMS qui indique le montant quand la carte est prête (A18881). Comme la hausse n'est pas dans le budget adopté, ce montant ne double pas au 1er janvier. Le détail des montants actuels, cas par cas, est dans [notre article sur le timbre fiscal du titre de séjour](/articles/hausse-taxes-titres-sejour-mai-2026-nouveaux-tarifs-prefecture-loi-finances). Et le budget complet d'une naturalisation est dans [notre article sur son coût](/articles/cout-naturalisation-francaise-2026-budget-complet-timbre-fiscal).",
    },
    {
      type: "p",
      texte: "Vous ne savez pas si l'examen civique vous concerne pour votre prochain titre ? [Vérifiez-le en une minute](/eligibilite-examen-civique).",
    },
  ],
  faq: [
    {
      question: "Le timbre fiscal de naturalisation passe-t-il à 1 000 euros ?",
      reponse: "Non. Le Sénat avait voté un timbre à 1 000 € au 1er janvier 2027, mais le Gouvernement a retiré cette mesure le 11 décembre. La loi de finances publiée le 31 décembre 2026 ne la contient pas. Le montant en vigueur reste 255 €.",
    },
    {
      question: "Quel est le prix du timbre fiscal pour une naturalisation ?",
      reponse: "Depuis le 1er mai 2026, le droit de timbre d'une demande de naturalisation est de 255 €, et de 127,50 € en Guyane, selon service-public. Il se paie au dépôt du dossier, sur timbres.impots.gouv.fr ou chez un buraliste. Le budget 2027 adopté le 18 décembre ne change pas ce montant.",
    },
    {
      question: "Le prix du titre de séjour va-t-il doubler en 2027 ?",
      reponse: "Non, pas avec le budget 2027. Le Sénat avait voté 700 € au lieu de 350 € pour un premier titre, et 500 € au lieu de 250 € pour un renouvellement. Le texte adopté définitivement le 18 décembre 2026 ne contient pas cette hausse. Les montants de mai 2026 s'appliquent.",
    },
    {
      question: "Le Sénat a-t-il voté le timbre de naturalisation à 1 000 euros ?",
      reponse: "Oui, le 28 novembre 2026, en adoptant l'amendement n° I-332 rectifié ter au projet de loi de finances pour 2027, malgré l'avis défavorable du Gouvernement. Mais la mesure a été retirée le 11 décembre, et le budget adopté le 18 décembre ne la contient pas. Le timbre reste à 255 €.",
    },
  ],
  sources: [
    {
      titre: "Journal officiel du 31/12/2026 : loi n° 2026-1330 du 30 décembre 2026 de finances pour 2027",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055398620",
      type: "officiel",
      luLe: "2026-12-31",
    },
    {
      titre: "Assemblée nationale : projet de loi de finances pour 2027, texte définitif n° 413, considéré comme adopté le 18 décembre 2026",
      url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire",
      type: "officiel",
      luLe: "2026-12-27",
    },
    {
      titre: "Assemblée nationale : compte rendu de la première séance du lundi 14 décembre 2026 (motions de censure non adoptées, article 49, alinéa 3, sur la seconde partie du PLF 2027)",
      url: "https://www.assemblee-nationale.fr/dyn/17/comptes-rendus/seance/session-ordinaire-de-2026-2027/premiere-seance-du-lundi-14-decembre-2026",
      type: "officiel",
      luLe: "2026-12-15",
    },
    {
      titre: "Sénat : amendement n° I-332 rect. ter au projet de loi de finances pour 2027, sort « Adopté »",
      url: "https://www.senat.fr/amendements/2026-2027/155/Amdt_I-332.html",
      type: "officiel",
      luLe: "2026-11-29",
    },
    {
      titre: "Sénat : compte rendu analytique de la séance du 28 novembre 2026 (loi de finances pour 2027)",
      url: "https://www.senat.fr/cra/s20261128/s20261128_0.html",
      type: "officiel",
      luLe: "2026-11-29",
    },
    {
      titre: "Sénat : dossier législatif du projet de loi de finances pour 2027 (adoption définitive le 18 décembre, saisine du Conseil constitutionnel le 21 décembre 2026)",
      url: "https://www.senat.fr/dossier-legislatif/pjlf2027.html",
      type: "officiel",
      luLe: "2026-12-27",
    },
    {
      titre: "Assemblée nationale : projet de loi de finances pour 2027 adopté par le Sénat, n° 3609 (article 27 bis), déposé le 9 décembre 2026",
      url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3609_projet-loi",
      type: "officiel",
      luLe: "2026-12-11",
    },
    {
      titre: "Assemblée nationale : lettre du Premier ministre du 11/12/2026 (article 49, alinéa 3) et liste des amendements retenus, PLF 2027, première partie, nouvelle lecture (article 27 bis : amendement n° 1805, « Supprimer cet article »)",
      url: "https://www.assemblee-nationale.fr/dyn/contenu/visualisation/1141598/file/PLF%202027%20P1%20nvelle%20lect%20liste%20des%20amendements%20retenus.pdf",
      type: "officiel",
      luLe: "2026-12-13",
    },
    {
      titre: "Assemblée nationale : motion de censure n° 28, déposée le 11/12/2026",
      url: "https://www.assemblee-nationale.fr/dyn/17/textes/l17b3609-n28_motion-censure",
      type: "officiel",
      luLe: "2026-12-13",
    },
    {
      titre: "Assemblée nationale : dossier législatif du projet de loi de finances pour 2027",
      url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/PLF_2027",
      type: "officiel",
      luLe: "2026-12-13",
    },
    {
      titre: "Conseil constitutionnel : texte intégral de la Constitution du 4 octobre 1958 (articles 45 et 47)",
      url: "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur",
      type: "juridique",
      luLe: "2026-12-11",
    },
    {
      titre: "Légifrance : CESEDA, articles L. 436-1 à L. 436-9 (taxes des titres de séjour)",
      url: "https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042772038/",
      type: "juridique",
      luLe: "2026-11-25",
    },
    {
      titre: "Service-public.gouv.fr : titres de séjour, hausse des taxes au 1er mai 2026 (A18881), mise à jour le 12/05/2026",
      url: "https://www.service-public.gouv.fr/particuliers/actualites/A18881",
      type: "officiel",
      luLe: "2026-12-27",
    },
    {
      titre: "Service-public.gouv.fr : Naturalisation par décret (F2213), vérifiée le 16/07/2026",
      url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2213",
      type: "officiel",
      luLe: "2026-11-25",
    },
  ],
};

export default article;
