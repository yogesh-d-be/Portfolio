import SectionHeading from '../components/ui/SectionHeading';

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <SectionHeading eyebrow="ABOUT ME" title="About Me" id="about-title" />
      <div className="about-section__copy">
        <p>
          I’m a Backend Developer in Chennai. I build REST APIs, data models, and
          business logic with Node.js, Express.js, NestJS, and TypeScript.
        </p>
        <p>
          My project work includes healthcare appointments and wallet workflows,
          service booking, dairy collection, and donation records. I separate my
          backend responsibilities from the rest of each product.
        </p>
      </div>
    </section>
  );
}

export default AboutSection;
