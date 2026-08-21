import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import RobotScene from './3d/RobotScene';
import PodDialogHUD from './3d/PodDialogHUD';
import { MapPin, ArrowRight, FileText, Send, Sparkles, ShieldCheck, Terminal, Award } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

export default function HeroSection({ onNavigate, onPodSpeak, podMessage }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for roles
  useEffect(() => {
    const currentRole = personalInfo.titles[roleIndex];
    const typingSpeed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedRole(currentRole.substring(0, displayedRole.length + 1));
        if (displayedRole.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedRole(currentRole.substring(0, displayedRole.length - 1));
        if (displayedRole.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % personalInfo.titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center bg-grid-pattern">
      {/* Background radial ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-yorha-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-yorha-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Identity & Bio */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* YoRHa System Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yorha-card/80 border border-yorha-border/80 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-mono text-xs text-yorha-accent font-semibold tracking-wider uppercase">
                Status: Available for Full-Time & Freelance
              </span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="font-mono text-base sm:text-lg text-yorha-gold flex items-center gap-2">
                <Terminal className="w-4 h-4 text-yorha-gold" />
                <span>Greetings, I am</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                {personalInfo.name}
              </h1>
            </div>

            {/* Dynamic Animated Role */}
            <div className="h-10 sm:h-12 flex items-center font-tech text-2xl sm:text-3xl text-yorha-accent font-bold tracking-wide">
              <span>{displayedRole}</span>
              <span className="w-2.5 h-7 ml-1 bg-yorha-accent animate-pulse" />
            </div>

            {/* Location */}
            <div className="flex items-center text-sm font-mono text-gray-400 gap-2">
              <MapPin className="w-4 h-4 text-yorha-accent shrink-0" />
              <span>{personalInfo.location}</span>
            </div>

            {/* Summary Bio */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              {personalInfo.bio}
            </p>

            {/* Quick Action CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('projects');
                }}
                onMouseEnter={() => sounds.playHover()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-yorha-accent text-black font-mono text-sm font-bold hover:brightness-110 shadow-cyan-glow transition-all"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  onNavigate('experience');
                }}
                onMouseEnter={() => sounds.playHover()}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-yorha-surface border border-yorha-border hover:border-yorha-accent text-gray-200 hover:text-white font-mono text-sm font-semibold transition-all"
              >
                <span>Experience</span>
              </button>

              <a
                href={personalInfo.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                onMouseEnter={() => sounds.playHover()}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30 hover:border-emerald-400 font-mono text-sm font-semibold transition-all"
              >
                <Send className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-yorha-border/60">
              {personalInfo.stats.map((stat, index) => (
                <div
                  key={index}
                  className="p-3 rounded-xl bg-yorha-card/60 border border-yorha-border/50 text-center"
                >
                  <p className="font-display text-lg sm:text-xl font-bold text-white text-glow-cyan">
                    {stat.value}
                  </p>
                  <p className="text-[10px] font-mono text-gray-400 mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT COLUMN: 3D Robot Viewport & Pod Dialog HUD */}
          <div className="lg:col-span-6 space-y-4">
            {/* 3D Canvas Stage */}
            <RobotScene onPodSpeak={onPodSpeak} currentReport={podMessage} />

            {/* Pod Dialog HUD */}
            <PodDialogHUD
              message={podMessage}
              onTriggerPrompt={(text) => onPodSpeak(text)}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
