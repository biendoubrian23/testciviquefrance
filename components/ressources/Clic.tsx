'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { vraimentOuvert } from './vraimentOuvert';

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

/**
 * Compte le clic d'un e-mail (`?clic=`), une fois la page vraiment affichée, puis le retire de l'adresse : un lien copié
 * ne porte plus rien. `offre` : le jeton de la page faite pour cette personne. `puis` : la page attendait cette preuve, elle se relit.
 */
export default function Clic({ offre, puis = false }: { offre?: string; puis?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    const clic = new URLSearchParams(location.search).get('clic');
    const valable = clic !== null && UUID.test(clic);
    if (!valable && !offre) return;
    return vraimentOuvert(() => {
      const url = new URL(location.href);
      url.searchParams.delete('clic');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
      fetch('/api/contacts/clic', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...(valable && { clic }), ...(offre && { offre }) }),
        keepalive: true,
      })
        .then((r) => {
          if (puis && r.ok) router.refresh();
        })
        .catch(() => {});
    });
  }, [offre, puis, router]);
  return null;
}
