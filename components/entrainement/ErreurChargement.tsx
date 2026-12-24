/** Rien n'a pu être chargé : on le dit, et on propose de réessayer. */
export default function ErreurChargement({ onReessayer }: { onReessayer: () => void }) {
  return (
    <div role="alert" className="carte p-5">
      <p className="font-semibold text-gray-900">Le chargement n&apos;a pas marché.</p>
      <p className="mt-1 text-gray-600">Vérifiez votre connexion internet.</p>
      <button type="button" onClick={onReessayer} className="bouton-plein mt-4 w-full sm:w-auto">
        Réessayer
      </button>
    </div>
  );
}
