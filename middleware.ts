import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Next.js Middleware
 * Must reside in project root to be executed by Next.js.
 * Redirects direct visits to /portfolio.html to the canonical root "/" (301).
 * The home page embeds /portfolio.html in an iframe, so embedded requests
 * (Sec-Fetch-Dest: iframe) are passed through to avoid a redirect loop.
 */
export function middleware(req: NextRequest) {
  if (req.nextUrl.pathname === '/portfolio.html') {
    const isEmbedded = req.headers.get('sec-fetch-dest') === 'iframe';
    if (!isEmbedded) {
      const url = req.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url, 301);
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/portfolio.html'],
};
