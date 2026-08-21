import React, { useState, useEffect } from 'react';
import { experiences as defaultExperiences } from '../data/portfolioData';
import { fetchExperiences } from '../utils/dataService';
import { Briefcase, Calendar, MapPin, CheckCircle2, Building } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function ExperienceSection({ onPodSpeak }) {
  const [experiencesList, setExperiencesList] = useState(defaultExperiences);

  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    try {
      const data = await fetchExperiences();
      if (data && data.length > 0) {
        setExperiencesList(data);
      }
    } catch {
      console.warn('Using fallback experiences');
    }
  };

  return (
    <section id="experience" className="py-24 bg-yorha-bg relative border-t border-yorha-border/60">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-yorha-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-yorha-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yorha-card border border-yorha-border text-xs font-mono text-yorha-accent uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            Career History & Deployments
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Professional Experience
          </h2>
          <p className="text-gray-400 text-sm sm:text-base font-sans">
            A track record of high-impact contributions in enterprise banking front-ends, aerospace audit systems, and QA testing.
          </p>
        </div>

        {/* Full-Width Centered Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical central cyber spine line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yorha-accent via-yorha-gold to-yorha-border transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiencesList.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Center Node Icon */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-yorha-surface border-2 border-yorha-accent text-yorha-accent z-20 shadow-cyan-glow">
                    <Building className="w-4 h-4" />
                  </div>

                  {/* Spacer for one side */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Content Card */}
                  <div
                    className={`pl-12 md:pl-0 w-full md:w-1/2 ${
                      isEven ? 'md:pr-10 text-left' : 'md:pl-10 text-left'
                    }`}
                  >
                    <div
                      onClick={() => {
                        sounds.playClick();
                        if (onPodSpeak) {
                          onPodSpeak(`Experience Record: ${exp.title} at ${exp.company} (${exp.period}). Role focused on ${exp.tag}.`);
                        }
                      }}
                      onMouseEnter={() => sounds.playHover()}
                      className="p-6 rounded-2xl bg-yorha-card/85 hover:bg-yorha-card border border-yorha-border/80 hover:border-yorha-accent/60 transition-all duration-300 shadow-xl hover:shadow-cyan-glow group cursor-pointer relative overflow-hidden"
                    >
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent font-mono text-xs font-bold">
                          {exp.type}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs font-mono text-yorha-gold">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Job Title & Company */}
                      <h3 className="font-tech text-2xl font-bold text-white group-hover:text-yorha-accent transition-colors">
                        {exp.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm font-mono text-gray-300 mt-1 mb-4">
                        <span className="text-yorha-gold font-semibold">{exp.company}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-gray-400 text-xs">
                          <MapPin className="w-3 h-3 text-yorha-accent" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Bulleted Achievements */}
                      <ul className="space-y-2 mb-5">
                        {exp.description?.map((item, bulletIdx) => (
                          <li key={bulletIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-yorha-accent shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-yorha-border/40">
                        {exp.skills?.map((skill, sIdx) => (
                          <span
                            key={sIdx}
                            className="px-2 py-0.5 rounded-md bg-yorha-surface text-[11px] font-mono text-gray-300 border border-yorha-border/60"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
