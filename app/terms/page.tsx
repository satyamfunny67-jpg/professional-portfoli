import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Uttam Bhartiya Portfolio',
  description:
    'Terms of service and consultation booking terms for Uttam Bhartiya Portfolio and technical consulting services.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  const lastUpdated = 'October 8, 2026';

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Link href="/" style={styles.backLink}>
            ← Back to Home
          </Link>
          <h1 style={styles.title}>Terms of Service</h1>
          <p style={styles.subTitle}>
            Application: <strong>Uttam Bhartiya Portfolio</strong> (also referred to as &ldquo;Portfolio&rdquo;)
          </p>
          <p style={styles.meta}>Last updated: {lastUpdated}</p>
        </div>

        <div style={styles.content}>
          <section style={styles.section}>
            <h2 style={styles.heading}>1. Acceptance of Terms</h2>
            <p style={styles.paragraph}>
              By accessing and using this website (
              <a href="https://www.uttambhartiya.in" style={styles.link}>
                https://www.uttambhartiya.in
              </a>
              ) or booking a technical consultation session, you agree to comply with and be bound by these Terms of
              Service.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>2. Services Provided</h2>
            <p style={styles.paragraph}>
              Uttam Bhartiya offers web development, software engineering, architecture guidance, and 1-on-1 technical
              strategy consultation calls conducted over Google Meet.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>3. Consultations & Payments</h2>
            <p style={styles.paragraph}>
              Consultation bookings require choosing an available time slot and completing payment via our authorized
              payment gateway (Razorpay).
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <strong>100% Project Credit:</strong> If you hire Uttam Bhartiya for custom development within 30 days of
                your paid consultation, the full consultation fee is credited directly as a discount on your project
                invoice.
              </li>
              <li style={styles.listItem}>
                <strong>Rescheduling:</strong> You may reschedule your call up to 2 hours before the scheduled start time
                by contacting support via email.
              </li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>4. Intellectual Property</h2>
            <p style={styles.paragraph}>
              All website designs, code snippets, project case studies, and branding displayed on this portfolio are the
              intellectual property of Uttam Bhartiya unless otherwise credited.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>5. Contact Information</h2>
            <p style={styles.paragraph}>For any questions regarding these terms, please contact:</p>
            <div style={styles.contactCard}>
              <p style={{ margin: '4px 0' }}>
                <strong>Name:</strong> Uttam Bhartiya
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Email:</strong>{' '}
                <a href="mailto:businessofficialuttam@gmail.com" style={styles.link}>
                  businessofficialuttam@gmail.com
                </a>
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Website:</strong>{' '}
                <a href="https://www.uttambhartiya.in" style={styles.link}>
                  https://www.uttambhartiya.in
                </a>
              </p>
            </div>
          </section>
        </div>

        <div style={styles.footer}>
          <Link href="/" style={styles.homeBtn}>
            Return to Portfolio
          </Link>
          <Link href="/privacy-policy" style={styles.termsLink}>
            Privacy Policy →
          </Link>
        </div>
      </div>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0f1d',
    color: '#e2e8f0',
    fontFamily:
      'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  card: {
    maxWidth: '860px',
    width: '100%',
    backgroundColor: '#121829',
    borderRadius: '16px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
    padding: '40px',
  },
  header: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    paddingBottom: '24px',
    marginBottom: '32px',
  },
  backLink: {
    color: '#60a5fa',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 500,
    display: 'inline-block',
    marginBottom: '16px',
  },
  title: {
    fontSize: '32px',
    fontWeight: 700,
    color: '#ffffff',
    margin: '0 0 8px 0',
    letterSpacing: '-0.02em',
  },
  subTitle: {
    fontSize: '15px',
    color: '#94a3b8',
    margin: '0 0 4px 0',
  },
  meta: {
    fontSize: '13px',
    color: '#64748b',
    margin: 0,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  heading: {
    fontSize: '20px',
    fontWeight: 600,
    color: '#38bdf8',
    margin: 0,
    letterSpacing: '-0.01em',
  },
  paragraph: {
    fontSize: '15px',
    lineHeight: 1.7,
    color: '#cbd5e1',
    margin: 0,
  },
  list: {
    margin: 0,
    paddingLeft: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  listItem: {
    fontSize: '14.5px',
    lineHeight: 1.65,
    color: '#cbd5e1',
  },
  link: {
    color: '#60a5fa',
    textDecoration: 'underline',
  },
  contactCard: {
    backgroundColor: '#1a2238',
    borderRadius: '10px',
    padding: '16px 20px',
    border: '1px solid rgba(96, 165, 250, 0.2)',
    fontSize: '14px',
    color: '#e2e8f0',
  },
  footer: {
    marginTop: '40px',
    paddingTop: '24px',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
  },
  homeBtn: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    textDecoration: 'none',
    padding: '10px 20px',
    borderRadius: '8px',
    fontWeight: 600,
    fontSize: '14px',
    display: 'inline-block',
  },
  termsLink: {
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
  },
};
