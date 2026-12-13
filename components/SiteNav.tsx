import Link from 'next/link';
import '../app/v2.css';
import { v2FontClass } from '../lib/v2-fonts';

type Current = 'home' | 'pricing';

/**
 * Shared navbar: Home and Products & Pricing shown directly on every screen
 * size, no menu button. Same position on every page.
 */
export default function SiteNav({ current }: { current: Current }) {
  return (
    <header className={`v2 topbar ${v2FontClass}`}>
      <nav className="navbar" aria-label="Main">
        <Link className="v2-brand" href="/" aria-label="Uttam Bhartiya, home">
          <span className="v2-brand-mark" aria-hidden="true">U</span>
          <span>Uttam</span>
        </Link>
        <div className="v2-nav-links">
          <Link href="/" aria-current={current === 'home' ? 'page' : undefined}>Home</Link>
          <Link href="/products-pricing" aria-current={current === 'pricing' ? 'page' : undefined}>
            Products &amp; Pricing
          </Link>
        </div>
      </nav>
    </header>
  );
}
