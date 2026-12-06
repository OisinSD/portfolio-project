import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn().mockImplementation(() => Promise.resolve({
    ok: true,
    json: async () => []
  }));
});

test('renders portfolio navigation and sections', async () => {
  render(<App />);
  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Portfolio' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Oisín Dillon' })).toBeInTheDocument();
  expect(await screen.findByText(/no active projects/i)).toBeInTheDocument();
});

test('renders skills and experience returned by the backend', async () => {
  global.fetch.mockImplementation((url) => {
    if (url.endsWith('/api/skills')) {
      return Promise.resolve({
        ok: true,
        json: async () => [{
          id: 1,
          name: 'Python',
          narrative: 'Search configuration validation'
        }]
      });
    }
    if (url.endsWith('/api/experiences')) {
      return Promise.resolve({
        ok: true,
        json: async () => [{
          id: 1,
          experienceKey: 'google-search-sre',
          roleTitle: 'Software Engineer Apprentice',
          organization: 'Google · Search SRE',
          location: 'Dublin, Ireland',
          startDate: '2025-10-01',
          current: true,
          highlights: [{ id: 1, narrative: 'Built a config validator.' }]
        }]
      });
    }
    return Promise.resolve({ ok: true, json: async () => [] });
  });

  render(<App />);
  expect(await screen.findByRole('heading', { name: 'Software Engineer Apprentice' })).toBeInTheDocument();
  expect(screen.getByText('Python')).toBeInTheDocument();
  expect(screen.getByText('Built a config validator.')).toBeInTheDocument();
});

test('renders company and skill logos supplied by the backend', async () => {
  const skill = {
    id: 1,
    name: 'Python',
    narrative: 'Search configuration validation',
    logoUrl: 'https://cdn.simpleicons.org/python/3776AB'
  };
  const experience = {
    id: 1,
    experienceKey: 'google-search-sre',
    roleTitle: 'Software Engineer Apprentice',
    organization: 'Google · Search SRE',
    location: 'Dublin, Ireland',
    startDate: '2025-10-01',
    current: true,
    logoUrl: 'https://cdn.simpleicons.org/google/4285F4',
    highlights: []
  };
  global.fetch.mockImplementation((url) => Promise.resolve({
    ok: true,
    json: async () => {
      if (url.endsWith('/api/skills')) return [skill];
      if (url.endsWith('/api/experiences')) return [experience];
      return [];
    }
  }));

  const { container } = render(<App />);
  expect(await screen.findByText('Python')).toBeInTheDocument();
  expect(container.querySelector('.skill-logo img')).toHaveAttribute('src', skill.logoUrl);
  expect(container.querySelector('.experience-logo img')).toHaveAttribute('src', experience.logoUrl);
});

test('opens a live demo at its configured URL', async () => {
  const project = {
    id: 1,
    projectName: 'Osmium Job Tracker',
    slug: 'osmium-job-app',
    internalEndpoint: 'https://osmium-job-tracker.netlify.app/'
  };
  global.fetch.mockImplementation((url) => Promise.resolve({
    ok: true,
    json: async () => url.endsWith('/api/projects') ? [project] : []
  }));

  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /open demo/i }));
  await screen.findByLabelText('1 views');

  expect(screen.getByTitle('Osmium Job Tracker demo')).toHaveAttribute(
    'src',
    project.internalEndpoint
  );
});

test('records a view when a project repository is clicked', async () => {
  const project = {
    id: 42,
    projectName: 'Example Project',
    slug: 'example-project',
    repositoryUrl: 'https://github.com/example/project',
    accessLogs: []
  };
  global.fetch.mockImplementation((url) => Promise.resolve({
    ok: true,
    json: async () => url.endsWith('/api/projects') ? [project] : []
  }));

  render(<App />);
  const repositoryLink = await screen.findByRole('link', { name: /repository/i });
  await act(async () => {
    fireEvent.click(repositoryLink);
    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  expect(screen.getByLabelText('1 views')).toBeInTheDocument();
  const viewRequest = global.fetch.mock.calls.find(([url]) =>
    url.endsWith('/api/analytics/views')
  );
  expect(viewRequest).toBeDefined();
  expect(viewRequest[1]).toMatchObject({
    method: 'POST',
    body: JSON.stringify({ projectId: project.id }),
    keepalive: true
  });
});
