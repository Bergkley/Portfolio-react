export function ProjectCard({ labels, onDetailsClick, project }) {
  const primaryUrl = project.demo || project.source || '#portfolio';

  return (
    <article className="project-card reveal is-visible" data-category={project.category}>
      <a
        className="project-card__media"
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${labels.accessProject}: ${project.title}`}
      >
        <img src={project.image} alt={project.alt} width="640" height="420" loading="lazy" decoding="async" />
      </a>
      <div className="project-card__body">
        <span className="project-card__category">{project.categoryLabel}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="tag-list" aria-label={labels.projectTech}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <div className="project-card__actions">
          <button
            className="button button--ghost show-details-btn"
            type="button"
            onClick={() => onDetailsClick(project)}
          >
            {labels.details}
          </button>
          {project.demo ? (
            <a className="button button--secondary project-card__demo" href={project.demo} target="_blank" rel="noopener noreferrer">
              {labels.viewOnline}
            </a>
          ) : (
            project.source && (
              <a className="button button--secondary project-card__demo" href={project.source} target="_blank" rel="noopener noreferrer">
                {labels.code}
              </a>
            )
          )}
        </div>
      </div>
    </article>
  );
}
