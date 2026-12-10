import { publication, education, community } from "../data";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">About me</p>
          <h2>Beyond <span className="accent">the code</span></h2>
          <p>Research, education and community work.</p>
        </div>
        <div className="grid about">
          <article className="card full reveal">
            <h3>
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
                  <path d="M8 8h7M8 12h7" />
                </svg>
              </span>
              Publication &amp; Conference
            </h3>
            <div className="item">
              <b>{publication.title}</b>
              <p>{publication.venue}</p>
              <p style={{ marginTop: 8 }}>{publication.summary}</p>
            </div>
          </article>

          <article className="card reveal">
            <h3>
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11.5V16c0 1.2 2.7 3 6 3s6-1.8 6-3v-4.5" />
                </svg>
              </span>
              Education
            </h3>
            <div className="item">
              <b>{education.degree}</b>
              <p>{education.school}</p>
              <span className="date">{education.dates}</span>
            </div>
          </article>

          <article className="card reveal">
            <h3>
              <span className="ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              Community
            </h3>
            <div className="item">
              <b>{community.org}</b>
              <p>{community.summary}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
