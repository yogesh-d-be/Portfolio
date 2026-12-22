import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Coins,
  Github,
  Layers3,
  Linkedin,
  Mail,
  TerminalSquare,
  Wallet,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';
import {
  healboxxCaseStudy,
  type HealBoxxResponsibilityIcon,
} from '../../data/healboxxCaseStudy';
import SectionHeading from '../ui/SectionHeading';
import TechBadge from '../ui/TechBadge';

const responsibilityIcons = {
  appointment: CalendarDays,
  wallet: Wallet,
  coins: Coins,
  workflow: Workflow,
} satisfies Record<HealBoxxResponsibilityIcon, typeof CalendarDays>;

interface CaseStudySectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function CaseStudyHeader() {
  return (
    <>
      <Link className="healboxx-skip-link" to="#healboxx-main">
        Skip to case study
      </Link>
      <header className="healboxx-header">
        <div className="healboxx-container healboxx-header__inner">
          <Link className="healboxx-brand" to="/" aria-label="yogesh.dev, back to portfolio">
            <TerminalSquare aria-hidden="true" size={18} strokeWidth={2.3} />
            <span>yogesh.dev</span>
          </Link>
          <nav className="healboxx-header__actions" aria-label="Case study navigation">
            <Link className="healboxx-nav-link" to="/">
              <ArrowLeft aria-hidden="true" size={15} /> Back to Portfolio
            </Link>
            <Link className="healboxx-nav-link" to="/recruiter-view">
              <ArrowLeft aria-hidden="true" size={15} /> Back to Recruiter View
            </Link>
            <Link className="healboxx-action healboxx-action--primary" to="#healboxx-contact">
              <Mail aria-hidden="true" size={15} /> Contact
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

export function CaseStudySection({
  id,
  eyebrow,
  title,
  description,
  children,
  className = '',
}: CaseStudySectionProps) {
  return (
    <section
      className={`healboxx-section${className ? ` ${className}` : ''}`}
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <div className="healboxx-container">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          id={`${id}-title`}
        />
        <div className="healboxx-section__content">{children}</div>
      </div>
    </section>
  );
}

export function CaseStudyHero() {
  return (
    <header className="healboxx-hero" aria-labelledby="healboxx-title">
      <div className="healboxx-container">
        <p className="healboxx-eyebrow">BACKEND ENGINEERING CASE STUDY</p>
        <div className="healboxx-hero__grid">
          <div className="healboxx-hero__copy">
            <p className="healboxx-hero__category">{healboxxCaseStudy.category}</p>
            <h1 id="healboxx-title">{healboxxCaseStudy.title}</h1>
            <p className="healboxx-hero__role">{healboxxCaseStudy.role}</p>
            <p className="healboxx-hero__summary">{healboxxCaseStudy.overview}</p>
            <ul className="healboxx-hero__stack" aria-label="Project technologies">
              {healboxxCaseStudy.technologies.map((technology, index) => (
                <li key={technology}>
                  <TechBadge primary={index === 0}>{technology}</TechBadge>
                </li>
              ))}
            </ul>
          </div>

          <aside className="healboxx-hero__scope" aria-label="Individual contribution summary">
            <p className="healboxx-eyebrow">MY INDIVIDUAL SCOPE</p>
            <h2>Appointment-related backend work</h2>
            <p>Booking, wallet transactions, coins, rewards, and related business logic.</p>
            <div className="healboxx-hero__ownership-note">
              <span className="healboxx-hero__ownership-icon">
                <Layers3 aria-hidden="true" size={16} />
              </span>
              <p>{healboxxCaseStudy.ownership.note}</p>
            </div>
          </aside>
        </div>
      </div>
    </header>
  );
}

export function ResponsibilityCards() {
  return (
    <div className="healboxx-responsibilities">
      {healboxxCaseStudy.responsibilities.map((responsibility, index) => {
        const Icon = responsibilityIcons[responsibility.icon];

        return (
          <article className="healboxx-responsibility-card" key={responsibility.id}>
            <div className="healboxx-responsibility-card__topline">
              <span className="healboxx-responsibility-card__icon">
                <Icon aria-hidden="true" size={19} />
              </span>
              <span className="healboxx-responsibility-card__index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3>{responsibility.title}</h3>
            <p>{responsibility.description}</p>
          </article>
        );
      })}
    </div>
  );
}

interface ConceptualAreasProps {
  title: string;
  description: string;
  items: readonly string[];
  note: string;
}

export function ConceptualAreas({ title, description, items, note }: ConceptualAreasProps) {
  return (
    <figure className="healboxx-workflow-card">
      <div className="healboxx-workflow-card__heading">
        <p className="healboxx-eyebrow">CONCEPTUAL AREAS</p>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <ul className="healboxx-concept-list" aria-label={`${title} responsibility areas`}>
        {items.map((item) => (
          <li className="healboxx-concept-list__item" key={item}>
            <span aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      <figcaption>{note}</figcaption>
    </figure>
  );
}

export function TechnologyStack() {
  return (
    <div className="healboxx-stack-panel">
      <ul className="healboxx-stack-list" aria-label="HealBoxx technologies">
        {healboxxCaseStudy.technologies.map((technology) => (
          <li key={technology}>
            <TechBadge primary>{technology}</TechBadge>
          </li>
        ))}
      </ul>
      <p>
        BullMQ handled delayed jobs in the appointment acceptance and timeout workflows.
      </p>
    </div>
  );
}

export function EngineeringEvidence() {
  return (
    <div className="healboxx-evidence-grid">
      <article className="healboxx-evidence-card healboxx-evidence-card--confirmed">
        <p className="healboxx-eyebrow">MY BACKEND WORK</p>
        <h3>What I worked on</h3>
        <ul>
          {healboxxCaseStudy.engineeringRecord.documented.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
      <article className="healboxx-evidence-card">
        <p className="healboxx-eyebrow">DETAILS NOT IN THE PROJECT NOTES</p>
        <h3>Some implementation details aren’t available</h3>
        <ul>
          {healboxxCaseStudy.engineeringRecord.notDocumented.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="healboxx-evidence-card__note">{healboxxCaseStudy.engineeringRecord.note}</p>
      </article>
    </div>
  );
}

export function ContributionBoundary() {
  return (
    <div className="healboxx-ownership-grid">
      <article className="healboxx-ownership-card healboxx-ownership-card--mine">
        <p className="healboxx-eyebrow">INDIVIDUAL CONTRIBUTION</p>
        <h3>My contribution</h3>
        <ul>
          {healboxxCaseStudy.ownership.individual.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>
      <article className="healboxx-ownership-card">
        <p className="healboxx-eyebrow">BROADER PLATFORM</p>
        <h3>Developed by another backend developer</h3>
        <ul>
          {healboxxCaseStudy.ownership.otherDeveloper.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="healboxx-ownership-card__note">
          These modules are part of the broader platform and are not presented as my individual
          contribution.
        </p>
      </article>
    </div>
  );
}

export function KeyTakeaways() {
  return (
    <ul className="healboxx-takeaways">
      {healboxxCaseStudy.takeaways.map((item, index) => (
        <li className="healboxx-takeaway" key={item}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <p>{item}</p>
        </li>
      ))}
    </ul>
  );
}

export function CaseStudyContact() {
  return (
    <section className="healboxx-contact" id="healboxx-contact" aria-labelledby="healboxx-contact-title">
      <div className="healboxx-container">
        <div className="healboxx-contact__panel">
          <div className="healboxx-contact__copy">
            <SectionHeading
              eyebrow="CONTACT"
              title="Let’s discuss the work"
              description="I’m available to talk through my backend contribution and the project scope."
              id="healboxx-contact-title"
            />
          </div>
          <nav className="healboxx-contact__links" aria-label="Contact details">
            <a href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={16} /> {profile.email}
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github aria-hidden="true" size={16} /> GitHub profile
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              <Linkedin aria-hidden="true" size={16} /> LinkedIn profile
            </a>
          </nav>
          <div className="healboxx-contact__navigation">
            <Link className="healboxx-action healboxx-action--secondary" to="/">
              <ArrowLeft aria-hidden="true" size={15} /> Back to Portfolio
            </Link>
            <Link className="healboxx-action healboxx-action--secondary" to="/recruiter-view">
              <ArrowLeft aria-hidden="true" size={15} /> Back to Recruiter View
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CaseStudyFooter() {
  return (
    <footer className="healboxx-footer">
      <div className="healboxx-container healboxx-footer__inner">
        <Link className="healboxx-brand" to="/">
          <TerminalSquare aria-hidden="true" size={17} />
          <span>yogesh.dev</span>
        </Link>
        <span>HealBoxx · Backend engineering case study</span>
        <Link className="healboxx-footer__top" to="/recruiter-view">
          Recruiter View <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
    </footer>
  );
}
