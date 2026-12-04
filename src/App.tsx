import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { NAV_ITEMS, ProjectItem, SectionId } from './data/portfolioData';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);
const ResumeModal = lazy(() =>
  import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal }))
);

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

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

    const handleScrollBottom = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;
      if (pageHeight - scrollPosition < 48) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScrollBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    setDownloadToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setDownloadToast(null), 3000);
  };

  const handleDownloadResume = async () => {
    try {
      const { triggerResumeDownload } = await import('./utils/resumePdf');
      const ok = triggerResumeDownload();
      showToast(ok ? 'Downloaded Surya_S_Resume.pdf' : 'Unable to generate resume PDF');
    } catch {
      showToast('Unable to generate resume PDF');
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-container focus:text-on-primary-container focus:font-mono focus:text-[13px] focus:font-medium focus:outline-none focus:ring-2 focus:ring-secondary"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />

      <main
        id="main-content"
        tabIndex={-1}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex-1 focus:outline-none"
      >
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

      <Footer onNavigate={setActiveSection} />

      <Suspense fallback={null}>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
        {resumeOpen && (
          <ResumeModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
            onDownloadResume={handleDownloadResume}
          />
        )}
      </Suspense>

      {downloadToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 px-4 py-2.5 rounded-lg bg-surface-container-high border border-secondary/40 text-secondary font-mono text-[12px] shadow-lg"
        >
          {downloadToast}
        </div>
      )}
    </div>
  );
}
