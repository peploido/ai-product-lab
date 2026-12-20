const projects = [
  {
    number: "01",
    name: "Learn with Crosswords",
    type: "AI-powered learning experience",
    status: "LIVE EXPERIMENT",
    description: "A topic becomes a playable learning experience. Generate an interactive crossword in English or Polish, solve it with keyboard or mouse, ask for hints, then go deeper with an AI tutor that adds context to individual clues.",
    ai: "Gemini generates crossword content through structured JSON output. The experience combines generated learning material with a playable grid and contextual AI tutoring.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Gemini API", "Structured JSON"],
    live: "https://learn-with-crosswords.vercel.app/",
    repo: "https://github.com/peploido/learn-with-crosswords",
    visual: "crossword"
  },
  {
    number: "02",
    name: "Career Buddy",
    type: "Personalised interview coach",
    status: "LIVE EXPERIMENT",
    description: "A personality-driven AI coach that helps candidates prepare for real interviews. It uses a CV and job description as context, adapts to the interview stage, runs mock interviews and gives practical feedback — with a voice interface for a more human coaching experience.",
    ai: "Gemini powers contextual coaching and mock interviews. ElevenLabs turns coach responses into natural speech. CV and job-description parsing provide tailored context while keeping the API keys server-side.",
    stack: ["Next.js 15", "React", "TypeScript", "Gemini API", "ElevenLabs", "PDF / DOCX parsing"],
    live: "https://career-buddy-beta.vercel.app/",
    repo: "https://github.com/peploido/career-buddy",
    visual: "buddy"
  },
  {
    number: "03",
    name: "Travel Essentials",
    type: "Travel intelligence dashboard",
    status: "LIVE EXPERIMENT",
    description: "One search — “Where are you going?” — opens a practical travel dashboard for Polish travellers. It brings together the details that are usually scattered across multiple tabs: entry documents, health guidance, safety context, currency, weather, plugs and local essentials.",
    ai: "Gemini or OpenAI generates structured destination intelligence, budget estimates and preparation checklists. Live API data is separated from AI-generated or demo information, with fallbacks when a provider is unavailable.",
    stack: ["Next.js 15", "React 19", "TypeScript", "Gemini / OpenAI", "Open-Meteo", "NBP", "REST Countries"],
    live: "https://travel-essentials-theta.vercel.app/",
    repo: "https://github.com/peploido/travel-essentials",
    visual: "travel"
  },
  {
    number: "04",
    name: "Genius Loci",
    type: "Place, memory & atmosphere",
    status: "ARTISTIC EXPERIMENT",
    description: "An experiment in capturing the vibe of a place rather than simply describing it. It combines street-level photography, ambient soundscapes and a conversational AI local resident to create a more sensory, personal way to explore a location.",
    ai: "A Gemini-powered local resident acts as a conversational guide, giving the place a voice. Mapillary supplies street-level imagery; YouTube soundscapes add an ambient audio layer.",
    stack: ["Gemini 3.5 Flash Lite", "Mapillary API", "YouTube soundscapes", "API integrations"],
    repo: "https://github.com/peploido/genius-loci",
    visual: "genius"
  }
];

const Arrow = () => <span aria-hidden="true" className="arrow">↗</span>;

