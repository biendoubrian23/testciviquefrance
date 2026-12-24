'use client';

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Vous êtes hors ligne
        </h1>
        <p className="text-gray-600 mb-6">
          Vérifiez votre connexion, puis réessayez.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bouton-plein"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
