import Link from 'next/link';
import { enCouleur, IconeTheme } from '@/components/entrainement/CarresThemes';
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
  if (!charge) return <div className="carte min-h-[15rem]" role="status" aria-label="Chargement" />;

  const categorie = etape && trouverCategorie(etape.categorieId);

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
    titre: categorie?.court,
    detail: etape.dejaFait
      ? `Niveau ${etape.niveau}. Vous avez fait ${etape.dejaFait.score} sur ${etape.dejaFait.total}, il faut\u00a0${Math.ceil(etape.dejaFait.total * SEUIL)}.`
      : `Niveau ${etape.niveau}\u00a0: ${titreDuNiveau(etape.categorieId, etape.niveau)}. ${QUESTIONS_PAR_NIVEAU} questions, sans chrono.`,
    bouton: debute ? 'Commencer mon premier quiz' : etape.dejaFait ? `Refaire le niveau ${etape.niveau}` : `Commencer le niveau ${etape.niveau}`,
    lien: lienQuiz(etape.categorieId, etape.niveau),
  };
  const { surtitre, titre, detail, bouton, lien } = quiz || examen;

  return (
    <section
      className="relative flex flex-col overflow-hidden rounded-xl p-5 sm:p-6 lg:p-8"
      style={categorie ? enCouleur(categorie) : { backgroundColor: '#172554', color: '#FFFFFF' }}
    >
      {categorie && (
        <span className="absolute right-6 top-6 hidden sm:block lg:right-8 lg:top-8" style={{ color: categorie.creux }}>
          <IconeTheme categorie={categorie} className="h-24 w-24 lg:h-32 lg:w-32" />
        </span>
      )}
      <p className="text-sm font-semibold">{surtitre}</p>
      <h2 className="relative mt-1 text-2xl font-bold leading-tight sm:text-3xl">{titre}</h2>
      <p className="relative mb-5 mt-2 max-w-md font-medium">{detail}</p>
      <Link prefetch={false} href={lien} className="bouton-discret relative mt-auto w-full border-transparent py-3 text-base sm:w-auto sm:self-start sm:px-6">
        {bouton}
      </Link>
    </section>
  );
}
