import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

// Dev only: tolerate corporate/self-signed TLS chains for local requests.
if (process.env.NODE_ENV === 'development' && process.env.NODE_TLS_REJECT_UNAUTHORIZED !== '0') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: Vérifier si l'utilisateur est VRAIMENT connecté
  let isAuthenticated = false;
  try {
    if (process.env.NODE_ENV === 'development') {
      // In local dev behind SSL interception, session lookup is more resilient than user verification.
      const { data: { session } } = await supabase.auth.getSession();
      isAuthenticated = !!session;
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      isAuthenticated = !!user;
    }
  } catch {
    // Erreur silencieuse - considérer comme non connecté
    console.warn('Middleware: Impossible de vérifier l\'utilisateur');
    isAuthenticated = false;
  }

  // Routes protégées
  const protectedRoutes = ['/dashboard', '/onboarding'];
  const isProtectedRoute = protectedRoutes.some((route) =>
    request.nextUrl.pathname.startsWith(route)
  );

  // Si route protégée et PAS connecté → redirection login
  if (isProtectedRoute && !isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    // La page demandée (un lien d'e-mail, un signet) s'ouvre après la connexion.
    url.searchParams.set('suite', request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }

  // Si sur login/signup ET connecté → redirection dashboard
  const authRoutes = ['/login', '/signup'];
  const isAuthRoute = authRoutes.includes(request.nextUrl.pathname);
  
  if (isAuthRoute && isAuthenticated) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
