import SectionHeading from './SectionHeading';

function AboutSection() {
  return (
    <section className="profile-section about-section" id="about">
      <SectionHeading>About Me</SectionHeading>
      <p className="about-copy">
        I'm a Software Engineer Apprentice at Google,
        working on the Google Search SRE team.
        I hold a first-class degree in Computer Science and a degree in Business and Management.
        My work focuses on building, testing and improving Search infrastructure,
        including traffic classification and prioritisation, Python-based developer tooling,
        C++ data pipeline testing and automation using AI.
        My contributions support systems processing millions of Search queries daily.
      </p>
    </section>
  );
}

export default AboutSection;
