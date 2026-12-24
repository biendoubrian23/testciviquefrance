import BoutonTest from '@/components/landing/BoutonTest';

const ETAPES = [
  { titre: 'Faites le test gratuit', texte: 'Vous connaissez votre score en 2 minutes.' },
  { titre: 'Lisez vos corrections', texte: 'Chaque erreur est expliquée avec des mots simples.' },
  { titre: 'Entraînez-vous', texte: 'Thème par thème, puis avec des examens blancs.' },
];

export default function EnTroisEtapes() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="lg:grid lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Comment ça marche</h2>
          <p className="mt-3 text-gray-600">
            Plus de 1 000 questions, d&apos;après la liste officielle 2026&nbsp;: 600 pour s&apos;entraîner sur 6 thèmes, et 10 examens blancs
            de 40 questions.
          </p>
        </div>
        <div className="mt-6 lg:mt-0">
          <ol className="divide-y divide-gray-200">
            {ETAPES.map((e, i) => (
              <li key={e.titre} className="flex gap-4 py-4 first:pt-0">
                <span aria-hidden="true" className="w-5 flex-none text-lg font-bold text-primary-600">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{e.titre}</h3>
                  <p className="text-gray-600">{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
          <BoutonTest source="accueil-etapes" className="mt-4 w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
