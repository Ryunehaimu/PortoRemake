import React, { useState, useEffect } from 'react';
import { projects as defaultProjects } from '../data/portfolioData';
import { fetchProjects } from '../utils/dataService';
import ProjectModal from './ProjectModal';
import { Layers, ArrowUpRight, Star, RefreshCw } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function ProjectsSection({ onPodSpeak }) {
  const [projectsList, setProjectsList] = useState(defaultProjects);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await fetchProjects();
      if (data && data.length > 0) {
        setProjectsList(data);
      }
    } catch (err) {
      console.warn('Using default projects data');
    }
  };

  const categories = [
    'All',
    'QA & Testing',
    'Web Development',
    'UI/UX Design',
    'AI & Machine Learning'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projectsList
    : projectsList.filter((p) => p.category === selectedCategory);

  const handleOpenProject = (project) => {
    sounds.playClick();
    setActiveModalProject(project);
    if (onPodSpeak) {
      onPodSpeak(`Opening File: [${project.title}] — Category: ${project.category}. Inspecting documentation and telemetry.`);
    }
  };

  return (
    <section id="projects" className="py-24 bg-yorha-surface/30 relative border-t border-yorha-border/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-yorha-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-card border border-yorha-border text-xs font-mono text-yorha-accent uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            Engineering & Design Archive
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Featured Projects & Case Studies
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            Explore {projectsList.length} projects spanning automated QA test suites, enterprise front-ends, and UI/UX design systems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                sounds.playClick();
                setSelectedCategory(category);
              }}
              onMouseEnter={() => sounds.playHover()}
              className={`px-4 py-2 rounded-2xl font-mono text-xs font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-yorha-accent text-black font-bold shadow-cyan-glow scale-105'
                  : 'bg-yorha-card/80 border border-yorha-border/70 text-gray-300 hover:text-white hover:bg-yorha-surface'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const previewImage = project.images && project.images.length > 0
              ? project.images[0]
              : '/images/EMPOWR.png';

            return (
              <div
                key={project.id}
                onClick={() => handleOpenProject(project)}
                onMouseEnter={() => sounds.playHover()}
                className="group rounded-3xl bg-yorha-card/85 hover:bg-yorha-card border border-yorha-border/80 hover:border-yorha-accent/60 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-cyan-glow flex flex-col cursor-pointer hover:-translate-y-1 relative yorha-corner"
              >
                {/* Thumbnail Preview */}
                <div className="relative w-full h-48 sm:h-52 bg-black/40 overflow-hidden border-b border-yorha-border/50">
                  <img
                    src={previewImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/EMPOWR.png';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-yorha-card via-transparent to-transparent opacity-70" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-yorha-bg/90 backdrop-blur-md border border-yorha-border text-[11px] font-mono font-bold text-yorha-accent">
                      {project.category}
                    </span>
                  </div>

                  {/* Featured Star */}
                  {project.featured && (
                    <div className="absolute top-3 right-3">
                      <span className="p-1.5 rounded-full bg-yorha-gold/90 text-black shadow-md flex items-center justify-center" title="Featured Project">
                        <Star className="w-3.5 h-3.5 fill-black" />
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-tech text-2xl font-bold text-white group-hover:text-yorha-accent transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <div className="p-2 rounded-xl bg-yorha-surface border border-yorha-border text-gray-400 group-hover:text-yorha-accent group-hover:border-yorha-accent transition-all shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {project.subtitle && (
                    <p className="text-xs font-mono text-yorha-gold font-semibold">
                      {project.subtitle}
                    </p>
                  )}

                  <p className="text-gray-400 text-xs sm:text-sm font-sans leading-relaxed line-clamp-3 flex-grow">
                    {project.shortDesc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-yorha-border/40">
                    {project.tech?.slice(0, 4).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-lg bg-yorha-surface text-[11px] font-mono text-gray-300 border border-yorha-border/60"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech?.length > 4 && (
                      <span className="px-2 py-0.5 rounded-lg bg-yorha-surface text-[11px] font-mono text-gray-500">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Project Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
