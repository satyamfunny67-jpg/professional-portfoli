'use client';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px 20px',
        textAlign: 'center',
        fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
        color: '#18213b',
      }}
    >
      <div
        style={{
          maxWidth: '420px',
          background: '#ffffff',
          borderRadius: '16px',
          padding: '32px 24px',
          border: '1px solid rgba(24, 33, 59, 0.1)',
          boxShadow: '0 8px 24px rgba(24, 33, 59, 0.06)',
        }}
      >
        <h2 style={{ margin: '0 0 10px', fontSize: '20px', fontWeight: 800 }}>Page Not Available</h2>
        <p style={{ color: '#596278', fontSize: '14px', margin: '0 0 20px', lineHeight: 1.6 }}>
          The requested page could not be displayed.
        </p>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={() => reset()}
            style={{
              padding: '10px 20px',
              borderRadius: '100px',
              background: '#18213b',
              color: '#ffffff',
              border: 'none',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
          <a
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: '100px',
              border: '1.5px solid #18213b',
              color: '#18213b',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '13px',
            }}
          >
            Go Home
          </a>
        </div>
      </div>
    </div>
  );
}
