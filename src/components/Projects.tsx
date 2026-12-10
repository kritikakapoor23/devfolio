import { projects } from "../data";
import Bullets from "./Bullets";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Projects</p>
          <h2>Things I've <span className="accent">built</span></h2>
          <p>Side projects where I go deep on the engineering: retrieval quality, agent reliability, auth and cost.</p>
        </div>
        <div className="grid">
          {projects.map((project) => (
            <article className="card project reveal" key={project.name}>
              <div className="p-meta">
                <span className="status">{project.status}</span>
                <span>{project.dates}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="sub">{project.tagline}</p>
              <Bullets items={project.bullets} />
              <div className="tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
              {project.repoUrl && (
                <a className="gh" href={project.repoUrl}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                  </svg>
                  View on GitHub <span className="arr">↗</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
