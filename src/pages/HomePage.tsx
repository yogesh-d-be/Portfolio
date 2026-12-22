import Footer from '../components/layout/Footer';
import Navbar from '../components/layout/Navbar';
import AboutSection from '../sections/AboutSection';
import ContactSection from '../sections/ContactSection';
import EngineeringApproachSection from '../sections/EngineeringApproachSection';
import ExperienceSection from '../sections/ExperienceSection';
import HeroSection from '../sections/HeroSection';
import ProjectsSection from '../sections/ProjectsSection';
import ResumeSection from '../sections/ResumeSection';
import SkillsSection from '../sections/SkillsSection';
import '../styles/home.css';

function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <div className="profile-overview site-container">
          <AboutSection />
          <ExperienceSection />
        </div>
        <SkillsSection />
        <ProjectsSection />
        <EngineeringApproachSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
