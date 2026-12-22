import { ArrowUpRight, FileText, Github, Mail } from 'lucide-react';
import { profile } from '../data/profile';

function ResumeSection() {
  const resumeRequestHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Request for resume',
  )}`;

  return (
    <section className="resource-section" id="resume" aria-label="GitHub and resume">
      <div className="site-container resource-grid">
        <article className="resource-card">
          <div className="resource-card__title">
            <Github aria-hidden="true" size={22} />
            <h2>GitHub &amp; Development</h2>
          </div>
          <p>Visit my GitHub profile and public repositories.</p>
          <footer className="resource-card__footer">
            <span>@yogesh-d-be</span>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              View Repositories <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </footer>
        </article>

        <article className="resource-card resource-card--resume">
          <div className="resource-card__title">
            <FileText aria-hidden="true" size={22} />
            <h2>Resume</h2>
          </div>
          <p>
            A resume PDF is not present in the project files, so there is no download link yet.
          </p>
          <footer className="resource-card__footer">
            <span>PDF asset unavailable</span>
            <a href={resumeRequestHref}>
              <Mail aria-hidden="true" size={15} />
              Request by email
            </a>
          </footer>
        </article>
      </div>
    </section>
  );
}

export default ResumeSection;
