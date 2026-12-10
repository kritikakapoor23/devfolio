import { experience } from "../data";
import Bullets from "./Bullets";

export default function ExperienceSection() {
  return (
    <section className="alt" id="experience">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Experience</p>
          <h2>My <span className="accent">work experience</span></h2>
          <p>Shipping AI agents at Swastya.ai and building a full product frontend at SRDT.</p>
        </div>
        <div className="timeline">
          {experience.map((job) => (
            <article className="card t-item reveal" key={job.company}>
              <div className="t-top">
                <h3>{job.role} <small>· {job.type}</small></h3>
                <span className="date">{job.dates}</span>
              </div>
              <p className="org">{job.company} · {job.location}</p>
              <Bullets items={job.bullets} />
              <div className="tags">
                {job.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
