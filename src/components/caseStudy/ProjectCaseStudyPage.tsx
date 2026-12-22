import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  TerminalSquare,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ProjectCaseStudyData } from '../../data/projectCaseStudies';
import { profile, whatsappContactUrl } from '../../data/profile';
import SectionHeading from '../ui/SectionHeading';
import TechBadge from '../ui/TechBadge';
import '../../styles/project-case-study.css';

interface ProjectCaseStudyPageProps {
  project: ProjectCaseStudyData;
}

function ProjectCaseStudyPage({ project }: ProjectCaseStudyPageProps) {
  useEffect(() => {
    const originalTitle = document.title;
    let descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const originalDescription = descriptionMeta?.content;

    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta');
      descriptionMeta.name = 'description';
      document.head.append(descriptionMeta);
    }

    document.title = project.pageTitle;
    descriptionMeta.content = project.metaDescription;

    return () => {
      document.title = originalTitle;
      if (originalDescription === undefined) {
        descriptionMeta?.remove();
      } else if (descriptionMeta) {
        descriptionMeta.content = originalDescription;
      }
    };
  }, [project.metaDescription, project.pageTitle]);

  return (
    <div className="project-case-study">
      <Link className="project-case-study__skip-link" to="#case-study-main">
        Skip to case study
      </Link>

      <header className="project-case-study__header">
        <div className="project-case-study__container project-case-study__header-inner">
          <Link className="project-case-study__brand" to="/" aria-label="yogesh.dev, back to portfolio">
            <TerminalSquare aria-hidden="true" size={18} strokeWidth={2.3} />
            <span>yogesh.dev</span>
          </Link>
          <nav className="project-case-study__header-nav" aria-label="Case study navigation">
            <Link to="/#projects">
              <ArrowLeft aria-hidden="true" size={15} /> All projects
            </Link>
            <Link to="/recruiter-view">Recruiter view</Link>
          </nav>
        </div>
      </header>

      <main className="project-case-study__main" id="case-study-main">
        <header className="project-case-study__hero">
          <div className="project-case-study__container project-case-study__hero-grid">
            <div className="project-case-study__hero-copy">
              <p className="project-case-study__eyebrow">BACKEND ENGINEERING CASE STUDY</p>
              <p className="project-case-study__category">{project.category}</p>
              <h1 id="case-study-title">{project.title}</h1>
              <p className="project-case-study__summary">{project.summary}</p>
              <p className="project-case-study__role">
                <span>ROLE</span>
                <strong>{project.role}</strong>
              </p>
              <ul className="project-case-study__stack" aria-label="Project stack and integrations">
                {project.technologies.map((technology, index) => (
                  <li key={technology}>
                    <TechBadge primary={index < 2}>{technology}</TechBadge>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="project-case-study__scope" aria-labelledby="case-study-scope-title">
              <p className="project-case-study__eyebrow">MY CONTRIBUTION</p>
              <h2 id="case-study-scope-title">Backend scope</h2>
              <p>{project.scopeSummary}</p>
            </aside>
          </div>
        </header>

        <section className="project-case-study__section" id="overview" aria-labelledby="overview-title">
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="PROJECT OVERVIEW"
              title="The problem and operating context"
              description="The product context and the areas I handled on the backend."
              id="overview-title"
            />
            <div className="project-case-study__overview-grid">
              <article className="project-case-study__card">
                <p className="project-case-study__card-label">BUSINESS PROBLEM</p>
                <h3>What the backend needs to support</h3>
                <p>{project.businessProblem}</p>
              </article>
              <article className="project-case-study__card project-case-study__card--accent">
                <p className="project-case-study__card-label">PROJECT CONTEXT</p>
                <h3>Users, data, and operational scope</h3>
                <p>{project.projectContext}</p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="project-case-study__section project-case-study__section--muted"
          id="architecture"
          aria-labelledby="architecture-title"
        >
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="SYSTEM VIEW"
              title="Backend modules at a glance"
              description="The main parts of the system and the services they use."
              id="architecture-title"
            />
            <figure className="project-case-study__architecture">
              <ol className="project-case-study__architecture-layers">
                {project.architectureLayers.map((layer, index) => (
                  <li className="project-case-study__architecture-layer" key={layer.title}>
                    <span className="project-case-study__step-number">{String(index + 1).padStart(2, '0')}</span>
                    <p className="project-case-study__card-label">{layer.label}</p>
                    <h3>{layer.title}</h3>
                    <ul>
                      {layer.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
              <figcaption>{project.architectureNote}</figcaption>
            </figure>
          </div>
        </section>

        <section className="project-case-study__section" id="backend-modules" aria-labelledby="modules-title">
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="BACKEND RESPONSIBILITIES"
              title="Modules I worked on"
              description="The backend work behind each part of the product."
              id="modules-title"
            />
            <div className="project-case-study__module-grid">
              {project.moduleGroups.map((group, index) => (
                <article className="project-case-study__module-card" key={group.title}>
                  <div className="project-case-study__module-topline">
                    <span className="project-case-study__step-number">{String(index + 1).padStart(2, '0')}</span>
                    <p className="project-case-study__card-label">MODULE GROUP</p>
                  </div>
                  <h3>{group.title}</h3>
                  <p className="project-case-study__module-description">{group.description}</p>
                  <ul>
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="project-case-study__section project-case-study__section--muted"
          id="workflows"
          aria-labelledby="workflows-title"
        >
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="BUSINESS WORKFLOWS"
              title="Key business workflows"
              description="A high-level view of the main workflows, with details included where confirmed."
              id="workflows-title"
            />
            <div className="project-case-study__workflow-grid">
              {project.workflows.map((workflow) => (
                <figure className="project-case-study__workflow-card" key={workflow.title}>
                  <figcaption>{workflow.title}</figcaption>
                  <ol className="project-case-study__flow-steps">
                    {workflow.steps.map((step, index) => (
                      <li key={`${workflow.title}-${step}`}>
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <strong>{step}</strong>
                      </li>
                    ))}
                  </ol>
                  {workflow.note ? <p className="project-case-study__workflow-note">{workflow.note}</p> : null}
                </figure>
              ))}
            </div>

            {project.loanExample ? (
              <figure className="project-case-study__loan-example" aria-labelledby="loan-example-title">
                <figcaption id="loan-example-title">
                  <span className="project-case-study__card-label">UPFRONT INTEREST AND FEE DEDUCTIONS</span>
                  <strong>Disbursed amount and repayment obligation stay distinct</strong>
                </figcaption>
                <div className="project-case-study__loan-amounts">
                  <div><span>Loan amount</span><strong>{project.loanExample.loanAmount}</strong></div>
                  <span className="project-case-study__loan-operator" aria-hidden="true">−</span>
                  <div><span>Interest deduction</span><strong>{project.loanExample.interestDeduction}</strong></div>
                  <span className="project-case-study__loan-operator" aria-hidden="true">−</span>
                  <div><span>Fee deduction</span><strong>{project.loanExample.feeDeduction}</strong></div>
                  <span className="project-case-study__loan-operator" aria-hidden="true">=</span>
                  <div className="project-case-study__loan-result">
                    <span>Amount disbursed</span><strong>{project.loanExample.amountDisbursed}</strong>
                  </div>
                </div>
                <p className="project-case-study__repayment-obligation">
                  <span>Repayment obligation</span>
                  <strong>{project.loanExample.repaymentObligation}</strong>
                </p>
              </figure>
            ) : null}
          </div>
        </section>

        <section
          className="project-case-study__section"
          id="engineering-decisions"
          aria-labelledby="engineering-title"
        >
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="ENGINEERING CHALLENGES AND DECISIONS"
              title="What needed careful handling"
              description="The parts that needed careful handling, along with details the project notes don’t specify."
              id="engineering-title"
            />
            <div className="project-case-study__challenge-grid">
              {project.engineeringChallenges.map((challenge, index) => (
                <article className="project-case-study__challenge-card" key={challenge.title}>
                  <p className="project-case-study__challenge-index">{String(index + 1).padStart(2, '0')}</p>
                  <h3>{challenge.title}</h3>
                  <p className="project-case-study__verified">{challenge.verified}</p>
                  <p>{challenge.implementation}</p>
                  {challenge.boundary ? (
                    <p className="project-case-study__boundary">{challenge.boundary}</p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="project-case-study__section project-case-study__section--compact project-case-study__section--muted"
          id="takeaways"
          aria-labelledby="takeaways-title"
        >
          <div className="project-case-study__container">
            <SectionHeading
              eyebrow="ENGINEERING TAKEAWAYS"
              title="What I learned from this work"
              id="takeaways-title"
            />
            <ol className="project-case-study__takeaways">
              {project.takeaways.map((takeaway, index) => (
                <li key={takeaway}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{takeaway}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="project-case-study__contact" id="case-study-contact" aria-labelledby="case-study-contact-title">
          <div className="project-case-study__container">
            <div className="project-case-study__contact-panel">
              <div>
                <p className="project-case-study__eyebrow">CONTACT</p>
                <h2 id="case-study-contact-title">Let’s discuss the backend work</h2>
                <p>I can talk through my responsibilities and the project scope.</p>
              </div>
              <nav className="project-case-study__contact-actions" aria-label="Contact Yogesh">
                <a className="project-case-study__whatsapp" href={whatsappContactUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" size={17} /> Contact me on WhatsApp <ArrowUpRight aria-hidden="true" size={15} />
                </a>
                <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" size={16} /> {profile.email}</a>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" size={16} /> GitHub</a>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" size={16} /> LinkedIn</a>
              </nav>
            </div>
          </div>
        </section>

        <nav className="project-case-study__project-navigation" aria-label="Project case studies">
          <div className="project-case-study__container project-case-study__project-navigation-inner">
            <Link to={project.previousProject.path}>
              <ArrowLeft aria-hidden="true" size={15} />
              <span><small>PREVIOUS CASE STUDY</small>{project.previousProject.title}</span>
            </Link>
            <Link className="project-case-study__all-projects" to="/#projects">
              Back to projects
            </Link>
            <Link className="project-case-study__next-project" to={project.nextProject.path}>
              <span><small>NEXT CASE STUDY</small>{project.nextProject.title}</span>
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
        </nav>
      </main>

      <footer className="project-case-study__footer">
        <div className="project-case-study__container project-case-study__footer-inner">
          <Link className="project-case-study__brand" to="/">
            <TerminalSquare aria-hidden="true" size={17} /> <span>yogesh.dev</span>
          </Link>
          <span>{project.title} · Backend engineering case study</span>
          <Link to="/recruiter-view">Recruiter view <ArrowRight aria-hidden="true" size={14} /></Link>
        </div>
      </footer>
    </div>
  );
}

export default ProjectCaseStudyPage;
