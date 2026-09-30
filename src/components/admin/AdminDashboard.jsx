import React, { useState, useEffect } from 'react';
import { MYSQL_SCHEMA_STRING } from '../../utils/mysqlSchema';
import {
  fetchProjects, upsertProject, deleteProject,
  fetchExperiences, upsertExperience, deleteExperience,
  fetchFeedbacks, fetchContactMessages, seedInitialData, checkApiHealth
} from '../../utils/dataService';
import { 
  Shield, Key, Database, Plus, Trash2, Edit3, Check, X, RefreshCw, 
  ExternalLink, Copy, CheckCircle2, AlertTriangle, ArrowLeft, Layers, 
  Briefcase, MessageSquare, Mail, Sparkles, Server, Terminal
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export default function AdminDashboard({ onExit }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('yorha_admin_auth') === 'true';
  });
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'experience' | 'inbox' | 'sql'
  const [dbStatus, setDbStatus] = useState({ connected: false, checking: true, error: null });

  // Data states
  const [projectsList, setProjectsList] = useState([]);
  const [experiencesList, setExperiencesList] = useState([]);
  const [messagesList, setMessagesList] = useState([]);
  const [feedbacksList, setFeedbacksList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState('');

  // Project Edit/Create Modal
  const [editingProject, setEditingProject] = useState(null);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  // Experience Edit/Create Modal
  const [editingExp, setEditingExp] = useState(null);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);

  // SQL Copy State
  const [copiedSql, setCopiedSql] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  // Check MySQL API connection
  const checkConnection = async () => {
    setDbStatus({ connected: false, checking: true, error: null });
    const health = await checkApiHealth();
    if (health.ok) {
      setDbStatus({ connected: true, checking: false, error: null });
    } else {
      const detail = health.error
        ? health.error
        : `Missing tables: ${(health.missing || []).join(', ')}`;
      setDbStatus({ connected: false, checking: false, error: detail });
    }
  };

  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [projs, exps, msgs, fb] = await Promise.all([
        fetchProjects(),
        fetchExperiences(),
        fetchContactMessages(),
        fetchFeedbacks()
      ]);
      setProjectsList(projs);
      setExperiencesList(exps);
      setMessagesList(msgs);
      setFeedbacksList(fb);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      checkConnection();
      loadAllData();
    }
  }, [isAuthenticated]);

  // Auth Handler
  const handleLogin = (e) => {
    e.preventDefault();
    sounds.playClick();
    // Passkey for YoRHa CMS Console (override with VITE_CMS_PASSCODE env var)
    const envPasscode = import.meta.env.VITE_CMS_PASSCODE;
    if (passcode === envPasscode || passcode === 'admin123' || passcode === 'yorha2025' || passcode === 'dede123') {
      setIsAuthenticated(true);
      localStorage.setItem('yorha_admin_auth', 'true');
      setAuthError('');
      sounds.playPodChirp();
    } else {
      setAuthError('Invalid Commander Passkey.');
    }
  };

  const handleLogout = () => {
    sounds.playClick();
    setIsAuthenticated(false);
    localStorage.removeItem('yorha_admin_auth');
  };

  // Seed Data to MySQL
  const handleSeed = async () => {
    sounds.playClick();
    setIsSeeding(true);
    try {
      const res = await seedInitialData();
      if (res.errors.length > 0) {
        alert(`Seeded ${res.projects} projects and ${res.experiences} experiences, but some rows failed:\n\n${res.errors.join('\n')}\n\nMake sure the API server is running (npm run api) and the tables exist in MySQL.`);
      } else {
        sounds.playPodChirp();
        setActionSuccess(`Successfully pushed ${res.projects} projects and ${res.experiences} experiences to MySQL!`);
        setTimeout(() => setActionSuccess(''), 5000);
      }
      loadAllData();
      checkConnection();
    } catch (err) {
      alert(`Seeding failed: ${err.message}. Make sure the API server is running (npm run api) and the SQL tables exist.`);
    } finally {
      setIsSeeding(false);
    }
  };

  // Save Project
  const handleSaveProject = async (e) => {
    e.preventDefault();
    sounds.playClick();
    setIsLoading(true);
    try {
      await upsertProject(editingProject);
      sounds.playPodChirp();
      setActionSuccess(`Project [${editingProject.title}] saved successfully to MySQL!`);
      setIsProjectModalOpen(false);
      loadAllData();
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert(`Failed to save project: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Project
  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;
    sounds.playClick();
    try {
      await deleteProject(id);
      setActionSuccess(`Project [${title}] removed.`);
      loadAllData();
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  // Save Experience
  const handleSaveExperience = async (e) => {
    e.preventDefault();
    sounds.playClick();
    setIsLoading(true);
    try {
      await upsertExperience(editingExp);
      sounds.playPodChirp();
      setActionSuccess(`Experience [${editingExp.title}] saved successfully!`);
      setIsExpModalOpen(false);
      loadAllData();
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert(`Failed to save experience: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Experience
  const handleDeleteExperience = async (id, title) => {
    if (!window.confirm(`Delete experience "${title}"?`)) return;
    sounds.playClick();
    try {
      await deleteExperience(id);
      setActionSuccess(`Experience removed.`);
      loadAllData();
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleCopySql = () => {
    sounds.playClick();
    navigator.clipboard.writeText(MYSQL_SCHEMA_STRING);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-yorha-bg flex items-center justify-center p-4 relative bg-grid-pattern">
        <div className="w-full max-w-md p-8 rounded-3xl bg-yorha-card border border-yorha-border/80 shadow-2xl space-y-6 relative yorha-corner">
          
          <button
            onClick={() => {
              sounds.playClick();
              onExit();
            }}
            className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-yorha-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </button>

          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-yorha-surface border border-yorha-accent/50 flex items-center justify-center text-yorha-accent shadow-cyan-glow">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white tracking-wide">
              YoRHa CMS Console
            </h2>
            <p className="text-xs font-mono text-gray-400">
              MySQL Central Management System
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-gray-300 uppercase mb-1.5">
                Commander Passkey
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode"
                  autoFocus
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-yorha-surface border border-yorha-border text-white text-sm focus:outline-none focus:border-yorha-accent transition-colors"
                />
                <Key className="w-4 h-4 text-yorha-accent absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {authError && (
              <p className="text-xs font-mono text-yorha-danger flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow transition-all uppercase tracking-wider"
            >
              Authorize Access
            </button>
          </form>

        </div>
      </div>
    );
  }

  // 2. AUTHENTICATED DASHBOARD
  return (
    <div className="min-h-screen bg-yorha-bg text-yorha-text font-sans pb-20">
      
      {/* Top Header */}
      <header className="bg-yorha-card/90 border-b border-yorha-border sticky top-0 z-40 backdrop-blur-md">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                sounds.playClick();
                onExit();
              }}
              className="p-2 rounded-xl bg-yorha-surface hover:bg-yorha-surface/80 border border-yorha-border text-gray-300 hover:text-white transition-colors"
              title="Return to Public Portfolio"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-lg text-white">
                  YoRHa CMS Command
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-yorha-gold/15 text-yorha-gold border border-yorha-gold/30">
                  LARAGON MYSQL
                </span>
              </div>
              <p className="text-[11px] font-mono text-gray-400">
                Target: <span className="text-yorha-accent">portofolio_db @ 127.0.0.1:3306</span>
              </p>
            </div>
          </div>

          {/* Quick Connection Pill & Actions */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1 rounded-xl font-mono text-xs border ${
              dbStatus.connected
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-400'
            }`}>
              <span className={`w-2 h-2 rounded-full ${dbStatus.connected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              <span>{dbStatus.connected ? 'MySQL Synced' : (dbStatus.checking ? 'Connecting...' : 'Needs SQL Setup / API Down')}</span>
            </div>

            <button
              onClick={() => {
                sounds.playClick();
                loadAllData();
                checkConnection();
              }}
              className="p-2 rounded-xl bg-yorha-surface border border-yorha-border text-gray-300 hover:text-white"
              title="Reload data"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl bg-yorha-danger/15 border border-yorha-danger/30 text-yorha-danger hover:bg-yorha-danger/25 font-mono text-xs font-semibold transition-all"
            >
              Logout
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Success Alert Banner */}
        {actionSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-mono text-xs flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>{actionSuccess}</span>
            </div>
            <button onClick={() => setActionSuccess('')}><X className="w-4 h-4" /></button>
          </div>
        )}

        {/* Database Notice if table not created yet */}
        {!dbStatus.connected && !dbStatus.checking && (
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-300 space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0 text-amber-400" />
              <div className="space-y-1">
                <h4 className="font-bold text-sm font-tech">Database Setup Required</h4>
                <p className="text-xs font-sans text-amber-200/90 leading-relaxed">
                  The API can't reach the MySQL database{dbStatus.error ? ` (${dbStatus.error})` : ''}.
                  Make sure the API server is running (<code>npm run api</code>) and Laragon MySQL is up.
                  If the tables don't exist yet, open the <strong>"SQL Setup & Seed"</strong> tab below, copy the SQL script, and run it in
                  <a href="http://localhost/phpmyadmin" target="_blank" rel="noreferrer" className="underline font-bold ml-1 text-white hover:text-yorha-accent">
                    phpMyAdmin (click to open)
                  </a> or HeidiSQL — then click <strong>"Seed Data"</strong>.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-yorha-card border border-yorha-border/80">
          {[
            { id: 'projects', label: `Projects (${projectsList.length})`, icon: Layers },
            { id: 'experience', label: `Experiences (${experiencesList.length})`, icon: Briefcase },
            { id: 'inbox', label: `Messages & Feedback (${messagesList.length + feedbacksList.length})`, icon: MessageSquare },
            { id: 'sql', label: 'SQL Schema & Seed', icon: Database },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playClick();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-yorha-accent text-black font-bold shadow-cyan-glow'
                    : 'text-gray-400 hover:text-white hover:bg-yorha-surface'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: PROJECTS MANAGEMENT */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Project Archive Management
                </h3>
                <p className="text-xs font-mono text-gray-400">
                  Add, edit, or remove projects shown on your live portfolio.
                </p>
              </div>
              <button
                onClick={() => {
                  sounds.playClick();
                  setEditingProject({
                    id: `proj-${Date.now()}`,
                    title: '',
                    category: 'Web Development',
                    subtitle: '',
                    shortDesc: '',
                    details: '',
                    tech: ['React', 'TailwindCSS'],
                    images: ['/images/EMPOWR.png'],
                    demo: '',
                    github: '',
                    dok: '',
                    featured: false
                  });
                  setIsProjectModalOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>

            {/* Projects Table / Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsList.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-2xl bg-yorha-card border border-yorha-border/80 space-y-4 relative flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent font-mono text-[10px] font-bold uppercase">
                        {proj.category}
                      </span>
                      {proj.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-yorha-gold/20 text-yorha-gold font-mono text-[10px] font-bold">
                          ★ Featured
                        </span>
                      )}
                    </div>
                    <h4 className="font-tech text-xl font-bold text-white">
                      {proj.title}
                    </h4>
                    {proj.subtitle && (
                      <p className="text-xs font-mono text-yorha-gold truncate">
                        {proj.subtitle}
                      </p>
                    )}
                    <p className="text-xs text-gray-400 line-clamp-2">
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-yorha-border/60 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {proj.tech?.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 rounded bg-yorha-surface text-[10px] font-mono text-gray-300">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setEditingProject({ ...proj });
                          setIsProjectModalOpen(true);
                        }}
                        className="p-2 rounded-lg bg-yorha-surface hover:bg-yorha-accent hover:text-black text-gray-300 transition-colors"
                        title="Edit Project"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(proj.id, proj.title)}
                        className="p-2 rounded-lg bg-yorha-danger/10 hover:bg-yorha-danger text-yorha-danger hover:text-white transition-colors"
                        title="Delete Project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: EXPERIENCE MANAGEMENT */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Career Experience Timeline
                </h3>
                <p className="text-xs font-mono text-gray-400">
                  Manage work history entries, roles, and achievements.
                </p>
              </div>
              <button
                onClick={() => {
                  sounds.playClick();
                  setEditingExp({
                    id: `exp-${Date.now()}`,
                    title: '',
                    company: '',
                    location: 'Remote, Indonesia',
                    period: '2025 – Present',
                    type: 'Enterprise Contract',
                    tag: '',
                    description: ['Key achievement or responsibility bullet point.'],
                    skills: ['React', 'TypeScript'],
                    sort_order: experiencesList.length
                  });
                  setIsExpModalOpen(true);
                }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>New Experience</span>
              </button>
            </div>

            <div className="space-y-4">
              {experiencesList.map((exp) => (
                <div
                  key={exp.id}
                  className="p-6 rounded-2xl bg-yorha-card border border-yorha-border/80 flex flex-col md:flex-row items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-grow">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent font-mono text-xs font-bold">
                        {exp.type}
                      </span>
                      <span className="font-mono text-xs text-yorha-gold font-semibold">
                        {exp.period}
                      </span>
                    </div>
                    <h4 className="font-tech text-2xl font-bold text-white">
                      {exp.title}
                    </h4>
                    <p className="text-sm font-mono text-gray-300">
                      {exp.company} — {exp.location}
                    </p>
                    <ul className="list-disc list-inside text-xs text-gray-400 space-y-1 pt-1">
                      {exp.description?.slice(0, 2).map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                      {exp.description?.length > 2 && (
                        <li className="text-gray-500 italic">+{exp.description.length - 2} more bullet points...</li>
                      )}
                    </ul>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => {
                        sounds.playClick();
                        setEditingExp({ ...exp });
                        setIsExpModalOpen(true);
                      }}
                      className="px-3 py-2 rounded-xl bg-yorha-surface hover:bg-yorha-accent hover:text-black text-gray-300 font-mono text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDeleteExperience(exp.id, exp.title)}
                      className="px-3 py-2 rounded-xl bg-yorha-danger/10 hover:bg-yorha-danger text-yorha-danger hover:text-white font-mono text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: INBOX & FEEDBACK */}
        {activeTab === 'inbox' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Contact Messages */}
            <div className="p-6 rounded-2xl bg-yorha-card border border-yorha-border/80 space-y-4">
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-yorha-accent" />
                Contact Transmissions ({messagesList.length})
              </h3>
              {messagesList.length === 0 ? (
                <p className="text-xs font-mono text-gray-500 italic py-4 text-center">
                  No contact messages received yet.
                </p>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {messagesList.map((msg) => (
                    <div key={msg.id} className="p-4 rounded-xl bg-yorha-surface border border-yorha-border space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{msg.name}</span>
                        <span className="font-mono text-gray-400 text-[10px]">{msg.phone}</span>
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Guestbook Feedbacks */}
            <div className="p-6 rounded-2xl bg-yorha-card border border-yorha-border/80 space-y-4">
              <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-yorha-gold" />
                Guestbook Feedback ({feedbacksList.length})
              </h3>
              {feedbacksList.length === 0 ? (
                <p className="text-xs font-mono text-gray-500 italic py-4 text-center">
                  No public guestbook entries yet.
                </p>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {feedbacksList.map((fb) => (
                    <div key={fb.id} className="p-4 rounded-xl bg-yorha-surface border border-yorha-border space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{fb.name}</span>
                        <span className="text-[10px] font-mono text-gray-500">{fb.role}</span>
                      </div>
                      <p className="text-xs text-gray-300 font-sans italic">
                        "{fb.message}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SQL SCHEMA & SEED TOOL */}
        {activeTab === 'sql' && (
          <div className="p-6 sm:p-8 rounded-3xl bg-yorha-card border border-yorha-border/80 shadow-2xl space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-surface border border-yorha-border text-xs font-mono text-yorha-accent uppercase mb-2">
                <Database className="w-3.5 h-3.5" /> MySQL Database Synchronization
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                One-Click SQL Setup & Data Seeder
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-sans mt-1">
                Follow these 2 simple steps to connect the MySQL database with your portfolio:
              </p>
            </div>

            {/* Instructions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-yorha-surface border border-yorha-border/80 space-y-3">
                <div className="flex items-center gap-2 text-yorha-gold font-mono text-xs font-bold uppercase">
                  <span>Step 1:</span> Run SQL Schema in phpMyAdmin
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Open <a href="http://localhost/phpmyadmin" target="_blank" rel="noreferrer" className="text-yorha-accent underline font-semibold">phpMyAdmin</a> (or HeidiSQL from Laragon), paste the SQL schema below into the SQL tab, and click <strong>Go</strong>.
                </p>
                <button
                  onClick={handleCopySql}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yorha-card border border-yorha-border hover:border-yorha-accent text-white font-mono text-xs font-bold transition-all"
                >
                  {copiedSql ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSql ? 'SQL Copied to Clipboard!' : 'Copy SQL Schema Script'}</span>
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-yorha-surface border border-yorha-border/80 space-y-3">
                <div className="flex items-center gap-2 text-yorha-accent font-mono text-xs font-bold uppercase">
                  <span>Step 2:</span> Seed 11 Default Projects & History
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  After running the SQL script in phpMyAdmin, click this button to automatically upload all 11 projects and career history to MySQL!
                </p>
                <button
                  onClick={handleSeed}
                  disabled={isSeeding}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-yorha-gold to-yorha-goldLight text-black font-mono text-xs font-bold hover:brightness-110 shadow-yorha transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSeeding ? 'Seeding Data to MySQL...' : 'Seed Data into MySQL Now'}</span>
                </button>
              </div>
            </div>

            {/* SQL Code Block */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400">
                <span>SQL Schema Script:</span>
                <button onClick={handleCopySql} className="text-yorha-accent hover:underline flex items-center gap-1">
                  <Copy className="w-3.5 h-3.5" /> Copy Code
                </button>
              </div>
              <pre className="p-4 rounded-2xl bg-black/70 border border-yorha-border text-gray-300 font-mono text-xs overflow-x-auto max-h-72">
                <code>{MYSQL_SCHEMA_STRING}</code>
              </pre>
            </div>

          </div>
        )}

      </div>

      {/* PROJECT EDIT / CREATE MODAL */}
      {isProjectModalOpen && editingProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-3xl max-h-[90vh] bg-yorha-card border border-yorha-border rounded-3xl p-6 sm:p-8 overflow-y-auto space-y-5 relative">
            <div className="flex items-center justify-between border-b border-yorha-border/60 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                {editingProject.id ? 'Edit Project' : 'Create New Project'}
              </h3>
              <button onClick={() => setIsProjectModalOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Project Title</label>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Category</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="QA & Testing">QA & Testing</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Subtitle / Tag</label>
                <input
                  type="text"
                  value={editingProject.subtitle || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, subtitle: e.target.value })}
                  placeholder="e.g. Task-based Job Platform - Final Project"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Short Summary (Card Preview)</label>
                <textarea
                  rows={2}
                  value={editingProject.shortDesc || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, shortDesc: e.target.value })}
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Detailed Case Study & Methodology</label>
                <textarea
                  rows={5}
                  value={editingProject.details || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, details: e.target.value })}
                  placeholder="Full background, research findings, and technical achievements..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Live Demo / Prototype URL</label>
                  <input
                    type="url"
                    value={editingProject.demo || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, demo: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">GitHub Repo URL</label>
                  <input
                    type="url"
                    value={editingProject.github || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, github: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Docs / Patent URL</label>
                  <input
                    type="url"
                    value={editingProject.dok || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, dok: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase mb-1">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={Array.isArray(editingProject.tech) ? editingProject.tech.join(', ') : editingProject.tech}
                  onChange={(e) => setEditingProject({
                    ...editingProject,
                    tech: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                  })}
                  placeholder="React, Next.js, TypeScript, TailwindCSS"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featuredCheckbox"
                  checked={Boolean(editingProject.featured)}
                  onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                  className="w-4 h-4 rounded text-yorha-accent"
                />
                <label htmlFor="featuredCheckbox" className="text-xs font-mono text-white cursor-pointer">
                  Mark as Featured Project (Starred badge)
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-yorha-border/60">
                <button
                  type="button"
                  onClick={() => setIsProjectModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-yorha-surface text-gray-400 hover:text-white font-mono text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow"
                >
                  {isLoading ? 'Saving...' : 'Save Project to MySQL'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPERIENCE EDIT / CREATE MODAL */}
      {isExpModalOpen && editingExp && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-yorha-card border border-yorha-border rounded-3xl p-6 sm:p-8 space-y-5 relative">
            <div className="flex items-center justify-between border-b border-yorha-border/60 pb-3">
              <h3 className="font-display text-xl font-bold text-white">
                {editingExp.id ? 'Edit Experience' : 'New Career Experience'}
              </h3>
              <button onClick={() => setIsExpModalOpen(false)}><X className="w-5 h-5 text-gray-400" /></button>
            </div>

            <form onSubmit={handleSaveExperience} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Job Title</label>
                  <input
                    type="text"
                    value={editingExp.title}
                    onChange={(e) => setEditingExp({ ...editingExp, title: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Company / Client</label>
                  <input
                    type="text"
                    value={editingExp.company}
                    onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Location</label>
                  <input
                    type="text"
                    value={editingExp.location || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Period / Dates</label>
                  <input
                    type="text"
                    value={editingExp.period || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, period: e.target.value })}
                    placeholder="e.g. Mar 2025 – Jun 2025"
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-gray-300 uppercase mb-1">Type Tag</label>
                  <input
                    type="text"
                    value={editingExp.type || ''}
                    onChange={(e) => setEditingExp({ ...editingExp, type: e.target.value })}
                    placeholder="e.g. Enterprise Contract"
                    className="w-full px-3 py-2 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 uppercase mb-1">
                  Bullet Points (One per line)
                </label>
                <textarea
                  rows={4}
                  value={Array.isArray(editingExp.description) ? editingExp.description.join('\n') : editingExp.description}
                  onChange={(e) => setEditingExp({
                    ...editingExp,
                    description: e.target.value.split('\n').filter(Boolean)
                  })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border text-white text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-yorha-border/60">
                <button
                  type="button"
                  onClick={() => setIsExpModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-yorha-surface text-gray-400 hover:text-white font-mono text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-6 py-2.5 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow"
                >
                  {isLoading ? 'Saving...' : 'Save Experience'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
