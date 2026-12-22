import { Code2, Database, Server, Wrench } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import TechBadge from '../components/ui/TechBadge';
import { technicalSkills } from '../data/profile';

const categoryIcons = {
  Backend: Server,
  Languages: Code2,
  Databases: Database,
  'Tools & Web': Wrench,
};

function SkillsSection() {
  return (
    <section className="page-section skills-section" id="skills" aria-labelledby="skills-title">
      <div className="site-container">
        <SectionHeading
          eyebrow="TECHNICAL SKILLS"
          title="Technical Skills"
          description="Languages, databases, and tools I use across backend work."
          id="skills-title"
        />

        <div className="skills-grid">
          {technicalSkills.map((group) => {
            const Icon = categoryIcons[group.category as keyof typeof categoryIcons] ?? Wrench;
            const primarySkills = new Set(group.primarySkills ?? []);

            return (
              <article className="skill-card" key={group.category}>
                <h3 className="skill-card__title">
                  <Icon aria-hidden="true" size={19} />
                  {group.category}
                </h3>
                <div className="skill-card__tags">
                  {group.skills.map((skill) => (
                    <TechBadge key={skill} primary={primarySkills.has(skill)}>
                      {skill}
                    </TechBadge>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
