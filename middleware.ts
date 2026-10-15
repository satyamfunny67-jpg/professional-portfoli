import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Next.js Middleware
 * Must reside in project root to be executed by Next.js.
 * Redirects direct requests for /portfolio.html to canonical root "/" with 301.
 */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === '/portfolio.html') {
    const url = req.nextUrl.clone();
    url.pathname = '/';
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/portfolio.html'],
};
