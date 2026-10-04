import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Block direct access to /portfolio.html.
 *
 * The site serves the static portfolio HTML at "/" via a beforeFiles rewrite
 * in next.config.mjs. Leaving /portfolio.html directly accessible creates
 * duplicate content (identical body served at two URLs). Returning 404 here
 * tells search engines the canonical URL is "/" only.
 *
 * Middleware runs BEFORE beforeFiles rewrites, so a request to "/" passes
 * through unaffected and is then rewritten to /portfolio.html for serving.
 */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === '/portfolio.html') {
    return new Response(null, { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/portfolio.html'],
};