import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section className="section" id="projects" tabIndex={-1}>
      <div className="container">
        <div className="section-header reveal">
          <span className="section-number">03</span>
          <h2 className="section-title">Selected projects</h2>
          <div className="section-line" />
        </div>
        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <article className="project-card reveal" key={proj.id}>
              <div>
                <p className="project-index" aria-hidden="true">0{idx + 1}</p>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-subtitle">{proj.subtitle}</p>
                <p className="project-date">{proj.period}</p>
              </div>
              <div>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tags">
                  {proj.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <a href={proj.repo} className="project-source" aria-label={`View ${proj.title} on GitHub`}>
                  View on GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
