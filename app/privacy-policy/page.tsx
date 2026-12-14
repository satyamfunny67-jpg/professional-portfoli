import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Uttam Bhartiya Portfolio',
  description:
    'Privacy policy for Uttam Bhartiya Portfolio and consultation booking services. Learn how we collect, protect, and handle your data and Google Calendar integration.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'October 8, 2026';

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Link href="/" style={styles.backLink}>
            ← Back to Home
          </Link>
          <h1 style={styles.title}>Privacy Policy</h1>
          <p style={styles.subTitle}>
            Application: <strong>Uttam Bhartiya Portfolio</strong> (also referred to as &ldquo;Portfolio&rdquo;)
          </p>
          <p style={styles.meta}>Last updated: {lastUpdated}</p>
        </div>

        <div style={styles.content}>
          <section style={styles.section}>
            <h2 style={styles.heading}>1. Overview</h2>
            <p style={styles.paragraph}>
              Welcome to the official portfolio and consultation platform of <strong>Uttam Bhartiya</strong> (
              <a href="https://www.uttambhartiya.in" style={styles.link}>
                https://www.uttambhartiya.in
              </a>
              ). We respect your privacy and are committed to protecting any personal information you share with us
              when exploring portfolio projects, sending contact inquiries, or booking technical consultation sessions.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>2. Information We Collect</h2>
            <p style={styles.paragraph}>When you interact with this website, we may collect the following information:</p>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <strong>Contact Information:</strong> Your name, email address, phone number, and organization name when
                you submit an inquiry or schedule a consultation.
              </li>
              <li style={styles.listItem}>
                <strong>Project & Consultation Details:</strong> Business category, project goals, estimated budget,
                and technical scope notes provided in booking forms.
              </li>
              <li style={styles.listItem}>
                <strong>Payment Information:</strong> For paid consultations, transactions are processed securely through{' '}
                <strong>Razorpay</strong> (RBI-authorized payment gateway). We do not store your credit card, debit
                card, or UPI PIN on our servers.
              </li>
              <li style={styles.listItem}>
                <strong>Technical Analytics:</strong> Anonymized visitor telemetry such as browser type, operating
                system, referrer URL, and general geographic location (city/country level) to enhance website speed and
                security.
              </li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>3. How We Use Google Calendar & Google OAuth Data</h2>
            <p style={styles.paragraph}>
              Our application integrates with the <strong>Google Calendar API</strong> to facilitate automated scheduling
              of 1-on-1 technical consultation calls:
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <strong>Event Scheduling:</strong> Google OAuth is used solely to check available host slots and
                automatically generate a Google Calendar event containing a unique Google Meet video link for both the
                client and host.
              </li>
              <li style={styles.listItem}>
                <strong>No Data Reselling or Advertising:</strong> Google user data accessed via Google Calendar APIs is
                never sold, shared with advertising brokers, or used for automated marketing profiling.
              </li>
              <li style={styles.listItem}>
                <strong>Limited Scope Use:</strong> We strictly request only the minimal calendar permissions required to
                create and manage the booked consultation event.
              </li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>4. Third-Party Service Providers</h2>
            <p style={styles.paragraph}>
              We partner with trusted industry-standard service providers to deliver our services:
            </p>
            <ul style={styles.list}>
              <li style={styles.listItem}>
                <strong>Google APIs & Workspace:</strong> For calendar scheduling and video conferencing (Google Meet).
              </li>
              <li style={styles.listItem}>
                <strong>Razorpay Payments:</strong> For 256-bit SSL encrypted payment processing.
              </li>
              <li style={styles.listItem}>
                <strong>Telegram Bot API:</strong> For instant administrative notification alerts when an inquiry or
                booking is made.
              </li>
              <li style={styles.listItem}>
                <strong>SMTP Email Provider:</strong> For sending booking confirmations and calendar invites.
              </li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>5. Data Security & Retention</h2>
            <p style={styles.paragraph}>
              We implement industry-standard 256-bit encryption (SSL/TLS) for all data in transit. Your personal
              information is retained only for as long as necessary to fulfill the requested consultation, maintain
              client records, or comply with legal requirements.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>6. Your Rights & Data Deletion</h2>
            <p style={styles.paragraph}>
              You have the right to request a copy of the personal information we hold about you, or to request the
              correction or deletion of your data at any time. To exercise these rights, please email us directly.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.heading}>7. Contact Us</h2>
            <p style={styles.paragraph}>
              If you have any questions, concerns, or requests regarding this Privacy Policy or how your data is handled,
              please reach out:
            </p>
            <div style={styles.contactCard}>
              <p style={{ margin: '4px 0' }}>
                <strong>Name:</strong> Uttam Bhartiya
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Application:</strong> Uttam Bhartiya Portfolio
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Website:</strong>{' '}
                <a href="https://www.uttambhartiya.in" style={styles.link}>
                  https://www.uttambhartiya.in
                </a>
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Email:</strong>{' '}
                <a href="mailto:businessofficialuttam@gmail.com" style={styles.link}>
                  businessofficialuttam@gmail.com
                </a>
              </p>
              <p style={{ margin: '4px 0' }}>
                <strong>Location:</strong> Chitrakoot, Uttar Pradesh, India (210205)
              </p>
            </div>
          </section>
        </div>

        <div style={styles.footer}>
          <Link href="/" style={styles.homeBtn}>
            Return to Portfolio
          </Link>
          <Link href="/terms" style={styles.termsLink}>
            Terms of Service →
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
