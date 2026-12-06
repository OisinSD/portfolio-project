function SiteNavigation() {
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <a className="site-nav-name" href="#home">Oisín Dillon</a>
      <a href="#home">Home</a>
      <a href="#portfolio">Portfolio</a>
      <a className="resume-link" href="/resume.pdf" target="_blank" rel="noreferrer">
        Resume
      </a>
    </nav>
  );
}

export default SiteNavigation;
