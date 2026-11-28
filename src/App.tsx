import { Analytics } from "@vercel/analytics/react";
import { MotionConfig } from "framer-motion";
import { AboutSection } from "./components/AboutSection";
import { CaseStudyPage } from "./components/CaseStudyPage";
import { ContactSection } from "./components/ContactSection";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navigation } from "./components/Navigation";
import { ScrollProgress } from "./components/ScrollProgress";
import { SkillsSection } from "./components/SkillsSection";
import { ThemeToggle } from "./components/ThemeToggle";
import { WorksSection } from "./components/WorksSection";
import { useSpotlight } from "./hooks/useSpotlight";
import { findCaseStudy } from "./data/caseStudies";

export default function App() {
  useSpotlight();
  const path = window.location.pathname;

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-bg-dark min-h-screen text-accent">
        <ScrollProgress />
        {path.startsWith("/works/") ? (
          <CaseStudyPage project={findCaseStudy(path)} />
        ) : (
          <>
            <Hero />
            <Navigation />
            <AboutSection />
            <SkillsSection />
            <ExpertiseSection />
            <ExperienceTimeline />
            <WorksSection />
            <FaqSection />
            <ContactSection />
          </>
        )}
        <Footer />
        <ThemeToggle />
        <Analytics />
      </div>
    </MotionConfig>
  );
}

