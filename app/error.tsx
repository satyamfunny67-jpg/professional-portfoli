'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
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
          An unexpected error occurred while loading this page. Please try refreshing or return to the home page.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            onClick={() => reset()}
            style={{
              background: '#18213b',
              color: '#ffffff',
              border: 'none',
              borderRadius: '100px',
              padding: '12px 24px',
              fontSize: '14px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
          >
            Try Again
          </button>
          <a
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'transparent',
              color: '#18213b',
              border: '1.5px solid #18213b',
              borderRadius: '100px',
              padding: '12px 20px',
              fontSize: '14px',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
