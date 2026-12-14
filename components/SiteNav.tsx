'use client';

import Link from 'next/link';

type Current = 'home' | 'pricing';

/**
 * Shared navbar: Home and Products & Pricing shown directly on every screen
 * size, no menu button. Same position on every page.
 */
export default function SiteNav({ current }: { current: Current }) {
  return (
    <header className="topbar">
      <nav className="navbar" aria-label="Main">
        <Link className="brand" href="/" aria-label="Uttam Bhartiya, home">
          <span className="brand-mark" aria-hidden="true">U</span>
          <span>Uttam</span>
        </Link>
        <div className="nav-links">
          <Link href="/" aria-current={current === 'home' ? 'page' : undefined}>Home</Link>
          <Link href="/products-pricing" aria-current={current === 'pricing' ? 'page' : undefined}>
            Products &amp; Pricing
          </Link>
        </div>
      </nav>
    </header>
  );
}
