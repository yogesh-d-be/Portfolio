import { ArrowUp, Github, Linkedin, TerminalSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__inner">
        <Link className="site-brand site-footer__brand" to="#top">
          <TerminalSquare aria-hidden="true" size={17} />
          <span>yogesh.dev</span>
        </Link>
        <p className="site-footer__summary">
          Yogesh D. <span aria-hidden="true">·</span> Backend Developer <span aria-hidden="true">·</span> India
        </p>
        <div className="site-footer__links">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
            <Github aria-hidden="true" size={16} />
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
            <Linkedin aria-hidden="true" size={16} />
          </a>
          <Link to="#top" aria-label="Back to top">
            <ArrowUp aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
