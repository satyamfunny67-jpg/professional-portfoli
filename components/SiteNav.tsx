'use client';

import Link from 'next/link';
import styles from './SiteNav.module.css';

type Current = 'home' | 'pricing';

/**
 * Shared navbar: Home and Products & Pricing, shown directly on every screen
 * size with no menu button. Same position on every page.
 */
export default function SiteNav({ current }: { current: Current }) {
  return (
    <header className={styles.bar}>
      <nav className={styles.inner} aria-label="Main">
        <Link className={styles.brand} href="/" aria-label="Uttam Bhartiya, home">
          <span className={styles.mark} aria-hidden="true">U</span>
          <span>Uttam</span>
        </Link>
        <div className={styles.links}>
          <Link className={styles.link} href="/" aria-current={current === 'home' ? 'page' : undefined}>
            Home
          </Link>
          <Link
            className={styles.link}
            href="/products-pricing"
            aria-current={current === 'pricing' ? 'page' : undefined}
          >
            Products &amp; Pricing
          </Link>
        </div>
      </nav>
    </header>
  );
}
