import { supabase } from './supabaseClient';
import { projects as defaultProjects, experiences as defaultExperiences } from '../data/portfolioData';

// Fetch all projects from Supabase with fallback to local static data
export async function fetchProjects() {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return defaultProjects;
    }

    // Map database snake_case columns to camelCase object
    return data.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      subtitle: item.subtitle || '',
      shortDesc: item.short_desc || item.shortDesc || '',
      details: item.details || '',
      tech: Array.isArray(item.tech) ? item.tech : (typeof item.tech === 'string' ? JSON.parse(item.tech) : []),
      images: Array.isArray(item.images) ? item.images : (typeof item.images === 'string' ? JSON.parse(item.images) : []),
      demo: item.demo || '',
      github: item.github || '',
      dok: item.dok || '',
      featured: Boolean(item.featured),
    }));
  } catch (err) {
    console.warn('Error fetching projects from Supabase, using fallback data:', err);
    return defaultProjects;
  }
}

// Save or Update a Project in Supabase
export async function upsertProject(project) {
  const row = {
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
    featured: Boolean(project.featured),
  };

  const { data, error } = await supabase
    .from('projects')
    .upsert(row)
    .select();

  if (error) throw error;
  return data;
}

// Delete a Project in Supabase
export async function deleteProject(id) {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Fetch Experiences with fallback
export async function fetchExperiences() {
  try {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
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
      description: Array.isArray(item.description) ? item.description : (typeof item.description === 'string' ? JSON.parse(item.description) : []),
      skills: Array.isArray(item.skills) ? item.skills : (typeof item.skills === 'string' ? JSON.parse(item.skills) : []),
    }));
  } catch (err) {
    console.warn('Error fetching experiences from Supabase, using fallback data:', err);
    return defaultExperiences;
  }
}

// Upsert Experience
export async function upsertExperience(exp) {
  const row = {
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
  };

  const { data, error } = await supabase
    .from('experiences')
    .upsert(row)
    .select();

  if (error) throw error;
  return data;
}

// Delete Experience
export async function deleteExperience(id) {
  const { error } = await supabase
    .from('experiences')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Fetch Feedbacks
export async function fetchFeedbacks() {
  try {
    const { data, error } = await supabase
      .from('feedbacks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data;
  } catch (err) {
    console.warn('Error fetching feedbacks:', err);
    return [];
  }
}

// Insert Feedback
export async function insertFeedback({ name, role, message }) {
  try {
    const { data, error } = await supabase
      .from('feedbacks')
      .insert([{ name, role: role || 'Guest Visitor', message }])
      .select();

    if (error) throw error;
    return data;
  } catch (err) {
    console.warn('Could not insert feedback to Supabase table:', err);
    return null;
  }
}

// Fetch Contact Messages
export async function fetchContactMessages() {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) return [];
    return data;
  } catch (err) {
    return [];
  }
}

// Insert Contact Message
export async function insertContactMessage({ name, phone, message }) {
  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .insert([{ name, phone, message }])
      .select();

    if (error) throw error;
    return data;
  } catch (err) {
    console.warn('Could not save contact message to Supabase table:', err);
    return null;
  }
}

// Seed All Initial Data into Supabase
export async function seedInitialData() {
  const results = { projects: 0, experiences: 0, errors: [] };

  // 1. Seed Projects
  for (let p of defaultProjects) {
    try {
      await upsertProject(p);
      results.projects++;
    } catch (e) {
      results.errors.push(`Project ${p.title}: ${e.message}`);
    }
  }

  // 2. Seed Experiences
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
