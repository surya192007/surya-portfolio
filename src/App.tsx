/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS, ProjectItem, SectionId } from './data/portfolioData';
import { triggerResumeDownload } from './utils/resumePdf';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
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
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = () => {
    triggerResumeDownload();
    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main className="w-full max-w-7xl mx-auto px-6 md:px-10 flex-1">
        <HeroSection onDownloadResume={handleDownloadResume} />
        <AboutSection />
        <SkillsSection selectedSkill={selectedSkill} onSelectSkill={setSelectedSkill} />
        <ProjectsSection
          selectedSkill={selectedSkill}
          onClearSkill={() => setSelectedSkill(null)}
          onOpenProject={setActiveProject}
        />
        <ResumeSection
          onDownloadResume={handleDownloadResume}
          onPreviewResume={() => setResumeOpen(true)}
        />
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownloadResume={handleDownloadResume}
      />

      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-surface-container-high border border-secondary/40 text-secondary font-mono text-[12px] shadow-lg"
        >
          Downloaded Surya_S_Resume.pdf
        </div>
      )}
    </div>
  );
}
