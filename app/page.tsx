import Link from 'next/link';
import { ArrowRight, Bot, Check, Code2, Database, Smartphone } from 'lucide-react';
import SiteNav from '../components/SiteNav';
import ProjectsGrid from '../components/ProjectsGrid';
import { Hero } from '../components/home/Hero';
import { CONTACT, projects, socials } from '../lib/projects';

const steps = [
  { n: '01', t: 'Consult', d: 'We meet to understand your idea, business, requirements, challenges and goals.' },
  { n: '02', t: 'Plan', d: 'You get the solution, features, user flow, architecture, stack, timeline and cost before anything is built.' },
  { n: '03', t: 'Prepare', d: 'You share content, brand assets and documents. Development starts once the plan is approved and the advance is paid.' },
  { n: '04', t: 'Build & deliver', d: 'We build to the approved plan, test it, make the agreed revisions and hand over a working product.' },
];

const faqs = [
  {
    q: 'What engineering services do you provide for founders and businesses?',
    a: 'End-to-end digital products: high-performance Next.js and React web applications, scalable Node.js and TypeScript backends, mobile apps, database systems and custom AI agent automation.',
  },
  {
    q: 'How do you work with remote and international clients?',
    a: 'Through weekly agile sprints, asynchronous Slack and sprint updates, and scheduled one-to-one Google Meet strategy sessions. Clients in the US, UK, Europe, India and elsewhere work this way.',
  },
  {
    q: 'What is a typical timeline?',
    a: 'About 2 to 3 weeks for a focused MVP and 6 to 10 weeks for a full-stack platform. Every project follows a fixed plan: understand and scope, architecture, production engineering and final deployment.',
  },
  {
    q: 'How do I book a strategy session?',
    a: 'Message me on WhatsApp or email with a short brief. A 60-minute private Google Meet call costs ₹2999, and that fee is credited in full if you start a project with me within 30 days.',
  },
];

