'use client';

export default function RootGlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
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
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(255, 109, 97, 0.12)',
              color: '#ff6d61',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: 'bold',
              marginBottom: '18px',
            }}
          >
            !
          </div>
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 800,
              margin: '0 0 10px',
              letterSpacing: '-0.02em',
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              fontSize: '14px',
              lineHeight: 1.6,
              color: '#596278',
              margin: '0 0 24px',
            }}
          >
            An unexpected error occurred. Please refresh the page to continue.
          </p>
          <button
            onClick={() => reset()}
            style={{
              background: '#18213b',
              color: '#ffffff',
              border: 'none',
              borderRadius: '100px',
              padding: '12px 28px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Refresh Page
          </button>
        </div>
      </body>
    </html>
  );
}
