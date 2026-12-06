import SectionHeading from './SectionHeading';
import BrandLogo from './BrandLogo';

function SkillsSection({ skills, loading }) {
  return (
    <section className="profile-section skills-section" id="skills">
      <SectionHeading>Skills</SectionHeading>
      <p className="section-subtitle">A selection of tools and areas I work with</p>
      {loading ? (
        <p className="section-subtitle" role="status">Loading skills…</p>
      ) : skills.length === 0 ? (
        <p className="section-subtitle">No skills have been added yet.</p>
      ) : (
        <ul className="skill-list">
          {skills.map((skill) => (
            <li key={skill.id} title={skill.narrative}>
              <BrandLogo logoUrl={skill.logoUrl} label={skill.name} className="skill-logo" />
              {skill.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default SkillsSection;
