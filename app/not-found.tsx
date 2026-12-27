import Ailleurs from '@/components/layout/Ailleurs';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

/**
 * Aucune page 404 (consigne de Brian) : `cloudflare/absente.mjs` redirige avant que ceci ne s'affiche.
 * Si une page l'affichait quand même, elle emmènerait ailleurs elle-même, sans message.
 */
export default function NotFound() {
  return (
    <>
      <Ailleurs />
      <Header />
      <main className="min-h-[60vh]" />
      <Footer />
    </>
  );
}
