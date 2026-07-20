function Skills({ skillList }) {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading">
        <p className="eyebrow">Skills</p>
        <h2>Technologies I work with</h2>
        <p>My learning journey spans AI, software engineering, and modern web development.</p>
      </div>
      <div className="skill-groups">
        {skillList.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.items.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
