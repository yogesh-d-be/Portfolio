import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../data/projects';
import SectionHeading from '../components/ui/SectionHeading';
import TechBadge from '../components/ui/TechBadge';

function ProjectsSection() {
  return (
    <section className="page-section projects-section" id="projects" aria-labelledby="projects-title">
      <div className="site-container">
        <div className="projects-section__heading-row">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Featured Projects"
            description="A few systems I worked on, with my backend contribution listed separately from the wider product."
            id="projects-title"
          />
          <span className="projects-section__count">03 selected projects</span>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
              <article className="project-card" key={project.id}>
                <div className="project-card__index">PROJECT {String(index + 1).padStart(2, '0')}</div>
                <div className="project-card__heading">
                  <h3>{project.title}</h3>
                  <p className="project-card__category">{project.category}</p>
                  {project.roleLabel ? (
                    <span className="project-card__role">{project.roleLabel}</span>
                  ) : null}
                  <div className="project-card__technologies">
                    {project.technologies.map((technology) => (
                      <TechBadge key={technology}>{technology}</TechBadge>
                    ))}
                  </div>
                </div>

                <p className="project-card__summary">{project.summary}</p>

                <ul className="project-scope" aria-label={`${project.title} documented scope areas`}>
                  {project.scopeHighlights.map((highlight) => (
                    <li className="project-scope__item" key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <div className="project-card__contribution">
                  <h4>My Contribution</h4>
                  <ul>
                    {project.individualContributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </div>

                {project.ownershipNote ? (
                  <p className="project-card__ownership-note">{project.ownershipNote}</p>
                ) : null}

                <footer className="project-card__footer">
                  <span>{project.title}</span>
                  <Link to={project.caseStudyPath} aria-label={`Open ${project.title} case study`}>
                    Case Study <ArrowRight aria-hidden="true" size={15} />
                  </Link>
                </footer>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;
