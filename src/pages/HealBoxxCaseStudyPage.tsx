import { healboxxCaseStudy } from '../data/healboxxCaseStudy';
import {
  CaseStudyContact,
  CaseStudyFooter,
  CaseStudyHeader,
  CaseStudyHero,
  CaseStudySection,
  ConceptualAreas,
  ContributionBoundary,
  EngineeringEvidence,
  KeyTakeaways,
  ResponsibilityCards,
  TechnologyStack,
} from '../components/caseStudy/HealBoxxCaseStudySections';
import '../styles/healboxx-case-study.css';

function HealBoxxCaseStudyPage() {
  return (
    <div className="healboxx-page">
      <CaseStudyHeader />
      <main className="healboxx-main" id="healboxx-main">
        <CaseStudyHero />

        <CaseStudySection
          id="healboxx-overview"
          eyebrow="PROJECT OVERVIEW"
          title="A focused contribution within a broader platform"
          description="HealBoxx has several backend areas. This page covers the ones I worked on."
        >
          <div className="healboxx-overview-grid">
            <article className="healboxx-overview-card">
              <p className="healboxx-eyebrow">PROJECT CONTEXT</p>
              <h3>Healthcare platform</h3>
              <p>
                HealBoxx brings together several backend modules. My work covered appointment
                booking and related workflows, wallet transactions, coins, and rewards.
              </p>
            </article>
            <article className="healboxx-overview-card healboxx-overview-card--scope">
              <p className="healboxx-eyebrow">MY SCOPE</p>
              <h3>Appointment-related backend modules</h3>
              <p>
                I built appointment booking and related workflows, and worked on wallet
                functionality and transactions, coins, and rewards.
              </p>
            </article>
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-responsibilities"
          eyebrow="MY BACKEND RESPONSIBILITIES"
          title="Appointment and wallet workflows"
          description="I worked on booking, acceptance and timeout handling, wallet transactions, coins, and rewards."
        >
          <ResponsibilityCards />
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-workflows"
          eyebrow="CONCEPTUAL MODULE AREAS"
          title="Appointment and wallet scope"
          description="These are areas of responsibility, not a step-by-step flow or architecture diagram."
          className="healboxx-section--muted"
        >
          <div className="healboxx-workflow-grid">
            <ConceptualAreas {...healboxxCaseStudy.appointmentAreas} />
            <ConceptualAreas {...healboxxCaseStudy.walletAreas} />
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-technology"
          eyebrow="BACKEND TECHNOLOGIES"
          title="Tools I used"
          description="This was the stack behind my appointment, wallet, coin, and rewards work."
        >
          <TechnologyStack />
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-engineering-record"
          eyebrow="IMPLEMENTATION DETAILS"
          title="What the available details cover"
          description="The project notes describe my areas of work, but not every API or data-model decision."
          className="healboxx-section--muted"
        >
          <EngineeringEvidence />
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-ownership"
          eyebrow="INDIVIDUAL CONTRIBUTION VS PLATFORM"
          title="My work and the wider platform"
          description="Another backend developer handled the course and e-commerce modules."
        >
          <ContributionBoundary />
        </CaseStudySection>

        <CaseStudySection
          id="healboxx-takeaways"
          eyebrow="KEY TAKEAWAYS"
          title="My contribution in brief"
          className="healboxx-section--compact"
        >
          <KeyTakeaways />
        </CaseStudySection>

        <CaseStudyContact />
      </main>
      <CaseStudyFooter />
    </div>
  );
}

export default HealBoxxCaseStudyPage;
