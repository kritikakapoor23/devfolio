export default function Hero() {
  return (
    <section className="hero" id="home" style={{ paddingTop: 90 }}>
      <div className="wrap hero-grid">
        <div className="reveal">
          <p className="eyebrow">AI / Full-Stack Engineer</p>
          <h1>Hi, I'm <strong>Kritika Kapoor</strong></h1>
          <p className="lead">
            I build agentic AI systems and full-stack apps with React and FastAPI. Final-year B.Tech (IT)
            student with internship experience in both, looking for a full-time AI engineering or full-stack role.
          </p>
          <div className="hero-cta">
            <a className="btn" href="mailto:kritikakapoor131@gmail.com">Hire me</a>
            <a className="btn btn-ghost" href="#projects">
              View projects
              <svg viewBox="0 0 28 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 6h25M21 1l5 5-5 5" />
              </svg>
            </a>
          </div>
        </div>

        <div className="visual reveal" aria-hidden="true">
          <div className="frame" />
          <span className="shape dots" />
          <svg className="shape spark" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0Z" />
          </svg>
          <div className="code-card">
            <div className="code-bar"><i /><i /><i /><span>kritika.ts</span></div>
            <div className="code-body">
              <span className="k">const</span> <span className="p">kritika</span> = {"{"}
              {"\n  "}<span className="p">role</span>:   <span className="s">"AI / Full-Stack Engineer"</span>,
              {"\n  "}<span className="p">building</span>: [<span className="s">"agents"</span>, <span className="s">"RAG"</span>, <span className="s">"web apps"</span>],
              {"\n  "}<span className="p">stack</span>:   [<span className="s">"Python"</span>, <span className="s">"LangGraph"</span>,
              {"\n            "}<span className="s">"FastAPI"</span>, <span className="s">"React"</span>],
              {"\n  "}<span className="p">published</span>: <span className="s">"IEEE · I2CACIS 2026"</span>,
              {"\n  "}<span className="p">openTo</span>:  <span className="s">"full-time roles"</span><span className="caret" />
              {"\n"}{"}"}
            </div>
          </div>
          <span className="shape stripe" />
          <div className="badge">
            <svg className="ring" viewBox="0 0 120 120">
              <defs>
                <path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
              </defs>
              <text><textPath href="#circ">IEEE Published • Co-Author •</textPath></text>
            </svg>
            <div className="mid">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c.8 6.2 5.8 11.2 12 12-6.2.8-11.2 5.8-12 12-.8-6.2-5.8-11.2-12-12C6.2 11.2 11.2 6.2 12 0Z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