export default function Home() {
  return (
    <main>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="Kasia Szenajch home"><span className="brand-mark">K.</span><span>KASIA SZENAJCH</span></a>
        <div className="nav-links">
          <a href="#work">Selected work</a>
          <a href="#approach">Approach</a>
          <a className="nav-cta" href="https://www.linkedin.com/in/szenajch/" target="_blank" rel="noreferrer">Let’s connect <Arrow /></a>
        </div>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-kicker"><span className="pulse" /> INDEPENDENT AI PRODUCT LAB <span className="kicker-line" /> 2026</div>
        <h1>From product<br />thinking to <em>working</em><br />AI experiences<span className="period">.</span></h1>
        <div className="hero-bottom">
          <p className="hero-intro">I’m Kasia — a Senior Product Manager exploring what happens when product strategy meets hands-on AI building. I turn ideas into useful, testable products: fast.</p>
          <div className="hero-meta">
            <div className="meta-label">FOCUS AREAS</div>
            <div>AI-native product development</div>
            <div>Rapid prototyping & validation</div>
            <div>Shipped digital experiences</div>
          </div>
        </div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="down">↓</span><span className="index-rule" /></div>
      </section>

      <section className="manifesto">
        <div className="shell manifesto-inner">
          <span className="section-index">01 / THE LAB</span>
          <p>Not a collection of concepts.<br /><span>A collection of things that work.</span></p>
          <div className="manifesto-aside">A hands-on space to explore AI as a product capability — from the first user problem to an experience you can actually try.</div>
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-heading">
          <div><span className="section-index">02 / SELECTED EXPERIMENTS</span><h2>Built to be<br /><em>experienced.</em></h2></div>
          <p>Four explorations. Different problems, interfaces and AI patterns — united by a bias towards making ideas tangible.</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project project-${project.visual}`} key={project.number}>
              <div className="project-topline"><span>{project.number} — {project.type}</span><span className="status"><i />{project.status}</span></div>
              <div className="project-main">
                <div className="project-copy">
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="detail-block"><span className="detail-label">AI / PRODUCT DESIGN</span><p>{project.ai}</p></div>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    {project.live && <a className="button button-primary" href={project.live} target="_blank" rel="noreferrer">Explore live <Arrow /></a>}
                    <a className="button button-secondary" href={project.repo} target="_blank" rel="noreferrer">View source <Arrow /></a>
                  </div>
                </div>
                <div className={`project-art art-${project.visual}`} aria-label={`${project.name} abstract project artwork`}>
                  {project.visual === "crossword" && <div className="crossword-board">{["A I · ·","· R · ·","G E M","· · · I"].map((row, i) => <div className="cross-row" key={i}>{row.split(" ").join("").split("").map((c,j) => <span className={(i+j)%3===0 ? "filled" : ""} key={j}>{c === "·" ? "" : c}</span>)}</div>)}<b className="art-note">LEARN / PLAY / REPEAT</b></div>}
                  {project.visual === "buddy" && <div className="buddy-card"><div className="buddy-eyes">●　●</div><div className="buddy-smile">⌣</div><span className="buddy-label">YOUR INTERVIEW<br />WINGPERSON</span><div className="chat-pill">You’ve got this. ✳</div></div>}
                  {project.visual === "travel" && <div className="travel-stack"><div className="travel-sun" /><div className="travel-card"><span>YOUR NEXT STOP</span><strong>Somewhere<br />wonderful.</strong><div className="travel-stats"><i>☼ 22°</i><i>↗ EUR</i><i>⌁ 10 DAYS</i></div></div><div className="travel-orbit" /></div>}
                  {project.visual === "genius" && <div className="genius-scene"><div className="genius-sun" /><div className="building b1" /><div className="building b2" /><div className="building b3" /><div className="sound-wave">〰 〰 〰</div><div className="genius-caption">A PLACE HAS A VOICE.</div></div>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="shell approach-grid">
          <div><span className="section-index">03 / HOW I BUILD</span><h2>Product mindset.<br /><em>Builder energy.</em></h2></div>
          <div className="approach-content">
            <p className="approach-lead">I’m interested in the space between “AI could do this” and “someone can use this”.</p>
            <div className="principles">
              <div><span>01</span><section><h4>Start with the problem</h4><p>Find the user need, define the value and make the smallest useful version.</p></section></div>
              <div><span>02</span><section><h4>Prototype to learn</h4><p>Use AI-assisted development to move from hypothesis to a working interaction quickly.</p></section></div>
              <div><span>03</span><section><h4>Design for reality</h4><p>Think about data quality, fallbacks, latency, trust, UX and what happens when the model gets it wrong.</p></section></div>
              <div><span>04</span><section><h4>Ship, observe, iterate</h4><p>Put experiments in people’s hands, learn from the experience and improve the product.</p></section></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about shell">
        <span className="section-index">04 / ABOUT</span>
        <div className="about-content">
          <h2>Product manager<br />by craft. <em>Builder by curiosity.</em></h2>
          <p>I’m a Senior Product Manager at Housecall Pro, working on B2B SaaS products for service businesses. This lab is where I take that product mindset into my own AI experiments — getting hands-on with emerging tools, testing interaction patterns and shipping small products end to end.</p>
          <div className="about-links">
            <a href="https://www.linkedin.com/in/szenajch/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            <a href="https://github.com/peploido" target="_blank" rel="noreferrer">GitHub <Arrow /></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-inner">
          <div><span className="footer-kicker">HAVE A PRODUCT CHALLENGE?</span><h2>Let’s make<br /><em>something useful.</em></h2></div>
          <a className="footer-contact" href="https://www.linkedin.com/in/szenajch/" target="_blank" rel="noreferrer">Get in touch <Arrow /></a>
          <div className="footer-bottom"><span>© 2026 KASIA SZENAJCH</span><span>AI PRODUCT LAB · RAPID PROTOTYPING & SHIPPED EXPERIMENTS</span><a href="#top">BACK TO TOP ↑</a></div>
        </div>
      </footer>
    </main>
  );
}
