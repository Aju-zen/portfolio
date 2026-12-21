import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificationRow } from './components/CertificationRow';
import { ClientWorkCard } from './components/ClientWorkCard';
import { ConceptAFileFolders } from './components/ConceptAFileFolders';
import { ConceptBPlayingCards } from './components/ConceptBPlayingCards';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { RevealBlock } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SectionHeading } from './components/SectionHeading';
import { SkillCategoryCard } from './components/SkillCategoryCard';
import { PORTFOLIO_DATA } from './data/portfolio';
import { getComparisonProjects } from './data/projectComparison';

export function App() {
  const {
    personalProjectsSection,
    clientProjectsSection,
    clientProjects,
    skillsSection,
    skillCategories,
    certificationsSection,
    certifications,
  } = PORTFOLIO_DATA;

  const comparisonProjects = getComparisonProjects();

  // Bento layout spans for the 7 skill categories on lg+ (12-column grid)
  const skillBentoSpans = [
    'lg:col-span-4', // Programming
    'lg:col-span-8', // Development
    'lg:col-span-6', // AI & Generative AI
    'lg:col-span-6', // Creative
    'lg:col-span-4', // Digital Marketing
    'lg:col-span-4', // Tools
    'lg:col-span-4', // Professional
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101114] text-[#F4F3EF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-[#101114]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          {/* 00 / HERO */}
          <Hero />

          {/* 01 / COMMERCIAL PROJECTS & CLIENT WORK (FIRST) */}
          <section
            id="work"
            aria-labelledby="client-work-heading"
            className="border-b border-white/10 bg-[#17191F]/45 py-20 sm:py-24 lg:py-28"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div id="client-work-heading">
                <SectionHeading
                  title={clientProjectsSection.title}
                  number={clientProjectsSection.number}
                  subtitle={clientProjectsSection.subtitle}
                  eyebrow="COMMERCIAL & FREELANCE DELIVERY"
                  eyebrowProminent
                />
              </div>

              <div className="space-y-8">
                {clientProjects.map((project, idx) => (
                  <ClientWorkCard
                    key={project.id}
                    project={project}
                    reversed={idx % 2 === 1}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 02 / PERSONAL & MINI WORKS */}
          <section
            id="mini-works"
            aria-labelledby="personal-work-heading"
            className="border-b border-white/10 bg-[#101114] py-20 sm:py-24 lg:py-28"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div id="personal-work-heading">
                <SectionHeading
                  title={personalProjectsSection.title}
                  number={personalProjectsSection.number}
                  subtitle={personalProjectsSection.subtitle}
                  eyebrow="MINI WORKS DONE BY ME"
                  offset
                />
              </div>

              {/* CONCEPT A — Physical File Folders */}
              <ConceptAFileFolders projects={comparisonProjects} />

              {/* Clear Visual Divider Between Temporary Comparison Concepts */}
              <div
                role="separator"
                aria-label="Divider between Concept A and Concept B"
                className="my-16 flex items-center gap-4 sm:my-20 lg:my-24"
              >
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-white/20" />
                <span className="border border-white/15 bg-[#17191F] px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A5A7B0]">
                  DESIGN COMPARISON · A vs B
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-white/20 to-white/20" />
              </div>

              {/* CONCEPT B — Collectible Playing Cards */}
              <ConceptBPlayingCards projects={comparisonProjects} />
            </div>
          </section>

          {/* 03 / ABOUT ME */}
          <AboutSection />

          {/* 04 / TECHNICAL EXPERTISE */}
          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="border-b border-white/10 bg-[#101114] py-20 sm:py-24 lg:py-28"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div id="skills-heading">
                <SectionHeading
                  title={skillsSection.title}
                  number={skillsSection.number}
                  subtitle={skillsSection.subtitle}
                  eyebrow="TECHNICAL & CREATIVE STACK"
                />
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
                {skillCategories.map((category, idx) => (
                  <SkillCategoryCard
                    key={category.id}
                    category={category}
                    index={idx}
                    className={skillBentoSpans[idx] ?? 'lg:col-span-4'}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 05 / CERTIFICATIONS */}
          <section
            id="certifications"
            aria-labelledby="certifications-heading"
            className="border-b border-white/10 bg-[#17191F]/35 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div id="certifications-heading">
                <SectionHeading
                  title={certificationsSection.title}
                  number={certificationsSection.number}
                  eyebrow="VERIFIED COURSEWORK & CREDENTIALS"
                  offset
                />
              </div>

              <RevealBlock>
                <div className="border-t border-white/10 bg-[#101114]/60 px-2 sm:px-4">
                  {certifications.map((cert) => (
                    <CertificationRow key={cert.id} certification={cert} />
                  ))}
                </div>
              </RevealBlock>
            </div>
          </section>

          {/* 06 / CONTACT */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
