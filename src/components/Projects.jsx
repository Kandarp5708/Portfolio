function Projects({ projects }) {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work</h2>
        <p>Here are some recent ideas and projects that reflect my interest in AI and product development.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">
              {project.tech.map((item) => (
                <span className="tech-badge" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <div className="project-actions">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={project.demo}>Live Demo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
