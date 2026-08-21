import React, { useState } from 'react';
import { engineeringSkills, techStack } from '../data/portfolioData';
import { FileCheck, Palette, Code2, CheckCircle, Wrench, Cpu, Layers, Sparkles } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function SkillsSection({ onPodSpeak, podMessage }) {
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
    <section id="skills" className="py-24 bg-yorha-surface/30 relative border-t border-yorha-border/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-yorha-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-card border border-yorha-border text-xs font-mono text-yorha-gold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            Capabilities & Architecture
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Engineering Capabilities & Stack
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-sans max-w-2xl">
            End-to-end expertise spanning the entire SDLC with specialized mastery in Quality Assurance, front-end architecture, and UI/UX design.
          </p>
        </div>

        {/* 2-Column Alternating Layout: Open 3D Space on LEFT (No Box), Content on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT COLUMN: Open Space for Floating 3D Companion (No Box) */}
          <div className="hidden lg:block lg:col-span-5 min-h-[420px] pointer-events-none" />

          {/* RIGHT COLUMN: SDLC Engineering Mastery & Technology Stack */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* 1. SDLC Engineering Cards */}
            <div className="space-y-4">
              <h3 className="font-tech text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yorha-accent" />
                Core Engineering Disciplines
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    className="p-5 rounded-2xl bg-yorha-card/85 hover:bg-yorha-card border border-yorha-border/75 hover:border-yorha-accent/60 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-cyan-glow relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2.5 rounded-xl bg-yorha-surface border border-yorha-border group-hover:border-yorha-accent/40 transition-colors">
                        {getSkillIcon(skill.icon)}
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                        skill.level === 'Expert'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-blue-500/20 text-blue-400 border border-blue-500/40'
                      }`}>
                        {skill.level}
                      </span>
                    </div>

                    <h4 className="font-tech text-lg font-bold text-white group-hover:text-yorha-accent transition-colors mb-1.5">
                      {skill.name}
                    </h4>
                    <p className="text-gray-400 text-xs leading-relaxed mb-4 font-sans line-clamp-2">
                      {skill.description}
                    </p>

                    <div className="space-y-1 mt-auto pt-2 border-t border-yorha-border/40">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-gray-400">Mastery</span>
                        <span className="text-yorha-accent font-bold">{skill.proficiency} / 5.0</span>
                      </div>
                      <div className="w-full h-1.5 bg-yorha-surface rounded-full overflow-hidden border border-yorha-border/50">
                        <div
                          className="h-full bg-gradient-to-r from-yorha-gold to-yorha-accent rounded-full transition-all duration-500"
                          style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Technology Stack Showcase */}
            <div className="rounded-3xl bg-yorha-card/80 border border-yorha-border/80 p-6 sm:p-7 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Technology Stack & Tooling
                  </h3>
                  <p className="text-gray-400 text-xs font-mono mt-0.5">
                    Filter technologies by architectural domain.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-yorha-surface border border-yorha-border">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        sounds.playClick();
                        setActiveCategory(cat);
                      }}
                      className={`px-2.5 py-1 rounded-xl font-mono text-xs font-semibold transition-all ${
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
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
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
                    className="p-3 rounded-xl bg-yorha-surface/70 hover:bg-yorha-surface border border-yorha-border hover:border-yorha-accent/60 transition-all duration-200 flex flex-col items-center text-center group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-yorha-bg/80 border border-yorha-border group-hover:border-yorha-accent/40 flex items-center justify-center p-2 mb-2 transition-colors">
                      <img
                        src={tech.iconUrl}
                        alt={tech.name}
                        className="w-full h-full object-contain filter group-hover:scale-110 transition-transform"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                    <span className="font-tech text-xs font-bold text-white group-hover:text-yorha-accent transition-colors">
                      {tech.name}
                    </span>
                    <span className="text-[9px] font-mono text-gray-400">
                      {tech.category}
                    </span>
                    <span className="mt-1.5 text-[8px] font-mono font-semibold px-2 py-0.5 rounded-full bg-yorha-bg text-yorha-gold border border-yorha-gold/30">
                      {tech.level}
                    </span>
                  </div>
                ))}
              </div>

              {/* Marquee Ticker */}
              <div className="pt-4 border-t border-yorha-border/40 overflow-hidden relative">
                <div className="flex gap-6 whitespace-nowrap animate-marquee">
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

        </div>

      </div>
    </section>
  );
}
