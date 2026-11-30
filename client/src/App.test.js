import { render, screen } from '@testing-library/react';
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
