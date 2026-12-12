'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Current = 'home' | 'pricing';

/**
 * Site navbar. Same markup, classes and CSS (public/site.css, hx-* classes)
 * as the home page, so the navbar is identical on every page.
 */
export default function SiteNav({ current }: { current: Current }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const classes = ['hx-nav', scrolled && 'scrolled', open && 'open'].filter(Boolean).join(' ');

  return (
    <nav className={classes} id="nav" aria-label="Main">
      <Link className="hx-brand" href="/" aria-label="Uttam Bhartiya home">
        <span className="hx-mark" aria-hidden="true">U</span>Uttam
      </Link>

      <div className="hx-links" id="nav-links">
        <Link href="/" onClick={() => setOpen(false)} aria-current={current === 'home' ? 'page' : undefined}>
          Home
        </Link>
        <Link
          href="/products-pricing"
          onClick={() => setOpen(false)}
          aria-current={current === 'pricing' ? 'page' : undefined}
        >
          Products &amp; Pricing
        </Link>
      </div>

      <button
        className="hx-menu"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        ☰
      </button>
    </nav>
  );
}
