import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Uttam Bhartiya Portfolio',
  description: 'The page you are looking for does not exist. Return to Uttam Bhartiya portfolio home.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fffdfa',
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
        padding: '24px',
        boxSizing: 'border-box',
        color: '#18213b',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          width: '100%',
          textAlign: 'center',
          background: '#ffffff',
          border: '1px solid rgba(24, 33, 59, 0.12)',
          borderRadius: '20px',
          padding: '40px 28px',
          boxShadow: '0 12px 36px rgba(24, 33, 59, 0.08)',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(77, 120, 255, 0.12)',
            color: '#4d78ff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '28px',
            fontWeight: 800,
            marginBottom: '18px',
          }}
        >
          404
        </div>
        <h1
          style={{
            fontSize: '24px',
            fontWeight: 800,
            margin: '0 0 10px',
            letterSpacing: '-0.02em',
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: '14px',
            lineHeight: 1.6,
            color: '#596278',
            margin: '0 0 24px',
          }}
        >
          The page or resource you are looking for could not be found or may have been moved.
        </p>
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: '#18213b',
            color: '#ffffff',
            border: 'none',
            borderRadius: '100px',
            padding: '12px 28px',
            fontSize: '14px',
            fontWeight: 700,
            textDecoration: 'none',
            transition: 'opacity 0.2s',
          }}
        >
          Return to Home →
        </Link>
      </div>
    </main>
  );
}
