INSERT INTO projects (project_name, slug, internal_endpoint, is_active, repository_url, description)
VALUES
  (
    'Transport Agent',
    'transport-agent',
    'https://github.com/CoreOdal/TransportAgent',
    true,
    'https://github.com/CoreOdal/TransportAgent',
    'A Java Gemini agent that retrieves live National Transport Authority alerts, summarises disruptions and limits tool calls.'
  ),
  (
    'Osmium Job Tracker',
    'osmium-job-app',
    'https://osmium-job-tracker.netlify.app/',
    true,
    'https://github.com/shiraazAh/osmium-job-app',
    'A JavaScript job-tracking application for organising applications and opportunities.'
  ),
  (
    'Quest Log',
    'videogametracker',
    'https://github.com/OisinSD/VideoGameTracker',
    true,
    'https://github.com/OisinSD/VideoGameTracker',
    'A React, Firebase and Firestore app for discovering and tracking games from RAWG.'
  ),
  (
    'Task Manager',
    'taskmanager-encryption',
    'https://github.com/OisinSD/TaskManager---Encryption',
    true,
    'https://github.com/OisinSD/TaskManager---Encryption',
    'A Java terminal task manager with encrypted file storage for private local task management.'
  ),
  (
    'Proxy Portfolio',
    'portfolio-project',
    'https://github.com/OisinSD/portfolio-project',
    true,
    'https://github.com/OisinSD/portfolio-project',
    'A full-stack portfolio using Java, React and PostgreSQL to proxy project demos and track engagement.'
  ),
  (
    'Python Expense Tracker',
    'py-expense-tracker-tkinter',
    'https://github.com/OisinSD/py-expense-tracker-tkinter-',
    true,
    'https://github.com/OisinSD/py-expense-tracker-tkinter-',
    'A Python Tkinter expense tracker with CRUD operations and income, expense and net totals.'
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO skills (skill_name, proficiency_level, narrative, category)
SELECT seeded.skill_name, seeded.proficiency_level, seeded.narrative, seeded.category
FROM (
  VALUES
    ('Python', 'Not specified', 'Used for Search configuration validation and internal tooling.', 'Programming language'),
    ('C++', 'Not specified', 'Used to add local mock-log testing to a data pipeline.', 'Programming language'),
    ('Java', 'Not specified', 'Used to build an internal Gemini-powered workflow application.', 'Programming language'),
    ('Go', 'Not specified', 'Professional experience with Go.', 'Programming language'),
    ('Angular', 'Not specified', 'Used in a Java, Angular and GCP web application.', 'Frontend framework'),
    ('React', 'Not specified', 'Used to build this portfolio frontend.', 'Frontend framework'),
    ('Google Cloud', 'Not specified', 'Used to build an internal workflow application.', 'Cloud platform'),
    ('Firebase', 'Not specified', 'Used in a React and Firestore game-tracking project.', 'Cloud platform'),
    ('PostgreSQL', 'Not specified', 'Used as the database for this portfolio.', 'Database'),
    ('SQL', 'Not specified', 'Used with PostgreSQL for application data.', 'Database'),
    ('Data pipelines', 'Not specified', 'Added local test execution to a C++ data pipeline.', 'Engineering'),
    ('Configuration validation', 'Not specified', 'Built a presubmit validator for Search traffic configuration.', 'Engineering'),
    ('Developer tooling', 'Not specified', 'Built internal debugging tools and prototyped a CLI explainer.', 'Engineering'),
    ('Testing and automation', 'Not specified', 'Created fast local pipeline checks and workflow automation.', 'Engineering')
) AS seeded(skill_name, proficiency_level, narrative, category)
WHERE NOT EXISTS (
  SELECT 1
  FROM skills existing
  WHERE lower(existing.skill_name) = lower(seeded.skill_name)
);

UPDATE skills skill
SET logo_url = logos.logo_url
FROM (
  VALUES
    ('Python', 'https://cdn.simpleicons.org/python/3776AB'),
    ('C++', 'https://cdn.simpleicons.org/cplusplus/00599C'),
    ('Java', 'https://cdn.simpleicons.org/openjdk/ED8B00'),
    ('Java Spring Boot', 'https://cdn.simpleicons.org/spring/6DB33F'),
    ('Go', 'https://cdn.simpleicons.org/go/00ADD8'),
    ('Angular', 'https://cdn.simpleicons.org/angular/DD0031'),
    ('React', 'https://cdn.simpleicons.org/react/61DAFB'),
    ('Google Cloud', 'https://cdn.simpleicons.org/googlecloud/4285F4'),
    ('Firebase', 'https://cdn.simpleicons.org/firebase/FFCA28'),
    ('PostgreSQL', 'https://cdn.simpleicons.org/postgresql/4169E1')
) AS logos(skill_name, logo_url)
WHERE lower(skill.skill_name) = lower(logos.skill_name)
  AND skill.logo_url IS NULL;

INSERT INTO experiences (
  experience_key, role_title, organization, location, start_date, end_date, is_current, display_order
)
VALUES
  ('google-search-sre', 'Software Engineer Apprentice', 'Google · Search SRE', 'Dublin, Ireland', '2025-10-01', NULL, true, 1),
  ('beacon-medical-group', 'Operations Administrator', 'Beacon Medical Group', 'Dublin, Ireland', '2025-08-01', '2025-09-30', false, 2),
  ('talink', 'Research Analyst · Part-time', 'Talink', 'Dublin, Ireland', '2023-05-01', NULL, true, 3),
  ('amd', 'Sales Operations Intern · Infrastructure Team', 'AMD', 'Dublin, Ireland', '2022-09-01', '2023-09-30', false, 4),
  ('entrepreneurial-seasonal', 'Owner & Seasonal Roles', 'CD Weights · Dunnes Stores · Castleknock Hotel', 'Ireland', '2020-03-01', '2022-09-30', false, 5)
ON CONFLICT (experience_key) DO NOTHING;

UPDATE experiences experience
SET logo_url = logos.logo_url
FROM (
  VALUES
    ('google-search-sre', 'https://cdn.simpleicons.org/google/4285F4'),
    ('amd', 'https://cdn.simpleicons.org/amd/ED1C24')
) AS logos(experience_key, logo_url)
WHERE experience.experience_key = logos.experience_key
  AND experience.logo_url IS NULL;

WITH seeded_highlights(experience_key, display_order, narrative) AS (
  VALUES
    ('google-search-sre', 1, 'Added a Search traffic priority class so lower-priority background requests can be dropped first during capacity overload.'),
    ('google-search-sre', 2, 'Built a Python presubmit validator that rejected 70 existing invalid priority rules before they reached production.'),
    ('google-search-sre', 3, 'Improved internal Python and web tooling for Search traffic debugging and prototyped a CLI ranking explainer.'),
    ('google-search-sre', 4, 'Added mock-log run modes to C++ pipeline testing, reducing validation from 15–20 minutes to under 30 seconds.'),
    ('google-search-sre', 5, 'Built a Java, Angular and GCP Gemini app that reduced meeting follow-up from 20 minutes to 5 for a pilot group.'),
    ('google-search-sre', 6, 'Presented at the Mind the Gap STEM event for 300+ attendees and received a VP of Engineering spot bonus.'),
    ('beacon-medical-group', 1, 'Restructured access control for 200+ staff and organised role-based access groups.'),
    ('beacon-medical-group', 2, 'Audited clinic equipment and operations for daily medical compliance.'),
    ('talink', 1, 'Researched IT topics including AI in recruitment and healthcare systems, producing reports to inform technical decisions.'),
    ('amd', 1, 'Supported the Change Management team during the Xilinx and AMD Salesforce CRM integration.'),
    ('amd', 2, 'Cleaned and migrated customer account data across Salesforce and legacy systems.'),
    ('amd', 3, 'Ran user-story testing and worked with teams in the US, China and India.'),
    ('entrepreneurial-seasonal', 1, 'Founded CD Weights, making and selling gym equipment during COVID.'),
    ('entrepreneurial-seasonal', 2, 'Also worked in retail sales and hospitality.')
)
INSERT INTO experience_highlights (experience_id, display_order, narrative)
SELECT experience.id, seeded_highlights.display_order, seeded_highlights.narrative
FROM seeded_highlights
JOIN experiences experience
  ON experience.experience_key = seeded_highlights.experience_key
ON CONFLICT (experience_id, display_order) DO NOTHING;
