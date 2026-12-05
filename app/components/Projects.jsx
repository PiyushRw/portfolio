import { projects } from '../data/portfolio';

export default function Projects() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="work-index-title">
      <nav className="work-index" aria-labelledby="work-index-title">
        <div className="index-heading">
          <h2 id="work-index-title">Work index</h2>
          <p className="eyebrow">01 / Selected work</p>
        </div>
        <ol className="index-list" role="list">
          {projects.map((project, index) => (
            <li key={project.id}>
              <a href={`#${project.id}`}>
                <span className="entry-number" aria-hidden="true">0{index + 1}</span>
                <span className="entry-title">{project.title}</span>
                <span className="entry-topic">{project.subtitle}</span>
                <span className="entry-arrow" aria-hidden="true">↘</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="case-notes">
        {projects.map((project, index) => (
          <article className="case-note" id={project.id} tabIndex={-1} aria-labelledby={`${project.id}-title`} key={project.id}>
            <header className="note-heading">
              <p className="eyebrow">Field note / 0{index + 1}</p>
              <h2 id={`${project.id}-title`}>{project.title}</h2>
              <p className="eyebrow muted">{project.period}</p>
            </header>
            <div className="note-body">
              <p className="note-question">{project.question}</p>
              <ol className="workflow" aria-label="Workflow" role="list">
                {project.workflow.map((step, stepIndex) => (
                  <li key={step}><span aria-hidden="true">0{stepIndex + 1}</span>{step}</li>
                ))}
              </ol>
              <dl className="note-details">
                <div><dt>Approach</dt><dd>{project.approach}</dd></div>
                <div><dt>Engineering choice</dt><dd>{project.decision}</dd></div>
              </dl>
              <p className="eyebrow muted stack">{project.tags}</p>
              <div className="inline-links">
                <a href={project.repo} aria-label={`View on GitHub: ${project.title}`}>View on GitHub <span aria-hidden="true">↗</span></a>
                <a href={`${project.repo}${project.evidence}`}>{project.evidenceLabel} <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
