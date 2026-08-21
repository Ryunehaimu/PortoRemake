import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL || 'https://aftcjddxjgjxuaxhhqon.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_MyisH8PrPDFi5wuBRIwZ7Q_hbHXWwgk';

export const supabase = createClient(supabaseUrl, supabaseKey);

/**
 * SQL Schema for Supabase tables if you need to run in Supabase SQL Editor:
 * 
 * -- 1. Projects Table
 * CREATE TABLE IF NOT EXISTS projects (
 *   id TEXT PRIMARY KEY,
 *   title TEXT NOT NULL,
 *   category TEXT NOT NULL,
 *   subtitle TEXT,
 *   short_desc TEXT,
 *   details TEXT,
 *   tech JSONB DEFAULT '[]'::jsonb,
 *   images JSONB DEFAULT '[]'::jsonb,
 *   demo TEXT,
 *   github TEXT,
 *   dok TEXT,
 *   featured BOOLEAN DEFAULT false,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- 2. Experiences Table
 * CREATE TABLE IF NOT EXISTS experiences (
 *   id TEXT PRIMARY KEY,
 *   title TEXT NOT NULL,
 *   company TEXT NOT NULL,
 *   location TEXT,
 *   period TEXT NOT NULL,
 *   type TEXT,
 *   tag TEXT,
 *   description JSONB DEFAULT '[]'::jsonb,
 *   skills JSONB DEFAULT '[]'::jsonb,
 *   sort_order INT DEFAULT 0,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- 3. Feedbacks Table
 * CREATE TABLE IF NOT EXISTS feedbacks (
 *   id BIGSERIAL PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   role TEXT DEFAULT 'Guest Visitor',
 *   message TEXT NOT NULL,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- 4. Contact Messages Table
 * CREATE TABLE IF NOT EXISTS contact_messages (
 *   id BIGSERIAL PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   phone TEXT,
 *   message TEXT NOT NULL,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- Enable Row Level Security (RLS) & Public Policies:
 * ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public read projects" ON projects FOR SELECT USING (true);
 * CREATE POLICY "Public insert/update projects" ON projects FOR ALL USING (true);
 * 
 * ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public read experiences" ON experiences FOR SELECT USING (true);
 * CREATE POLICY "Public insert/update experiences" ON experiences FOR ALL USING (true);
 * 
 * ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public all feedbacks" ON feedbacks FOR ALL USING (true);
 * 
 * ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
 * CREATE POLICY "Public all contact_messages" ON contact_messages FOR ALL USING (true);
 */

export const SQL_SCHEMA_STRING = `
-- Supabase Schema for Dede Rahmat Portfolio CMS

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  subtitle TEXT,
  short_desc TEXT,
  details TEXT,
  tech JSONB DEFAULT '[]'::jsonb,
  images JSONB DEFAULT '[]'::jsonb,
  demo TEXT,
  github TEXT,
  dok TEXT,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS experiences (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT,
  period TEXT NOT NULL,
  type TEXT,
  tag TEXT,
  description JSONB DEFAULT '[]'::jsonb,
  skills JSONB DEFAULT '[]'::jsonb,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS feedbacks (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT DEFAULT 'Guest Visitor',
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS and public policies:
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY IF NOT EXISTS "Public read projects" ON projects FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public all projects" ON projects FOR ALL USING (true);

ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY IF NOT EXISTS "Public read experiences" ON experiences FOR SELECT USING (true);
CREATE POLICY IF NOT EXISTS "Public all experiences" ON experiences FOR ALL USING (true);

ALTER TABLE feedbacks ENABLE ROW LEVEL SECURITY;
CREATE POLICY IF NOT EXISTS "Public all feedbacks" ON feedbacks FOR ALL USING (true);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY IF NOT EXISTS "Public all contact_messages" ON contact_messages FOR ALL USING (true);
`;
