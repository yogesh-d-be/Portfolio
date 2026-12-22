import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CirclePlay,
  Code2,
  Database,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  ServerCog,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredProjects } from '../../data/projects';
import type {
  ContactSlide,
  IntroductionSlide,
  ProjectSlide,
  RecruiterPresentationSlide,
  ToolkitSlide,
} from '../../data/recruiterPresentation';
import { profile, whatsappContactUrl } from '../../data/profile';

interface PresentationSlideProps {
  slide: RecruiterPresentationSlide;
  onReplay: () => void;
}

function FlowTrack({
  label,
  steps,
  variant = 'primary',
}: {
  label: string;
  steps: readonly string[];
  variant?: 'primary' | 'secondary';
}) {
  return (
    <div className={`presentation-flow presentation-flow--${variant}`}>
      <p className="presentation-flow__label">{label}</p>
      <ol className="presentation-flow__steps">
        {steps.map((step, index) => (
          <li key={step}>
            <span className="presentation-flow__step-number">{String(index + 1).padStart(2, '0')}</span>
            <span className="presentation-flow__step-name">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function IntroductionSlide({ slide }: { slide: IntroductionSlide }) {
  return (
    <section className="presentation-slide presentation-slide--intro" aria-labelledby="presentation-slide-title">
      <div className="presentation-slide__copy">
        <p className="presentation-slide__eyebrow">{slide.eyebrow}</p>
        <h1 className="presentation-slide__headline" id="presentation-slide-title">
          {slide.headline}
        </h1>
        <div className="presentation-intro-identity">
          <p className="presentation-intro-identity__name">{slide.name}</p>
          <p className="presentation-intro-identity__role">
            {slide.role} <span aria-hidden="true">·</span> {slide.experience}
          </p>
        </div>
        <ul className="presentation-tech-list" aria-label="Core technologies">
          {slide.toolkit.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>

      <div className="presentation-intro-art" aria-hidden="true">
        <div className="presentation-intro-art__orbit presentation-intro-art__orbit--outer" />
        <div className="presentation-intro-art__orbit presentation-intro-art__orbit--inner" />
        <div className="presentation-intro-art__center"><Code2 size={30} /></div>
        <span className="presentation-intro-art__node presentation-intro-art__node--api">API</span>
        <span className="presentation-intro-art__node presentation-intro-art__node--logic">LOGIC</span>
        <span className="presentation-intro-art__node presentation-intro-art__node--data">DATA</span>
        <span className="presentation-intro-art__caption">BUILD · VALIDATE · DELIVER</span>
      </div>
    </section>
  );
}

function ToolkitSlide({ slide }: { slide: ToolkitSlide }) {
  return (
    <section className="presentation-slide presentation-slide--toolkit" aria-labelledby="presentation-slide-title">
      <div className="presentation-slide__copy">
        <p className="presentation-slide__eyebrow">{slide.eyebrow}</p>
        <h1 className="presentation-slide__headline" id="presentation-slide-title">
          {slide.headline}
        </h1>
        <p className="presentation-slide__subline">A practical Node.js backend toolkit across APIs and data stores.</p>
        <div className="presentation-toolkit__core">
          <ServerCog aria-hidden="true" size={20} />
          <span>Backend systems</span>
          <span className="presentation-toolkit__core-divider" aria-hidden="true" />
          <Database aria-hidden="true" size={20} />
          <span>Application data</span>
        </div>
      </div>

      <div className="presentation-toolkit__visual" aria-label="Technology stack and request workflow">
        <div className="presentation-toolkit__orbit" aria-hidden="true" />
        <div className="presentation-toolkit__technologies" aria-label="Technologies">
          {slide.technologies.map((technology, index) => (
            <span className={`presentation-tech-chip presentation-tech-chip--${index + 1}`} key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <FlowTrack label="Request path" steps={slide.workflow} />
      </div>
    </section>
  );
}

function ProjectSlideView({ slide }: { slide: ProjectSlide }) {
  const project = featuredProjects.find(({ id }) => id === slide.projectId);

  if (!project) return null;

  const slideTechnologies = project.presentationTechnologies ?? project.technologies;

  return (
    <section
      className={`presentation-slide presentation-slide--project presentation-slide--${project.id}`}
      aria-labelledby="presentation-slide-title"
    >
      <div className="presentation-project__intro">
        <p className="presentation-slide__eyebrow">{slide.eyebrow}</p>
        <h1 className="presentation-slide__headline" id="presentation-slide-title">
          {slide.headline}
        </h1>
        <p className="presentation-project__context">{slide.context}</p>
        <div className="presentation-project__contribution">
          <span>{project.roleLabel ? 'ROLE' : 'MY CONTRIBUTION'}</span>
          <strong>{project.roleLabel ?? project.individualContributions[0]}</strong>
        </div>
      </div>

      <div className="presentation-project__visual">
        <div className="presentation-project__flows">
          <FlowTrack
            label={slide.projectId === 'healboxx' ? 'Appointment lifecycle' : 'Project workflow'}
            steps={slide.workflow}
          />
          {slide.secondaryWorkflow ? (
            <FlowTrack
              label={slide.secondaryWorkflow.label}
              steps={slide.secondaryWorkflow.steps}
              variant="secondary"
            />
          ) : null}
        </div>

        <div className="presentation-project__meta">
          <div className="presentation-project__technology" aria-label={`${project.title} technologies`}>
            {slideTechnologies.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          {slide.note ? <p className="presentation-project__note">{slide.note}</p> : null}
          {project.ownershipNote ? (
            <p className="presentation-project__note presentation-project__note--ownership">
              {project.ownershipNote}
            </p>
          ) : null}
          {slide.engineeringNote ? (
            <p className="presentation-project__engineering-note">
              <Check aria-hidden="true" size={15} /> {slide.engineeringNote}
            </p>
          ) : null}
          <Link className="presentation-project__link" to={project.caseStudyPath}>
            Open {project.title} case study <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactSlide({ slide, onReplay }: { slide: ContactSlide; onReplay: () => void }) {
  return (
    <section className="presentation-slide presentation-slide--contact" aria-labelledby="presentation-slide-title">
      <div className="presentation-contact__intro">
        <p className="presentation-slide__eyebrow">{slide.eyebrow}</p>
        <h1 className="presentation-slide__headline" id="presentation-slide-title">
          {slide.headline}
        </h1>
        <p className="presentation-contact__message">{slide.message}</p>
        <p className="presentation-contact__location"><MapPin aria-hidden="true" size={16} /> {profile.location}</p>
      </div>

      <div className="presentation-contact__panel">
        <a
          className="presentation-contact__primary presentation-contact__whatsapp"
          href={whatsappContactUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle aria-hidden="true" size={18} />
          <span><small>WHATSAPP</small>Contact me on WhatsApp</span>
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        <a className="presentation-contact__email" href={`mailto:${profile.email}`}>
          <Mail aria-hidden="true" size={18} />
          <span className="presentation-contact__email-copy">
            <small>EMAIL</small>
            <span className="presentation-contact__email-address">{profile.email}</span>
          </span>
          <ArrowUpRight aria-hidden="true" size={17} />
        </a>
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
          <Github aria-hidden="true" size={17} /><span>GitHub</span><ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
          <Linkedin aria-hidden="true" size={17} /><span>LinkedIn</span><ArrowUpRight aria-hidden="true" size={15} />
        </a>
        <div className="presentation-contact__actions">
          <Link className="button button--primary" to="/">
            Explore Full Portfolio <ArrowDownRight aria-hidden="true" size={16} />
          </Link>
          <button className="button button--secondary" type="button" onClick={onReplay}>
            <CirclePlay aria-hidden="true" size={16} /> Replay Overview
          </button>
        </div>
      </div>
    </section>
  );
}

function PresentationSlide({ slide, onReplay }: PresentationSlideProps) {
  switch (slide.type) {
    case 'introduction':
      return <IntroductionSlide slide={slide} />;
    case 'toolkit':
      return <ToolkitSlide slide={slide} />;
    case 'project':
      return <ProjectSlideView slide={slide} />;
    case 'contact':
      return <ContactSlide slide={slide} onReplay={onReplay} />;
  }
}

export default PresentationSlide;
