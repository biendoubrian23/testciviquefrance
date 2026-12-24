import Link from 'next/link';
import { trouverCategorie } from '@/lib/data/categories';
import { lienQuiz, type Etape } from '@/lib/parcours';
import { SEUIL } from '@/lib/progression';
import { QUESTIONS_PAR_NIVEAU, titreDuNiveau } from '@/lib/questions/programme';

type Props = {
  etape: Etape | null;
  /** Faux tant que la progression n'est pas arrivée : on garde la place. */
  charge: boolean;
  /** Il n'a encore jamais fait de quiz. */
  debute: boolean;
  /** Sans abonnement, l'examen proposé est le mini examen gratuit. */
  abonne: boolean;
};

/** La seule action du tableau de bord : le quiz à faire maintenant. */
export default function ProchaineEtape({ etape, charge, debute, abonne }: Props) {
  if (!charge) return <div className="carte mt-5 h-[11.5rem]" role="status" aria-label="Chargement" />;

  // Plus rien d'ouvert dans les thèmes : place à l'examen.
  const examen = {
    surtitre: 'À faire maintenant',
    titre: abonne ? 'Un examen blanc' : 'Un mini examen gratuit',
    detail: abonne
      ? 'Vous avez réussi tous vos niveaux ouverts. Voyez où vous en êtes sur le vrai format.'
      : "Vous avez réussi tous vos niveaux ouverts. Essayez 10 questions comme à l'examen.",
    bouton: abonne ? "Aller à l'examen" : 'Faire le mini examen',
    lien: abonne ? '/dashboard/examens' : '/dashboard/examens/mini',
  };
  const quiz = etape && {
    surtitre: debute ? 'Pour commencer' : 'À faire maintenant',
    titre: trouverCategorie(etape.categorieId)?.court,
    detail: etape.dejaFait
      ? `Niveau ${etape.niveau}. Vous avez fait ${etape.dejaFait.score} sur ${etape.dejaFait.total}, il faut\u00a0${Math.ceil(etape.dejaFait.total * SEUIL)}.`
      : `Niveau ${etape.niveau}\u00a0: ${titreDuNiveau(etape.categorieId, etape.niveau)}. ${QUESTIONS_PAR_NIVEAU} questions, sans chrono.`,
    bouton: debute ? 'Commencer mon premier quiz' : etape.dejaFait ? `Refaire le niveau ${etape.niveau}` : `Commencer le niveau ${etape.niveau}`,
    lien: lienQuiz(etape.categorieId, etape.niveau),
  };
  const { surtitre, titre, detail, bouton, lien } = quiz || examen;

  return (
    <section className="carte mt-5 p-5">
      <p className="text-sm font-medium text-gray-600">{surtitre}</p>
      <h2 className="mt-1 text-xl font-bold text-gray-900">{titre}</h2>
      <p className="mt-1 text-gray-600">{detail}</p>
      <Link prefetch={false} href={lien} className="bouton-plein mt-4 w-full py-3 sm:w-auto">
        {bouton}
      </Link>
    </section>
  );
}
