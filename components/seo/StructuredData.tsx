/**
 * Des données structurées JSON-LD, dans le HTML de la page. Un `<script>`
 * ordinaire et non `next/script` : `beforeInteractive` hors de la mise en page
 * racine n'écrit rien que Google puisse lire sans exécuter de JavaScript.
 */
export default function StructuredData({ donnees }: { donnees: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, '\\u003c') }}
    />
  );
}
