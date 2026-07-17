import { DASHBOARD_ROUTES, UserRole } from '@/constants/roles';
import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Protected route group patterns and their required roles
const PROTECTED_ROUTES: Record<string, UserRole[]> = {
  '/admin': [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  '/super-admin': [UserRole.SUPER_ADMIN],
  '/team': [UserRole.TEAM_MEMBER, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  '/developer': [UserRole.DEVELOPER, UserRole.SUPER_ADMIN],
  '/user': [UserRole.USER, UserRole.TEAM_MEMBER, UserRole.ADMIN, UserRole.SUPER_ADMIN], // All logged-in users can access user routes
};

const PUBLIC_ROUTES = ['/auth', '/api/auth', '/api/health', '/api/seed', '/'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (PUBLIC_ROUTES.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Check authentication for protected routes
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    // Redirect to sign-in if not authenticated
    const signInUrl = new URL('/auth/signin', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Check role-based access for protected route groups
  const userRole = (token as any).role;

  for (const [route, allowedRoles] of Object.entries(PROTECTED_ROUTES)) {
    if (pathname.startsWith(route)) {
      if (!allowedRoles.includes(userRole)) {
        // Redirect to user's dashboard on permission denied
        const dashboardUrl = DASHBOARD_ROUTES[userRole as keyof typeof DASHBOARD_ROUTES] || '/user/dashboard';
        return NextResponse.redirect(new URL(dashboardUrl, request.url));
      }
      break;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public).*)',
  ],
};
