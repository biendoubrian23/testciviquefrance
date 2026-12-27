import { lireLivraison } from '@/lib/contacts/base';
import { agenda, planning } from '@/lib/contacts/planning';

/** Le planning en fichier d'agenda. `?h=19:00` : l'heure choisie sur la page. */
export async function GET(request: Request, { params }: { params: Promise<{ livraison: string }> }) {
  const { livraison } = await params;
  const l = await lireLivraison(livraison);
  if (l?.ressource !== 'planning') return new Response('Lien inconnu', { status: 404 });
  const h = new URL(request.url).searchParams.get('h') ?? '';
  const heure = /^([01]\d|2[0-2]):[0-5]\d$/.test(h) ? h : '19:00';
  return new Response(agenda(planning(l.donnees), `https://www.testciviquefrance.fr/ma-ressource/${livraison}`, heure), {
    headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': 'attachment; filename="planning-examen-civique.ics"', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' },
  });
}
