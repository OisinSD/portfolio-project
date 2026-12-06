import SectionHeading from './SectionHeading';
import BrandLogo from './BrandLogo';

function formatMonth(value) {
  if (!value) return '';
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-IE', { month: 'short', year: 'numeric' })
    .format(new Date(year, month - 1, 1));
}

function ExperienceSection({ experiences, loading }) {
  return (
    <section className="profile-section experience-section" id="experience">
      <SectionHeading>Experience</SectionHeading>
      {loading ? (
        <p className="section-subtitle" role="status">Loading experience…</p>
      ) : experiences.length === 0 ? (
        <p className="section-subtitle">No experience has been added yet.</p>
      ) : (
        <div className="experience-timeline">
          {experiences.map((item, index) => {
            const dateRange = `${formatMonth(item.startDate)} – ${
              item.current ? 'Present' : formatMonth(item.endDate)
            }`;
            return (
              <article
                className={`experience-item ${index % 2 === 0 ? 'experience-item-left' : 'experience-item-right'}`}
                key={item.experienceKey}
              >
                <span className="experience-dot" aria-hidden="true" />
                <div className="experience-card">
                  <div className="experience-heading">
                    <BrandLogo
                      logoUrl={item.logoUrl}
                      label={item.organization}
                      className="experience-logo"
                      fallback
                    />
                    <div className="experience-heading-content">
                      <p className="experience-dates">{dateRange}</p>
                      <h3>{item.roleTitle}</h3>
                      <p className="experience-organisation">{item.organization}</p>
                      <p className="experience-location">{item.location}</p>
                    </div>
                  </div>
                  <ul>
                    {(item.highlights || []).map((highlight) => (
                      <li key={highlight.id}>{highlight.narrative}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ExperienceSection;
