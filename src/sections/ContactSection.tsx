import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { profile, whatsappContactUrl } from '../data/profile';

function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="site-container">
        <div className="contact-card">
          <div className="contact-card__copy">
            <p className="section-heading__eyebrow">CONTACT</p>
            <h2 id="contact-title">Let’s Connect</h2>
            <p>
              Open to Backend Developer opportunities in India or remote. WhatsApp is the quickest
              way to reach me; email and my professional profiles are here too.
            </p>
            <div className="contact-card__location">
              <MapPin aria-hidden="true" size={15} />
              {profile.location}
            </div>
          </div>

          <div className="contact-card__actions">
            <a
              className="button button--primary contact-card__whatsapp"
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" size={17} />
              Contact me on WhatsApp
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <a className="button button--secondary" href={`mailto:${profile.email}`}>
              <Mail aria-hidden="true" size={17} />
              Send Email
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
            <nav className="contact-card__links" aria-label="Contact details">
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" size={16} />
                {profile.email}
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" size={16} />
                github.com/yogesh-d-be
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <Linkedin aria-hidden="true" size={16} />
                linkedin.com/in/yogesh-d-mernstack
              </a>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
