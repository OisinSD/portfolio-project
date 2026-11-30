import SectionHeading from './SectionHeading';

function AboutSection() {
  return (
    <section className="profile-section about-section" id="about">
      <SectionHeading>About Me</SectionHeading>
      <p className="about-copy">
        I’m a Software Engineer Apprentice in Google Search SRE and a first-class Computer Science
        graduate with a background in business operations. I work on systems that classify and
        prioritise Google Search traffic, including AI Mode, through configuration validation,
        internal tooling and testing for C++ data pipelines.
      </p>
    </section>
  );
}

export default AboutSection;
