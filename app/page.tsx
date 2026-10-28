import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Uttam Bhartiya | Web Developer & Software Engineer Chitrakoot',
  description:
    'Senior web developer, software engineer & UI/UX designer. Building custom websites, Next.js web apps, Android systems & AI automation for clients worldwide.',
  alternates: {
    canonical: 'https://www.uttambhartiya.in/',
  },
};

export default function Home() {
  return (
    <>
      {/* Semantic crawler fallback ensures search engines crawl indexable text and internal links */}
      <main style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0,0,0,0)', border: 0 }}>
        <h1>Uttam Bhartiya — Web Developer, Software Engineer &amp; UI/UX Designer</h1>
        <p>
          Senior web developer and UI/UX designer specializing in custom website development, responsive web design, Next.js web applications, Android systems, and AI automation for founders and businesses worldwide.
        </p>
        <nav aria-label="Quick links">
          <a href="#about">About</a> · <a href="#work">Projects</a> · <a href="#services">Services</a> · <a href="#book">Book Consultation</a> · <a href="#contact">Contact</a>
        </nav>
        <section>
          <h2>Core Capabilities</h2>
          <ul>
            <li>Production Web Applications (Next.js, React, TypeScript)</li>
            <li>Mobile Systems &amp; Android Apps</li>
            <li>AI Agent Architecture &amp; LLM Automation</li>
            <li>Scalable Backend Engineering &amp; REST APIs</li>
          </ul>
        </section>
        <section>
          <h2>Featured Client Projects</h2>
          <ul>
            <li><a href="https://redbrigade-lucknow.org/">Red Brigade Lucknow — NGO &amp; Social Impact Platform</a></li>
            <li><a href="https://www.shishuvidyaniketan.in/">Shishu Vidya Niketan — School Education Portal</a></li>
            <li><a href="https://www.paramountcoaching.co.in/">Paramount Coaching — EdTech Platform</a></li>
          </ul>
        </section>
        <section>
          <h2>Contact &amp; Location</h2>
          <p>Location: Chitrakoot Dham (Karwi), Uttar Pradesh 210205, India</p>
          <p>Phone: +91 79920 81882 | Email: businessofficialuttam@gmail.com</p>
          <p>
            Profiles: <a href="https://github.com/uttamongithb">GitHub</a> · <a href="https://www.linkedin.com/in/uttam-kb/">LinkedIn</a> · <a href="https://www.instagram.com/uttambhartiyaa/">Instagram</a> · <a href="https://www.facebook.com/profile.php?id=61594857262996">Facebook</a> · <a href="https://www.youtube.com/@uttambhartiyaa">YouTube</a>
          </p>
        </section>
      </main>
      <iframe
        title="Uttam Bhartiya - Web Developer & Software Engineer Portfolio"
        src="/portfolio.html"
        style={{ width: '100%', height: '100vh', border: 0, display: 'block' }}
      />
    </>
  );
}
