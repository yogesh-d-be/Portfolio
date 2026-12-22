import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, TerminalSquare, X } from 'lucide-react';

const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
] as const;

function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navigationItems
      .map(({ href }) => document.querySelector<HTMLElement>(href))
      .filter((section): section is HTMLElement => section !== null);

    if (!('IntersectionObserver' in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          )[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    if (menuOpen) menuToggleRef.current?.focus();
    setMenuOpen(false);
  }

  return (
    <>
      <Link className="skip-link" to="#main-content">
        Skip to main content
      </Link>
      <header className="site-header" onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          event.preventDefault();
          closeMenu();
        }
      }}>
        <div className="site-container site-header__inner">
          <Link className="site-brand" to="#top" onClick={closeMenu}>
            <TerminalSquare aria-hidden="true" size={18} strokeWidth={2.4} />
            <span>yogesh.dev</span>
          </Link>

          <button
            className="mobile-menu-toggle"
            ref={menuToggleRef}
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Primary navigation"
          >
            {navigationItems.map(({ label, href }) => {
              const sectionId = href.slice(1);
              const isActive = activeSection === sectionId;

              return (
                <Link
                  className={`primary-navigation__link${isActive ? ' is-active' : ''}`}
                  to={href}
                  aria-current={isActive ? 'location' : undefined}
                  key={href}
                  onClick={closeMenu}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <Link className="button button--nav" to="/recruiter-view" onClick={closeMenu}>
            <span>60s Recruiter View</span>
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </header>
    </>
  );
}

export default Navbar;
