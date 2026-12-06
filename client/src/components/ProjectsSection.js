import SectionHeading from './SectionHeading';

function ProjectsSection({ projects, loading, onLaunch, onRepositoryClick }) {
  return (
    <section className="projects-section" id="portfolio">
      <div className="projects-inner">
        <SectionHeading>Portfolio</SectionHeading>
        <p className="section-subtitle">A selection of projects I’ve built and contributed to</p>
        {loading ? (
          <p className="project-state" role="status">Loading projects…</p>
        ) : projects.length === 0 ? (
          <p className="project-state">No active projects are available yet.</p>
        ) : (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onLaunch={onLaunch}
                onRepositoryClick={onRepositoryClick}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, onLaunch, onRepositoryClick }) {
  const description = project.description || 'Project description not provided yet.';
  const technologies = [
    ...(project.projectTechs || []).map((entry) => entry.technology?.name),
    ...(project.projectSkills || []).map((entry) => entry.skill?.name)
  ].filter(Boolean);
  const hasLiveDemo = /^https?:\/\//i.test(project.internalEndpoint || '') &&
    !/github\.com/i.test(project.internalEndpoint || '');
  const viewCount = project.viewCount ?? project.accessLogs?.length ?? 0;

  return (
    <article className="project-card">
      <div className="project-card-header">
        <p className="project-index">{String(project.id).padStart(2, '0')}</p>
        <span className="project-views" aria-label={`${viewCount} views`}>
          <span aria-hidden="true">◉</span> {viewCount} views
        </span>
      </div>
      <h3>{project.projectName}</h3>
      <p className="project-description">{description}</p>
      {technologies.length > 0 && (
        <ul className="project-technologies" aria-label="Technologies used">
          {technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
      )}
      <div className="project-actions">
        {hasLiveDemo ? (
          <button type="button" className="project-demo-link" onClick={() => onLaunch(project)}>
            Open demo <span aria-hidden="true">↗</span>
          </button>
        ) : (
          <span className="project-coming-soon">Live demo coming soon</span>
        )}
        {project.repositoryUrl && (
          <a
            href={project.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => onRepositoryClick(project.id)}
          >
            Repository <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectsSection;
