import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Globe, ShoppingCart, Video } from 'lucide-react';
import styles from './products-pricing.module.css';

export const metadata: Metadata = {
  title: 'Products & Pricing | Uttam Bhartiya',
  description:
    'Website build packages, catalogue website plans for sellers with up to 100 products, and 1-on-1 technical consultation. Clear pricing in INR.',
  alternates: {
    canonical: '/products-pricing',
  },
};

const CONTACT_EMAIL = 'businessofficialuttam@gmail.com';

type Feature = string;

const plans = [
  {
    id: 'website',
    accent: '#4d78ff',
    icon: Globe,
    title: 'Custom Website Build',
    description: 'A professional, fully responsive website built around your business, delivered in one project.',
    badge: 'Most popular',
    priceLabel: '₹20,000',
    originalPrice: '₹30,000',
    priceUnit: 'one-time',
    priceNote: 'Current price, shown against the regular ₹30,000.',
    features: [
      'Up to 6 pages',
      'Fully responsive design for mobile and desktop',
      'Modern UI/UX designed around your brand',
      'SEO-ready structure',
      'Delivered as a complete, working website',
    ] as Feature[],
    cta: { label: 'Start your website', href: `mailto:${CONTACT_EMAIL}?subject=Custom%20Website%20Build%20(%E2%82%B920%2C000)` },
  },
  {
    id: 'catalogue',
    accent: '#8960f7',
    icon: ShoppingCart,
    title: 'Catalogue Website',
    description: 'A ready-to-sell product catalogue where sellers list and showcase their products online.',
    badge: 'Subscription',
    priceLabel: '₹2,000',
    priceUnit: '/ month',
    priceNote: 'Pick a longer term to lower your monthly rate.',
    tiers: [
      { name: 'Monthly', note: 'Standard rate', price: '₹2,000 / mo' },
      { name: '3+ months', note: 'Committed term', price: '₹1,500 / mo' },
      { name: '1 year', note: 'Best value', price: '₹1,000 / mo' },
    ],
    features: [
      'Sellers can list up to 100 products',
      'Product pages with images, price and description',
      'Mobile-friendly catalogue and search',
      'Monthly, 3-month, or 1-year terms',
    ] as Feature[],
    cta: { label: 'Get the catalogue plan', href: `mailto:${CONTACT_EMAIL}?subject=Catalogue%20Website%20Plan` },
  },
  {
    id: 'consultation',
    accent: '#ff6d61',
    icon: Video,
    title: '1-on-1 Consultation',
    description: 'Expert technical guidance over Google Meet to plan your product, stack, and next steps.',
    badge: '30 minutes',
    priceLabel: '₹2,999',
    priceUnit: 'per session',
    priceNote: 'Fee is credited toward your project if you hire within 30 days.',
    features: [
      '30-minute 1-on-1 Google Meet session',
      'Website, app, and architecture advice',
      'Review of your idea or existing project',
      'Clear action plan after the call',
      'Booking with secure Razorpay payment',
    ] as Feature[],
    cta: { label: 'Book a session', href: '/#book' },
  },
];

export default function ProductsPricingPage() {
  return (
    <div className={styles.page}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=DM+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />

      <nav className={styles.nav} aria-label="Main">
        <div className={`${styles.wrap} ${styles.navInner}`}>
          <Link href="/" className={styles.brand} aria-label="Uttam Bhartiya home">
            <span className={styles.brandMark} aria-hidden="true">U</span>Uttam
          </Link>
          <div className={styles.navLinks}>
            <Link href="/#work" className={styles.navLink}>Projects</Link>
            <Link href="/#contact" className={`${styles.navLink} ${styles.navLinkHide}`}>Contact</Link>
            <Link href="/products-pricing" className={`${styles.navLink} ${styles.navLinkActive}`} aria-current="page">
              Products &amp; Pricing
            </Link>
            <Link href="/#book" className={`${styles.navCta}`}>
              Book Call <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <section className={styles.hero}>
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Products &amp; Pricing</p>
            <h1 className={styles.title}>
              Simple pricing, <span>built to grow</span> with you
            </h1>
            <p className={styles.subtitle}>
              Choose a custom website, a catalogue platform for your products, or a one-on-one consultation. All prices
              are in Indian Rupees (INR).
            </p>
          </div>
        </section>

        <section className={styles.wrap} aria-label="Pricing plans">
          <div className={styles.grid}>
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <article
                  key={plan.id}
                  className={styles.card}
                  style={{ ['--accent' as string]: plan.accent }}
                  aria-labelledby={`${plan.id}-title`}
                >
                  <span className={styles.badge}>{plan.badge}</span>

                  <div className={styles.iconWrap} aria-hidden="true">
                    <Icon size={26} strokeWidth={2.2} />
                  </div>

                  <h2 id={`${plan.id}-title`} className={styles.cardTitle}>
                    {plan.title}
                  </h2>
                  <p className={styles.cardDesc}>{plan.description}</p>

                  <div className={styles.priceRow}>
                    {plan.originalPrice && <span className={styles.oldPrice}>{plan.originalPrice}</span>}
                    <span className={styles.price}>{plan.priceLabel}</span>
                    <span className={styles.priceUnit}>{plan.priceUnit}</span>
                    <span className={styles.priceNote}>{plan.priceNote}</span>
                  </div>

                  {plan.tiers && (
                    <ul className={styles.tiers} aria-label="Catalogue pricing by term">
                      {plan.tiers.map((t) => (
                        <li key={t.name} className={styles.tier}>
                          <span className={styles.tierName}>
                            {t.name}
                            <small>{t.note}</small>
                          </span>
                          <span className={styles.tierPrice}>{t.price}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className={styles.features}>
                    {plan.features.map((f) => (
                      <li key={f}>
                        <span className={styles.check} aria-hidden="true">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <a href={plan.cta.href} className={styles.btn}>
                    {plan.cta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          <div className={styles.notes}>
            <div>
              <h3 className={styles.noteTitle}>Clear pricing</h3>
              <p className={styles.noteText}>Every price is shown in full, in INR, before you choose.</p>
            </div>
            <div>
              <h3 className={styles.noteTitle}>Flexible terms</h3>
              <p className={styles.noteText}>Start monthly and move to a longer term any time to save.</p>
            </div>
            <div>
              <h3 className={styles.noteTitle}>Questions first?</h3>
              <p className={styles.noteText}>
                Email{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: 'inherit', fontWeight: 700 }}>
                  {CONTACT_EMAIL}
                </a>{' '}
                and I will help you pick the right plan.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <div>
            <strong>Uttam Bhartiya Portfolio</strong> · Full-Stack Web Developer &amp; Software Engineer
            <div style={{ marginTop: 6, opacity: 0.85 }}>
              Chitrakoot Dham (Karwi), Uttar Pradesh 210205, India · <a href="tel:+917992081882">+91 79920 81882</a>
            </div>
          </div>
          <div className={styles.footerLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/">Home ↑</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
