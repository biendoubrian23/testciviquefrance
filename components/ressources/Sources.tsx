/** Les textes officiels sur lesquels la page s'appuie, avec le jour où nous les avons relus. */
export default function Sources({ sources }: { sources: { titre: string; url: string; date: string }[] }) {
  return (
    <section aria-labelledby="sources">
      <h2 id="sources" className="text-2xl font-bold text-gray-900">
        Sources
      </h2>
      <ul className="mt-4 space-y-3 text-gray-700">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener" className="text-primary-700 underline underline-offset-4">
              {s.titre}
            </a>
            , {s.date}.
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-600">Test Civique France est un site privé. Ce n’est pas un service de l’État.</p>
    </section>
  );
}
