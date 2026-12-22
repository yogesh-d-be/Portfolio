import {
  CheckCheck,
  Database,
  FileCheck2,
  Layers3,
  LockKeyhole,
  Settings2,
} from 'lucide-react';
import { engineeringPrinciples } from '../data/projects';
import SectionHeading from '../components/ui/SectionHeading';

const principleIcons = [
  FileCheck2,
  Database,
  LockKeyhole,
  CheckCheck,
  Layers3,
  Settings2,
] as const;

function EngineeringApproachSection() {
  return (
    <section className="page-section approach-section" id="approach" aria-labelledby="approach-title">
      <div className="site-container">
        <SectionHeading
          eyebrow="ENGINEERING APPROACH"
          title="Engineering Approach"
          description="I try to keep APIs clear, data changes predictable, and code easy to maintain."
          id="approach-title"
        />

        <div className="approach-grid">
          {engineeringPrinciples.map((principle, index) => {
            const Icon = principleIcons[index] ?? Layers3;

            return (
              <article className="approach-card" key={principle.title}>
                <span className="approach-card__number">{String(index + 1).padStart(2, '0')}</span>
                <Icon className="approach-card__icon" aria-hidden="true" size={20} />
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EngineeringApproachSection;