export default function Home() {
  return (
    <>
      <SiteNav current="home" />

      <main id="main">
        {/* HERO: original hero section (commit 2754c5d) */}
        <Hero />

        {/* ABOUT */}
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div className="portrait-frame">
              <img src="/about/portrait.webp" alt="Uttam Bhartiya sitting at a desk" loading="lazy" />
              <div className="portrait-caption">The human behind the screens</div>
            </div>
            <div className="about-copy">
              <span className="eyebrow mono">The creator behind the screen</span>
              <h3 id="about-title" style={{ marginTop: 16 }}>Software built to scale.</h3>
              <p>
                I&apos;m Uttam Bhartiya, a senior web developer, software engineer and UI/UX designer. I work across
                design and code with Next.js, React, TypeScript and Node.js, turning complex ideas into fast, intuitive
                and scalable digital experiences.
              </p>
              <div className="roles" aria-label="Roles">
                <span>Web developer</span><span>UI/UX designer</span><span>Android systems</span><span>AI agents &amp; automation</span>
              </div>
              <div className="stats">
                <div className="stat"><b>14+</b><span>Published client and live projects</span></div>
                <div className="stat"><b>6+</b><span>Industries brought to life</span></div>
              </div>
              <div className="socials" aria-label="Social profiles">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow mono">Selected work · 01—14</span>
              <h2 id="work-title">Websites built to make an impact.</h2>
              <p>Each project has its own visual voice and a clear path for real people to take action. Every link opens the live site.</p>
            </div>
            <ProjectsGrid projects={projects} />
          </div>
        </section>

        {/* CAPABILITIES */}
        <section className="section" id="capabilities" aria-labelledby="cap-title">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow mono">Engineering capabilities</span>
              <h2 id="cap-title">Modern stacks, built for production.</h2>
              <p>From full-stack web platforms and Android apps to AI agents and database architecture.</p>
            </div>
            <div className="cap-bento">
              <article className="cap">
                <div className="cap-icon"><Code2 size={24} aria-hidden="true" /></div>
                <h3>Web development</h3>
                <p>Custom websites and web apps engineered with Next.js, React, Node.js and TypeScript.</p>
                <div className="chips"><span>Next.js</span><span>React</span><span>TypeScript</span></div>
              </article>
              <article className="cap">
                <div className="cap-icon"><Smartphone size={24} aria-hidden="true" /></div>
                <h3>Android &amp; mobile</h3>
                <p>Cross-platform and native apps with smooth performance, clean UI and offline-first UX.</p>
                <div className="chips"><span>React Native</span><span>Android</span><span>Offline-first</span></div>
              </article>
              <article className="cap cap-wide">
                <div style={{ maxWidth: '46ch' }}>
                  <div className="cap-icon" style={{ marginBottom: 14 }}><Bot size={24} aria-hidden="true" /></div>
                  <h3>AI agents &amp; automation</h3>
                  <p style={{ marginTop: 10 }}>Autonomous agents, LLM integrations, multi-step orchestration and workflows that remove repetitive work.</p>
                </div>
                <div className="chips"><span>AI agents</span><span>LLM APIs</span><span>Workflows</span></div>
              </article>
              <article className="cap" style={{ gridColumn: 'span 6' }}>
                <div className="cap-icon"><Database size={24} aria-hidden="true" /></div>
                <h3>System design &amp; databases</h3>
                <p>Scalable backends, REST APIs, authentication and optimised SQL and NoSQL databases.</p>
                <div className="chips"><span>PostgreSQL</span><span>MongoDB</span><span>REST APIs</span><span>Auth</span></div>
              </article>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="section" id="process" aria-labelledby="process-title">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow mono">From spark to launch</span>
              <h2 id="process-title">A clear process, with no surprises.</h2>
              <p>You approve the plan and the cost before any development begins.</p>
            </div>
            <ol className="process" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {steps.map((s) => (
                <li className="step" key={s.n}>
                  <div className="step-dot">{s.n}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CONSULTATION */}
        <section className="section" id="consult" aria-labelledby="consult-title">
          <div className="wrap consult">
            <div className="consult-copy">
              <span className="eyebrow mono">1:1 technical consultation</span>
              <h2 id="consult-title" style={{ marginTop: 16 }}>Think it through before you invest.</h2>
              <p>
                A private 60-minute strategy call to check feasibility, choose the right stack and map an actionable
                roadmap for your product.
              </p>
              <ul className="checks">
                <li><Check size={18} aria-hidden="true" /><span><b>Websites and web apps:</b> responsive sites, Next.js and React apps, SaaS portals and speed optimisation.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><b>Mobile and Android:</b> cross-platform apps, offline architecture and Play Store launch roadmap.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><b>E-commerce:</b> custom storefronts, payment gateways, checkout and inventory workflows.</span></li>
                <li><Check size={18} aria-hidden="true" /><span><b>AI and automation:</b> custom assistants, LLM workflows and smart bots for business tasks.</span></li>
              </ul>
            </div>
            <aside className="consult-card" aria-label="Consultation price">
              <div>
                <span className="mono" style={{ color: '#b9c4dc' }}>60-minute private call</span>
                <div className="price" style={{ marginTop: 14 }}>₹2999 <small>/ session</small></div>
              </div>
              <p>Private Google Meet, a summarised technical plan and direct guidance from the engineer who builds the product.</p>
              <div className="credit-note">
                <strong>100% credited.</strong> If you build your project with me within 30 days, the full fee is deducted from the project cost.
              </div>
              <a className="btn btn-primary" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                Book on WhatsApp <ArrowRight size={18} aria-hidden="true" />
              </a>
            </aside>
          </div>
        </section>

        {/* FAQ */}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow mono">Questions</span>
              <h2 id="faq-title">Answers before you ask.</h2>
            </div>
            <div className="faq">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section" id="contact" aria-labelledby="contact-title">
          <div className="wrap contact">
            <div className="contact-card">
              <span className="eyebrow mono">Get in touch</span>
              <h2 id="contact-title" style={{ marginTop: 16 }}>Tell me what you want to build.</h2>
              <p>Send a short brief and I&apos;ll reply with my honest view on scope, stack and timeline.</p>
              <div className="contact-list">
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email} <span aria-hidden="true">→</span></a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: +91 79920 81882 <span aria-hidden="true">→</span></a>
              </div>
            </div>
            <div className="contact-card" style={{ background: 'var(--cloud-100)' }}>
              <span className="eyebrow mono">Where I work</span>
              <h2 style={{ marginTop: 16, fontSize: 'clamp(28px, 3vw, 40px)' }}>{CONTACT.location}</h2>
              <p>Working with founders and teams in India, the US, the UK and Europe.</p>
              <div className="socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-row">
          <span>Uttam Bhartiya · Full-stack web developer and software engineer</span>
          <span>© {new Date().getFullYear()} · <Link href="/products-pricing">Products &amp; Pricing</Link></span>
        </div>
      </footer>
    </>
  );
}
