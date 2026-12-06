import { useEffect, useState } from 'react';
import './App.css';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import DemoModal from './components/DemoModal';
import ExperienceSection from './components/ExperienceSection';
import PortfolioError from './components/PortfolioError';
import ProjectsSection from './components/ProjectsSection';
import SiteNavigation from './components/SiteNavigation';
import SkillsSection from './components/SkillsSection';
import Starfield from './components/Starfield';
import { fetchPortfolioContent, recordProjectView } from './api/portfolioApi';

function App() {
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendError, setBackendError] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [analyticsError, setAnalyticsError] = useState(false);

  const loadPortfolioContent = async () => {
    setLoading(true);
    setBackendError(false);
    try {
      const content = await fetchPortfolioContent();
      setProjects(content.projects);
      setSkills(content.skills);
      setExperiences(content.experiences);
    } catch (error) {
      console.error('Unable to load portfolio content.', error);
      setBackendError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolioContent();
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    document.addEventListener('keydown', handleKey);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('modal-open');
    };
  }, [selectedProject]);

  const trackProjectView = (projectId, onError) => {
    recordProjectView(projectId)
      .then(() => {
        setProjects((currentProjects) => currentProjects.map((project) => {
          if (project.id !== projectId) return project;
          const currentViewCount = project.viewCount ?? project.accessLogs?.length ?? 0;
          return { ...project, viewCount: currentViewCount + 1 };
        }));
      })
      .catch((error) => {
        console.error('Unable to record project view.', error);
        if (onError) onError();
      });
  };

  const launchProject = (project) => {
    setSelectedProject(project);
    setAnalyticsError(false);
    trackProjectView(project.id, () => setAnalyticsError(true));
  };

  if (backendError) {
    return <PortfolioError onRetry={loadPortfolioContent} />;
  }

  return (
    <div className="portfolio">
      <Starfield />
      <SiteNavigation />
      <main>
        <header className="hero" id="home">
          <p className="hero-intro">Hello, I am</p>
          <h1>Oisín Dillon</h1>
          <p className="hero-role">Software Engineer Apprentice · Google Search SRE</p>
          <a className="hero-cta" href="#portfolio">Explore my portfolio</a>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About Me">
            <span />
          </a>
        </header>

        <div className="profile-content">
          <AboutSection />
          <ExperienceSection experiences={experiences} loading={loading} />
          <SkillsSection skills={skills} loading={loading} />
          <ContactSection />
        </div>

        <ProjectsSection
          projects={projects}
          loading={loading}
          onLaunch={launchProject}
          onRepositoryClick={(projectId) => trackProjectView(projectId)}
        />
      </main>

      {selectedProject && (
        <DemoModal
          project={selectedProject}
          analyticsError={analyticsError}
          onClose={() => setSelectedProject(null)}
        />
      )}
      <footer className="site-footer">
        <span>Oisín Dillon</span>
        <a href="https://github.com/OisinSD" target="_blank" rel="noreferrer">GitHub ↗</a>
      </footer>
    </div>
  );
}

export default App;
