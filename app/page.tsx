export default function Home() {
  return (
    <>
      <header
        style={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: 0,
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          borderWidth: 0,
        }}
      >
        <h1>Uttam Bhartiya Portfolio | Best Web Developer &amp; Software Engineer in Chitrakoot</h1>
        <p>
          Top-rated website developer and software engineer in Chitrakoot, Uttar Pradesh. Specializing in React, Next.js, Node.js, MERN stack, custom website design, e-commerce, and high-performance web applications. Available for local clients near you and worldwide.
        </p>
        <nav>
          <a href="/privacy-policy">Privacy Policy</a>
          <a href="/terms">Terms of Service</a>
        </nav>
      </header>
      <iframe
        title="Uttam Bhartiya - Web Developer & Software Engineer Portfolio"
        src="/portfolio.html"
        style={{ width: '100%', height: '100vh', border: 0, display: 'block' }}
      />
    </>
  );
}
