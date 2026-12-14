import "./hero-original.css";

/**
 * Hero: the original hero section (first light hero, commit 2754c5d).
 * Markup and styles are kept as they were; styles are scoped under .hx-hero.
 */
export function Hero() {
  return (
    <section className="hx-hero" id="home" aria-label="Hero">
        <div className="hx-shell">
          <div className="hx-copy">
            <p className="hx-eyebrow"><span className="hx-dot" aria-hidden="true"></span>Websites · Apps · AI Agents</p>
            <h1 className="hx-title">Build something <span className="hx-accent">worth building.</span></h1>
            <p className="hx-lede">You bring the vision. We design the architecture, engineer the solution, and build high-performance web applications, Android systems, and AI automation.</p>
            <div className="hx-actions">
              <a className="hx-btn hx-btn-primary" href="#work">Explore my work <span aria-hidden="true">→</span></a>
              <a className="hx-btn hx-btn-ghost" href="#contact">Book consultation <span aria-hidden="true">→</span></a>
            </div>
            <ol className="hx-steps" aria-label="How we work">
              <li className="hx-step is-active"><span>01</span>Consult</li>
              <li className="hx-step"><span>02</span>Plan</li>
              <li className="hx-step"><span>03</span>Build</li>
              <li className="hx-step"><span>04</span>Deliver</li>
            </ol>
          </div>
          <figure className="hx-figure">
            <div className="hx-photo">
              <img src="/uttam-kumar-bhartiya.webp" width="703" height="945" fetchPriority="high"
                alt="Uttam Bhartiya, web developer and software engineer" />
            </div>
            <figcaption className="hx-chip">Chitrakoot, Uttar Pradesh · India</figcaption>
          </figure>
        </div>
        <div className="hx-ticker" aria-hidden="true">
          <div className="hx-ticker-track"><div className="hx-group"><span>NEXT.JS 14</span><i>✦</i><span>REACT NATIVE</span><i>✦</i><span>FULL-STACK ARCHITECTURE</span><i>✦</i><span>NODE.JS & TYPESCRIPT</span><i>✦</i><span>AI AGENTS & LLMS</span><i>✦</i><span>SYSTEM DESIGN</span><i>✦</i><span>POSTGRESQL & MONGODB</span><i>✦</i><span>FAST & SCALABLE BACKENDS</span><i>✦</i><span>ANDROID DEVELOPMENT</span><i>✦</i><span>REST APIS & GRAPHQL</span><i>✦</i><span>NEXT.JS 14</span><i>✦</i><span>REACT NATIVE</span><i>✦</i><span>FULL-STACK ARCHITECTURE</span><i>✦</i><span>NODE.JS & TYPESCRIPT</span><i>✦</i><span>AI AGENTS & LLMS</span><i>✦</i><span>SYSTEM DESIGN</span><i>✦</i><span>POSTGRESQL & MONGODB</span><i>✦</i><span>FAST & SCALABLE BACKENDS</span><i>✦</i><span>ANDROID DEVELOPMENT</span><i>✦</i><span>REST APIS & GRAPHQL</span><i>✦</i></div><div className="hx-group" aria-hidden="true"><span>NEXT.JS 14</span><i>✦</i><span>REACT NATIVE</span><i>✦</i><span>FULL-STACK ARCHITECTURE</span><i>✦</i><span>NODE.JS & TYPESCRIPT</span><i>✦</i><span>AI AGENTS & LLMS</span><i>✦</i><span>SYSTEM DESIGN</span><i>✦</i><span>POSTGRESQL & MONGODB</span><i>✦</i><span>FAST & SCALABLE BACKENDS</span><i>✦</i><span>ANDROID DEVELOPMENT</span><i>✦</i><span>REST APIS & GRAPHQL</span><i>✦</i><span>NEXT.JS 14</span><i>✦</i><span>REACT NATIVE</span><i>✦</i><span>FULL-STACK ARCHITECTURE</span><i>✦</i><span>NODE.JS & TYPESCRIPT</span><i>✦</i><span>AI AGENTS & LLMS</span><i>✦</i><span>SYSTEM DESIGN</span><i>✦</i><span>POSTGRESQL & MONGODB</span><i>✦</i><span>FAST & SCALABLE BACKENDS</span><i>✦</i><span>ANDROID DEVELOPMENT</span><i>✦</i><span>REST APIS & GRAPHQL</span><i>✦</i></div></div>
        </div>
      </section>
  );
}
