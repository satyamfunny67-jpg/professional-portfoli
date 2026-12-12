'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type Current = 'home' | 'pricing';

/**
 * Site navbar. Uses the same markup and classes as the home page
 * (public/portfolio.html) so both pages share placement, spacing and the
 * mobile drawer from app/portfolio.css.
 */
export default function SiteNav({ current }: { current: Current }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  // Same behaviour as the home page: a stronger background after scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={['nav', scrolled && 'scrolled', open && 'open'].filter(Boolean).join(' ')} id="nav">
      <Link className="brand" href="/" aria-label="Uttam Bhartiya home">
        <span className="brand-mark">U</span>Uttam
      </Link>

      <div className="sidebar-backdrop" onClick={close} aria-hidden="true" />

      <div className="nav-links" id="nav-links">
        <div className="sidebar-header">
          <span className="sidebar-title">// NAVIGATION</span>
          <button className="sidebar-close" type="button" aria-label="Close navigation" onClick={close}>
            ✕
          </button>
        </div>
        <Link href="/" onClick={close} aria-current={current === 'home' ? 'page' : undefined}>
          Home
        </Link>
        <Link
          href="/products-pricing"
          onClick={close}
          aria-current={current === 'pricing' ? 'page' : undefined}
        >
          Products &amp; Pricing
        </Link>
      </div>

      <button
        className="menu"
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
