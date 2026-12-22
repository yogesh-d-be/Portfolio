import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react';
import { profile, professionalExperience } from '../data/profile';
import SectionHeading from '../components/ui/SectionHeading';
import TechBadge from '../components/ui/TechBadge';

function ExperienceSection() {
  return (
    <section className="experience-section" id="experience" aria-labelledby="experience-title">
      <SectionHeading
        eyebrow="PROFESSIONAL EXPERIENCE"
        title="Professional Experience"
        id="experience-title"
      />

      {professionalExperience.map((experience) => (
        <article className="experience-card" key={`${experience.organization}-${experience.role}`}>
          <header className="experience-card__header">
            <div className="experience-card__identity">
              <span className="experience-card__icon">
                <BriefcaseBusiness aria-hidden="true" size={18} />
              </span>
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.organization}</p>
              </div>
            </div>
            <div className="experience-card__meta">
              <span className="experience-card__period">{profile.experienceSummary}</span>
              <span className="experience-card__location">
                <MapPin aria-hidden="true" size={14} />
                {experience.location}
              </span>
            </div>
          </header>

          <ul className="experience-card__responsibilities">
            {experience.responsibilities.map((responsibility) => (
              <li key={responsibility}>
                <ArrowUpRight aria-hidden="true" size={15} />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>

          <ul className="experience-card__technologies" aria-label="Technologies used">
            {experience.technologies.map((technology) => (
              <li key={technology}><TechBadge>{technology}</TechBadge></li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

export default ExperienceSection;
