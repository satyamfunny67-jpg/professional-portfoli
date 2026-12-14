'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './SiteNav.module.css';

/**
 * Shared navbar for the public pages: Home and Products & Pricing, shown
 * directly on every screen size with no menu button. Rendered once by the
 * (site) layout, so it is in the same place on every page. The active item
 * follows the current URL.
 */
export default function SiteNav() {
  const pathname = usePathname() || '/';
  const onPricing = pathname === '/products-pricing' || pathname.startsWith('/products-pricing/');

  return (
    <header className={styles.bar}>
      <nav className={styles.inner} aria-label="Main">
        <Link className={styles.brand} href="/" aria-label="Uttam Bhartiya, home">
          <span className={styles.mark} aria-hidden="true">U</span>
          <span>Uttam</span>
        </Link>
        <div className={styles.links}>
          <Link className={styles.link} href="/" aria-current={onPricing ? undefined : 'page'}>
            Home
          </Link>
          <Link
            className={styles.link}
            href="/products-pricing"
            aria-current={onPricing ? 'page' : undefined}
          >
            Products &amp; Pricing
          </Link>
        </div>
      </nav>
    </header>
  );
}
