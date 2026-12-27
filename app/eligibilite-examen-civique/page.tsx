import { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import EligibiliteSimulateur from '@/components/eligibilite/EligibiliteSimulateur';

export const metadata: Metadata = {
  title: "Suis-je concerné par l'examen civique ? Simulateur gratuit 2026 | Test Civique France",
  description:
    "Vérifiez en 1 minute si vous devez passer l'examen civique en 2026. Simulateur gratuit fondé sur les critères officiels : nationalité, type de démarche, dispenses (65 ans, protection internationale, accord franco-algérien, santé). Réponse immédiate.",
  keywords: [
    'suis-je concerné examen civique',
    'simulateur examen civique',
    'éligibilité examen civique',
    'dois-je passer examen civique',
    'dispense examen civique 2026',
    'examen civique obligatoire',
    'test éligibilité titre de séjour',
    'examen civique carte de séjour',
  ],
  alternates: {
    canonical: 'https://www.testciviquefrance.fr/eligibilite-examen-civique',
  },
  openGraph: {
    title: "Suis-je concerné par l'examen civique ? Simulateur gratuit",
    description:
      "6 questions, 1 minute, une réponse claire : découvrez si l'examen civique est obligatoire dans votre situation.",
    url: 'https://www.testciviquefrance.fr/eligibilite-examen-civique',
    type: 'website',
  },
};

export default function EligibilitePage() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: 'https://www.testciviquefrance.fr',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: "Suis-je concerné par l'examen civique ?",
        item: 'https://www.testciviquefrance.fr/eligibilite-examen-civique',
      },
    ],
  };

  // Décrit l'outil lui-même : permet aux moteurs de réponse d'identifier
  // le simulateur comme une application utilisable, et non une simple page.
  const application = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: "Simulateur d'éligibilité à l'examen civique",
    url: 'https://www.testciviquefrance.fr/eligibilite-examen-civique',
    applicationCategory: 'GovernmentApplication',
    operatingSystem: 'Tout navigateur web',
    inLanguage: 'fr-FR',
    description:
      "Détermine si une personne est concernée par l'examen civique obligatoire en France depuis le 1er janvier 2026, à partir de sa nationalité, de sa démarche, de la mention de son titre et des cas de dispense prévus par les textes.",
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    isAccessibleForFree: true,
    featureList: [
      'Analyse de la nationalité (UE, EEE, Suisse, Royaume-Uni, Algérie, pays tiers)',
      'Distinction entre régime du séjour et régime de la naturalisation',
      'Mention de la première carte pluriannuelle, et les trois cartes dispensées (fiche F39530)',
      'Cas de dispense : 65 ans révolus, protection internationale, état de santé',
      'Résultat motivé avec référence officielle',
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Test Civique France',
      url: 'https://www.testciviquefrance.fr',
    },
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: "Qui est concerné par l'examen civique en 2026 ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Les ressortissants non européens qui font une première demande de carte de séjour pluriannuelle (cartes talent et étudiant comprises), une première demande de carte de résident, ou une demande de naturalisation. Les renouvellements de titre ne sont pas concernés.",
        },
      },
      {
        '@type': 'Question',
        name: "Qui est dispensé de l'examen civique ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Les ressortissants de l'Union européenne, de l'EEE et de Suisse ; trois cartes pluriannuelles : protection subsidiaire, apatride et travailleur saisonnier ; les personnes de 65 ans révolus à la date du dépôt ; les bénéficiaires d'une protection internationale (pour le titre de séjour uniquement) ; les ressortissants algériens pour leur certificat de résidence, en vertu de l'accord franco-algérien du 27 décembre 1968 ; et les personnes dont l'état de santé ou le handicap rend l'examen impossible, sur certificat médical.",
        },
      },
      {
        '@type': 'Question',
        name: "Une dispense pour le titre de séjour vaut-elle pour la naturalisation ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Non. La naturalisation relève du code civil, et non du CESEDA ni des accords bilatéraux de séjour. Ni le statut de réfugié ni l'accord franco-algérien de 1968 n'en dispensent. C'est la première cause de dossiers de naturalisation déclarés incomplets.",
        },
      },
      {
        '@type': 'Question',
        name: "Les Marocains et les Tunisiens sont-ils dispensés comme les Algériens ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Non. Seul l'accord franco-algérien du 27 décembre 1968 crée un régime autonome au CESEDA. Les conventions franco-marocaine du 9 octobre 1987 et franco-tunisienne du 17 mars 1988 n'exemptent pas des obligations du CESEDA : Marocains et Tunisiens sont pleinement soumis à l'examen civique.",
        },
      },
    ],
  };

  return (
    <>
      {[breadcrumb, application, faq].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Header />

      <main className="min-h-screen bg-white">
        {/* En-tête */}
        <section className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 lg:pt-12">
          <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
            Suis-je concerné par l&apos;examen civique&nbsp;?
          </h1>
          <p className="mt-3 text-gray-600 sm:text-lg">
            Répondez à 3 ou 4 questions. La réponse s&apos;appuie sur les textes en vigueur en 2026.
          </p>
        </section>

        {/* Simulateur */}
        <section className="py-6 sm:py-8">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <EligibiliteSimulateur />
          </div>
        </section>

        {/* Contexte + liens internes */}
        <section className="pb-16 pt-4 sm:pb-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900">
                Ce que le simulateur prend en compte
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                L&apos;obligation d&apos;examen civique dépend de quatre facteurs, et
                l&apos;ordre dans lequel on les examine change la réponse. Votre{' '}
                <strong>nationalité</strong> d&apos;abord : les ressortissants européens
                sont hors champ, les Algériens relèvent de l&apos;accord de 1968. Votre{' '}
                <strong>démarche</strong> ensuite : le séjour et la nationalité obéissent
                à des règles opposées. La <strong>mention de votre titre</strong> pour
                une carte pluriannuelle, car trois cartes sont dispensées :
                protection subsidiaire, apatride et travailleur saisonnier. Enfin les{' '}
                <strong>dispenses personnelles</strong> : 65 ans révolus, protection
                internationale, état de santé.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Le piège le plus fréquent tient en une phrase :{' '}
                <strong>
                  une dispense accordée pour le titre de séjour ne vaut jamais pour la
                  naturalisation
                </strong>
                . La nationalité relève du code civil, auquel ni le statut de réfugié ni
                l&apos;accord franco-algérien ne font échapper.
              </p>

              <h3 className="mb-2 text-lg font-bold text-gray-900">
                À lire ensuite
              </h3>
              <div className="divide-y divide-gray-200 border-y border-gray-200">
                {[
                  {
                    href: '/articles/dispense-examen-civique-2026-qui-est-exempte-age-refugie-accords',
                    titre: 'Les 4 cas de dispense en détail',
                  },
                  {
                    href: '/articles/examen-civique-obligatoire-carte-sejour-pluriannuelle-2026',
                    titre: "L'obligation pour la carte de séjour",
                  },
                  {
                    href: '/articles/algeriens-examen-civique-2026-accord-1968-dispense-sejour-mais-pas-naturalisation',
                    titre: "Algériens : ce que dit l'accord de 1968",
                  },
                  {
                    href: '/articles/inscription-test-civique-2026-ou-quand-comment-sinscrire',
                    titre: "S'inscrire à l'examen officiel",
                  },
                ].map((lien) => (
                  <Link prefetch={false}
                    key={lien.href}
                    href={lien.href}
                    className="block py-3 font-medium text-gray-900 underline-offset-4 hover:underline"
                  >
                    {lien.titre}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
