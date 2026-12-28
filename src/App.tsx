import { useCallback, useEffect, useState } from 'react';
import { PROJECTS, type ProjectCaseStudy } from './data/projects';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { EducationSection } from './sections/EducationSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { GitHubActivitySection } from './sections/GitHubActivitySection';
import { ContactSection } from './sections/ContactSection';

const SECTION_IDS = ['home', 'about', 'projects', 'skills', 'education', 'certifications', 'contact'];

function resolveProjectFromHash(hash: string): ProjectCaseStudy | null {
  const match = hash.match(/^#\/projects\/([a-z0-9-]+)$/i);
  if (!match) return null;
  return PROJECTS.find((p) => p.slug === match[1].toLowerCase()) ?? null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(() =>
    typeof window !== 'undefined' ? resolveProjectFromHash(window.location.hash) : null
  );

  useEffect(() => {
    const onHashChange = () => {
      const matched = resolveProjectFromHash(window.location.hash);
      setSelectedProject(matched);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleOpenCaseStudy = useCallback((project: ProjectCaseStudy) => {
    setSelectedProject(project);
    window.history.pushState(null, '', `#/projects/${project.slug}`);
  }, []);

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedProject(null);
    window.history.replaceState(null, '', '#projects');
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setSelectedProject(null);
    window.history.replaceState(null, '', `#${sectionId}`);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToProject = useCallback(
    (slug: string) => {
      const found = PROJECTS.find((p) => p.slug === slug);
      if (found) {
        handleOpenCaseStudy(found);
      } else {
        handleNavigateSection('projects');
      }
    },
    [handleOpenCaseStudy, handleNavigateSection]
  );

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Keyboard Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--cta-bg)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <ScrollProgress />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection theme={theme} onNavigateProjects={() => handleNavigateSection('projects')} />
        <AboutSection />
        <ProjectsSection onSelectCaseStudy={handleOpenCaseStudy} />
        <SkillsSection onJumpToProject={handleJumpToProject} />
        <EducationSection />
        <CertificationsSection />
        <GitHubActivitySection />
        <ContactSection />
      </main>

      <Footer />

      <CaseStudyModal project={selectedProject} onClose={handleCloseCaseStudy} />
    </div>
  );
}

export default App;
