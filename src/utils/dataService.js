import { projects as defaultProjects, experiences as defaultExperiences } from '../data/portfolioData';

const API_BASE = '/api';

async function api(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`API ${path} failed (${res.status}): ${text.slice(0, 200)}`);
  }
  return res.json();
}

// Parse a column that may come back as a JSON string or an array
function parseJsonColumn(value) {
  if (Array.isArray(value)) return value;
  if (typeof value === 'string' && value !== '') {
    try {
      return JSON.parse(value);
    } catch {
      return [];
    }
  }
  return [];
}

// Fetch all projects from the API with fallback to local static data
export async function fetchProjects() {
  try {
    const data = await api('/projects');
    if (!Array.isArray(data) || data.length === 0) {
      return defaultProjects;
    }

    return data.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      subtitle: item.subtitle || '',
      shortDesc: item.short_desc || item.shortDesc || '',
      details: item.details || '',
      tech: parseJsonColumn(item.tech),
      images: parseJsonColumn(item.images),
      demo: item.demo || '',
      github: item.github || '',
      dok: item.dok || '',
      featured: Boolean(Number(item.featured)),
    }));
  } catch (err) {
    console.warn('Error fetching projects from API, using fallback data:', err);
    return defaultProjects;
  }
}

// Save or Update a Project
export async function upsertProject(project) {
  return api('/projects', {
    method: 'POST',
    body: JSON.stringify({
      id: project.id || `proj-${Date.now()}`,
      title: project.title,
      category: project.category,
      subtitle: project.subtitle || '',
      short_desc: project.shortDesc || project.short_desc || '',
      details: project.details || '',
      tech: project.tech || [],
      images: project.images || [],
      demo: project.demo || '',
      github: project.github || '',
      dok: project.dok || '',
      featured: project.featured ? 1 : 0,
    }),
  });
}

// Delete a Project
export async function deleteProject(id) {
  await api(`/projects/${encodeURIComponent(id)}`, { method: 'DELETE' });
  return true;
}

// Fetch Experiences with fallback
export async function fetchExperiences() {
  try {
    const data = await api('/experiences');
    if (!Array.isArray(data) || data.length === 0) {
      return defaultExperiences;
    }

    return data.map((item) => ({
      id: item.id,
      title: item.title,
      company: item.company,
      location: item.location || '',
      period: item.period || '',
      type: item.type || '',
      tag: item.tag || '',
      description: parseJsonColumn(item.description),
      skills: parseJsonColumn(item.skills),
    }));
  } catch (err) {
    console.warn('Error fetching experiences from API, using fallback data:', err);
    return defaultExperiences;
  }
}

// Upsert Experience
export async function upsertExperience(exp) {
  return api('/experiences', {
    method: 'POST',
    body: JSON.stringify({
      id: exp.id || `exp-${Date.now()}`,
      title: exp.title,
      company: exp.company,
      location: exp.location || '',
      period: exp.period || '',
      type: exp.type || '',
      tag: exp.tag || '',
      description: exp.description || [],
      skills: exp.skills || [],
      sort_order: exp.sort_order || 0,
    }),
  });
}

// Delete Experience
export async function deleteExperience(id) {
  await api(`/experiences/${encodeURIComponent(id)}`, { method: 'DELETE' });
  return true;
}

// Fetch Feedbacks
export async function fetchFeedbacks() {
  try {
    const data = await api('/feedbacks');
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.warn('Error fetching feedbacks:', err);
    return [];
  }
}

// Insert Feedback
export async function insertFeedback({ name, role, message }) {
  return api('/feedbacks', {
    method: 'POST',
    body: JSON.stringify({ name, role: role || 'Guest Visitor', message }),
  });
}

// Fetch Contact Messages
export async function fetchContactMessages() {
  try {
    const data = await api('/contact_messages');
    return Array.isArray(data) ? data : [];
  } catch (err) {
    return [];
  }
}

// Insert Contact Message
export async function insertContactMessage({ name, phone, message }) {
  return api('/contact_messages', {
    method: 'POST',
    body: JSON.stringify({ name, phone, message }),
  });
}

// Check API + database health. Returns { ok, missing[] }
export async function checkApiHealth() {
  try {
    return await api('/health');
  } catch (err) {
    return { ok: false, missing: [], error: err.message };
  }
}

// Seed All Initial Data into MySQL
export async function seedInitialData() {
  const results = { projects: 0, experiences: 0, errors: [] };

  for (let p of defaultProjects) {
    try {
      await upsertProject(p);
      results.projects++;
    } catch (e) {
      results.errors.push(`Project ${p.title}: ${e.message}`);
    }
  }

  for (let i = 0; i < defaultExperiences.length; i++) {
    const exp = defaultExperiences[i];
    try {
      await upsertExperience({ ...exp, sort_order: i });
      results.experiences++;
    } catch (e) {
      results.errors.push(`Experience ${exp.title}: ${e.message}`);
    }
  }

  return results;
}
