import {
  ArrowDown,
  ArrowRight,
  CircleCheck,
  CirclePlay,
  Code2,
  Database,
  FileText,
  Github,
  Linkedin,
  Layers3,
  MapPin,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import TechBadge from '../components/ui/TechBadge';

const heroTechnologies = [
  'Node.js',
  'Express.js',
  'TypeScript',
  'NestJS',
  'MongoDB',
] as const;

function BackendFlowPanel() {
  return (
    <aside className="backend-panel" aria-labelledby="backend-panel-title">
      <div className="backend-panel__topline">
        <div>
          <p className="backend-panel__eyebrow">
            ILLUSTRATIVE REQUEST LAYERS
          </p>
          <h2 id="backend-panel-title">Backend Request Layers</h2>
        </div>
        <span className="backend-panel__protocol">REST · JWT</span>
      </div>

      <ul className="backend-panel__layers" aria-label="Illustrative backend layers">
        <li className="backend-panel__layer">
          <ShieldCheck aria-hidden="true" />
          <strong>Authentication</strong>
          <span>JWT</span>
        </li>
        <li className="backend-panel__layer backend-panel__layer--accent">
          <Workflow aria-hidden="true" />
          <strong>Business logic</strong>
          <span>Application rules</span>
        </li>
        <li className="backend-panel__layer">
          <Database aria-hidden="true" />
          <strong>Data layer</strong>
          <span>MongoDB</span>
        </li>
      </ul>

      <div className="backend-panel__code-wrap">
        <p className="backend-panel__code-label">
          <Code2 aria-hidden="true" size={15} />
          Illustrative flow
        </p>
        <pre className="backend-panel__code" aria-label="Conceptual code example, not production code">
          <code>
            <span className="code-keyword">async function</span> handleRequest(request) {'{'}{ '\n' }
            {'  '}<span className="code-keyword">const</span> input = validateRequest(request);{ '\n' }
            {'  '}<span className="code-keyword">const</span> result = await service.execute(input);{ '\n' }
            {'  '}<span className="code-keyword">return</span> createResponse(result);{ '\n' }
            {'}'}
          </code>
        </pre>
      </div>

      <div className="backend-panel__footnote">
        <span>Validation at the boundary</span>
        <span>Conceptual example · not production code</span>
      </div>
    </aside>
  );
}

function HeroSection() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="site-container hero-section__grid">
        <div className="hero-section__copy">
          <div className="hero-section__badges">
            <span className="status-badge">
              <CircleCheck aria-hidden="true" size={15} />
              {profile.availability}
            </span>
            <span className="location-badge">
              <MapPin aria-hidden="true" size={15} />
              India <span aria-hidden="true">·</span> {profile.experienceSummary}
            </span>
          </div>

          <h1 className="hero-section__title" id="hero-title">
            Hello, I’m Yogesh.
            <span>Backend Developer</span>
          </h1>
          <p className="hero-section__summary">
            I build backend APIs and business workflows with Node.js, Express.js, TypeScript, and
            NestJS. My project work spans healthcare, finance, dairy operations, and service booking.
          </p>

          <ul className="hero-section__technologies" aria-label="Primary technologies">
            {heroTechnologies.map((technology) => (
              <li key={technology}>
                <TechBadge
                  primary={['Node.js', 'Express.js', 'NestJS'].includes(technology)}
                >
                  {technology}
                </TechBadge>
              </li>
            ))}
          </ul>

          <nav className="hero-section__socials" aria-label="Professional profiles">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" size={17} />
              <span>GitHub</span>
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Linkedin aria-hidden="true" size={17} />
              <span>LinkedIn</span>
            </a>
          </nav>

          <nav className="hero-experiences" aria-label="Portfolio options">
            <Link className="hero-experience hero-experience--watch" to="/recruiter-view">
              <div className="hero-experience__preview" aria-hidden="true">
                <span className="hero-experience__play"><CirclePlay size={22} /></span>
                <span className="hero-experience__segments">
                  {Array.from({ length: 6 }, (_, index) => (
                    <span key={index} className={index === 0 ? 'is-active' : undefined} />
                  ))}
                </span>
                <span className="hero-experience__duration">60 sec</span>
              </div>
              <span className="hero-experience__copy">
                <span className="hero-experience__eyebrow">WATCH THE OVERVIEW</span>
                <strong>Watch 60-Second Overview</strong>
                <span>A quick introduction to my background, technical focus, and selected projects.</span>
                <span className="hero-experience__action">Watch overview <ArrowRight aria-hidden="true" size={15} /></span>
              </span>
            </Link>

            <Link className="hero-experience hero-experience--explore" to="#about">
              <div className="hero-experience__preview hero-experience__preview--explore" aria-hidden="true">
                <Layers3 size={22} />
                <span>ABOUT · SKILLS · WORK · APPROACH</span>
                <ArrowDown size={16} />
              </div>
              <span className="hero-experience__copy">
                <span className="hero-experience__eyebrow">EXPLORE IN DETAIL</span>
                <strong>Explore Full Portfolio</strong>
                <span>Browse detailed experience, skills, projects, and case studies.</span>
                <span className="hero-experience__action">Explore my work <ArrowRight aria-hidden="true" size={15} /></span>
              </span>
            </Link>
          </nav>

          <div className="hero-section__resume-action">
            <Link className="button button--secondary" to="#resume">
              <FileText aria-hidden="true" size={17} />
              Resume Information
            </Link>
          </div>

        </div>

        <BackendFlowPanel />
      </div>
    </section>
  );
}

export default HeroSection;
