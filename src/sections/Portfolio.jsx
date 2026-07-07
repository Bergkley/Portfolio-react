import { useMemo, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { getProjects, projectFilterOrder } from '../data/portfolioData';

const initialProjectCount = 6;

export function Portfolio({ copy, sectionRef }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleCount, setVisibleCount] = useState(initialProjectCount);
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = useMemo(() => getProjects(copy), [copy]);
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') {
      return projects;
    }

    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);
  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remainingCount = filteredProjects.length - visibleProjects.length;

  return (
    <section className="portfolio section-pad" id="portfolio" aria-labelledby="portfolio-title" ref={sectionRef}>
      <SectionHeading eyebrow={copy.portfolio.eyebrow} title={copy.portfolio.title} id="portfolio-title" variant="split">
        <p>{copy.portfolio.description}</p>
      </SectionHeading>

      <Reveal className="filter-bar" role="group" aria-label={copy.aria.filterProjects}>
        {projectFilterOrder.map((filter) => (
          <button
            className={`filter-btn portfolio-filter-btn${activeFilter === filter ? ' active' : ''}`}
            type="button"
            data-filter={filter}
            aria-pressed={activeFilter === filter}
            key={filter}
            onClick={() => {
              setActiveFilter(filter);
              setVisibleCount(initialProjectCount);
            }}
          >
            {copy.portfolio.filters[filter]}
          </button>
        ))}
      </Reveal>

      <div className="project-grid" id="projectGrid" aria-live="polite">
        {visibleProjects.map((project) => (
          <ProjectCard
            labels={{ ...copy.portfolio, projectTech: copy.aria.projectTech }}
            key={project.id}
            project={project}
            onDetailsClick={setSelectedProject}
          />
        ))}
      </div>

      {remainingCount > 0 && (
        <button
          className="button button--secondary show-more-btn"
          id="showMoreButton"
          type="button"
          onClick={() => setVisibleCount((current) => current + initialProjectCount)}
        >
          {copy.portfolio.showMore(remainingCount)}
        </button>
      )}

      {selectedProject && (
        <ProjectModal copy={copy} project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
