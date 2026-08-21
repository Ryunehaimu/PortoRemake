import React, { useState } from 'react';
import { engineeringSkills, techStack } from '../data/portfolioData';
import { FileCheck, Palette, Code2, CheckCircle, Wrench, Cpu, Layers, Star } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function SkillsSection({ onPodSpeak }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const getSkillIcon = (iconName) => {
    switch (iconName) {
      case 'FileCheck': return <FileCheck className="w-6 h-6 text-yorha-gold" />;
      case 'Palette': return <Palette className="w-6 h-6 text-pink-400" />;
      case 'Code2': return <Code2 className="w-6 h-6 text-yorha-accent" />;
      case 'CheckCircle': return <CheckCircle className="w-6 h-6 text-emerald-400" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-amber-400" />;
      default: return <Cpu className="w-6 h-6 text-yorha-accent" />;
    }
  };

  const categories = ['All', 'Frontend', 'Backend', 'QA & Testing', 'Design', 'Database'];

  const filteredTech = activeCategory === 'All'
    ? techStack
    : techStack.filter((item) => item.category.includes(activeCategory));

  return (
    <section id="skills" className="py-24 bg-yorha-surface/40 relative border-t border-yorha-border/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-card border border-yorha-border text-xs font-mono text-yorha-gold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            Capabilities & Architecture
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Engineering Capabilities
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            End-to-end expertise spanning the entire Software Development Life Cycle (SDLC) with specialized mastery in Quality Assurance and UI/UX design.
          </p>
        </div>

        {/* 1. SDLC Engineering Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {engineeringSkills.map((skill) => (
            <div
              key={skill.id}
              onClick={() => {
                sounds.playClick();
                if (onPodSpeak) {
                  onPodSpeak(`Skill Analysis: [${skill.name}] rated at ${skill.level} tier (${skill.proficiency}/5). ${skill.description}`);
                }
              }}
              onMouseEnter={() => sounds.playHover()}
              className="p-6 rounded-2xl bg-yorha-card/80 hover:bg-yorha-card border border-yorha-border/70 hover:border-yorha-accent/60 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-cyan-glow relative overflow-hidden"
            >
              {/* Top Row */}
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-yorha-surface border border-yorha-border group-hover:border-yorha-accent/40 transition-colors">
                  {getSkillIcon(skill.icon)}
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
                  skill.level === 'Expert'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-sm'
                    : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                }`}>
                  {skill.level}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-tech text-xl font-bold text-white group-hover:text-yorha-accent transition-colors mb-2">
                {skill.name}
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                {skill.description}
              </p>

              {/* Proficiency Bar */}
              <div className="space-y-1.5 mt-auto pt-2 border-t border-yorha-border/40">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-gray-400">Mastery Level</span>
                  <span className="text-yorha-accent font-bold">{skill.proficiency} / 5.0</span>
                </div>
                <div className="w-full h-2 bg-yorha-surface rounded-full overflow-hidden border border-yorha-border/50">
                  <div
                    className="h-full bg-gradient-to-r from-yorha-gold to-yorha-accent rounded-full transition-all duration-500"
                    style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 2. Technology Stack Showcase */}
        <div className="rounded-3xl bg-yorha-card/60 border border-yorha-border/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Technology Stack & Tooling
              </h3>
              <p className="text-gray-400 text-xs sm:text-sm font-mono mt-1">
                Modern toolsets used daily for frontend, backend, automation, and design.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-yorha-surface border border-yorha-border">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    sounds.playClick();
                    setActiveCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? 'bg-yorha-accent text-black font-bold shadow-cyan-glow'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {filteredTech.map((tech, idx) => (
              <div
                key={idx}
                onClick={() => {
                  sounds.playClick();
                  if (onPodSpeak) {
                    onPodSpeak(`Tech Module: ${tech.name} (${tech.category}) - Proficiency tier: ${tech.level}.`);
                  }
                }}
                onMouseEnter={() => sounds.playHover()}
                className="p-4 rounded-xl bg-yorha-surface/60 hover:bg-yorha-surface border border-yorha-border hover:border-yorha-accent/60 transition-all duration-200 flex flex-col items-center text-center group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-yorha-bg/80 border border-yorha-border group-hover:border-yorha-accent/40 flex items-center justify-center p-2.5 mb-2.5 transition-colors">
                  <img
                    src={tech.iconUrl}
                    alt={tech.name}
                    className="w-full h-full object-contain filter group-hover:scale-110 transition-transform"
                    onError={(e) => {
                      // Fallback if SVG fails to load
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
                <span className="font-tech text-sm font-bold text-white group-hover:text-yorha-accent transition-colors">
                  {tech.name}
                </span>
                <span className="text-[10px] font-mono text-gray-400 mt-0.5">
                  {tech.category}
                </span>
                <span className="mt-2 text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full bg-yorha-bg text-yorha-gold border border-yorha-gold/30">
                  {tech.level}
                </span>
              </div>
            ))}
          </div>

          {/* Marquee Ticker */}
          <div className="mt-10 pt-6 border-t border-yorha-border/40 overflow-hidden relative">
            <div className="flex gap-8 whitespace-nowrap animate-marquee">
              {[...techStack, ...techStack].map((tech, i) => (
                <div key={i} className="inline-flex items-center gap-2 font-mono text-xs text-gray-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-yorha-accent" />
                  <span className="text-gray-200 font-semibold">{tech.name}</span>
                  <span className="text-gray-500">[{tech.category}]</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
