export default function Speciality() {
  return (
    <section id="speciality">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Speciality</p>
          <h2>My <span className="accent">specialities</span></h2>
          <p>Systems that reason, retrieve and act — and the interfaces and APIs that put them in front of real users.</p>
        </div>
        <div className="grid">
          <article className="card skill-card reveal">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="8" width="16" height="11" rx="3" />
                <path d="M12 8V4M9 13v1.5M15 13v1.5M2 13v3M22 13v3" />
                <circle cx="12" cy="3.5" r="1" />
              </svg>
            </div>
            <h3>Agentic AI</h3>
            <div className="bar" />
            <p>LangGraph and tool-calling agents with approval loops, retries, guardrails and tracing, built to fail safely in production.</p>
          </article>
          <article className="card skill-card reveal">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5.5" rx="8" ry="3" />
                <path d="M4 5.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6M4 11.5v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
              </svg>
            </div>
            <h3>RAG &amp; Retrieval</h3>
            <div className="bar" />
            <p>Hybrid dense + BM25 retrieval, reranking and cited answers across PDFs, images and audio, running locally with Ollama.</p>
          </article>
          <article className="card skill-card reveal">
            <div className="ico">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />
              </svg>
            </div>
            <h3>Full-Stack Development</h3>
            <div className="bar" />
            <p>React frontends with Tailwind, backed by FastAPI, with JWT auth and validated APIs.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
