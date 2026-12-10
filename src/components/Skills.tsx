import { skillGroups } from "../data";

export default function Skills() {
  return (
    <section className="alt" id="skills">
      <div className="wrap">
        <div className="head reveal">
          <p className="eyebrow">Skills</p>
          <h2>My <span className="accent">toolbox</span></h2>
          <p>The languages, frameworks and platforms I reach for most.</p>
        </div>
        <div className="grid skills">
          {skillGroups.map((group) => (
            <div className="card reveal" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tags">
                {group.skills.map((skill) => (
                  <span className="tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
