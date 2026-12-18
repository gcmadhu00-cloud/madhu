import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NAV_ITEMS, Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { generateResumePdf } from './utils/generateResumePdf';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const navigateToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  const handleDownloadResume = useCallback(() => {
    generateResumePdf();
    setDownloadNotice('Resume PDF downloaded (Madhu_GC_Resume.pdf).');
    window.setTimeout(() => setDownloadNotice(null), 3500);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_ITEMS.map((item) => item.id), 'services', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090D] text-[#F4F3F8]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        <main id="main-content">
          <HeroSection
            onExploreProjects={() => navigateToSection('projects')}
            onDownloadResume={handleDownloadResume}
          />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ServicesSection />
          <ProjectsSection />
          <ResumeSection onDownloadResume={handleDownloadResume} />
          <ContactSection />
        </main>

        <Footer onNavigate={navigateToSection} />

        {downloadNotice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-400/40 bg-[#120F1D]/95 px-4 py-3 text-sm font-medium text-emerald-200 shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
            <span>{downloadNotice}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
