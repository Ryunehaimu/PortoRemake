import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Bot, Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { sounds } from '../utils/soundEffects';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-yorha-surface/80 border-t border-yorha-border relative py-12">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-yorha-border/60">
          
          {/* Brand */}
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-yorha-card border border-yorha-border flex items-center justify-center text-yorha-accent">
                <Bot className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-white tracking-wider">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs font-mono text-gray-400 max-w-sm">
              Software Engineer & QA Automation Tester. Rebuilding digital experiences with precision engineering and human empathy.
            </p>
          </div>

          {/* Nav quick links */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-gray-300">
            {['hero', 'skills', 'experience', 'projects', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => {
                  sounds.playClick();
                  onNavigate(id);
                }}
                className="hover:text-yorha-accent uppercase transition-colors"
              >
                {id}
              </button>
            ))}
          </div>

          {/* Socials & Scroll to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-yorha-card border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-yorha-card border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personalInfo.socials.email}`}
              className="p-2.5 rounded-xl bg-yorha-card border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              title="Scroll to Top"
              className="p-2.5 rounded-xl bg-yorha-accent text-black hover:brightness-110 shadow-cyan-glow transition-all ml-2"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-gray-400">
          <p>© {new Date().getFullYear()} Dede Rahmat Fitriansyah (Ryunehaimu). All rights reserved.</p>
          <div className="flex items-center gap-2 text-gray-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>YoRHa Pod 042 Operational • System Telemetry Active</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
