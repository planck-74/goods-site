import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const session = request.cookies.get('goods_session');
  const { pathname } = request.nextUrl;

  // Protect the profile page and any of its subpaths
  if (pathname.startsWith('/profile')) {
    if (!session) {
      const checkoutUrl = new URL('/checkout', request.url);
      checkoutUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(checkoutUrl);
    }
  }

  return NextResponse.next();
}

// Config to specify which paths should trigger the middleware
export const config = {
  matcher: ['/profile/:path*'],
};
