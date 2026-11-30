const API_URL = (process.env.REACT_APP_API_URL || 'http://localhost:8080').replace(/\/$/, '');

async function getCollection(path) {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`Backend returned ${response.status} for ${path}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error(`Backend returned an invalid response for ${path}`);
  }
  return data;
}

export async function fetchPortfolioContent() {
  const [projects, skills, experiences] = await Promise.all([
    getCollection('/api/projects'),
    getCollection('/api/skills'),
    getCollection('/api/experiences')
  ]);
  return { projects, skills, experiences };
}

export async function recordProjectView(projectId) {
  const response = await fetch(`${API_URL}/api/analytics/views`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId }),
    keepalive: true
  });
  if (!response.ok) {
    throw new Error(`Backend returned ${response.status} while recording project view`);
  }
}

export function getApiUrl() {
  return API_URL;
}
