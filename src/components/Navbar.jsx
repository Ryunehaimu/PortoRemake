import React, { useState, useEffect } from 'react';
import { Bot, FileText, Menu, X, Shield, ExternalLink, SlidersHorizontal, Settings } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';
import { sounds } from '../utils/soundEffects';

export default function Navbar({ activeSection, onNavigate, onOpenCms }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Overview' },
    { id: 'skills', label: 'Skills & Tech' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    sounds.playClick();
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-yorha-bg/90 backdrop-blur-md border-b border-yorha-border/80 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Crest */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yorha-card to-yorha-surface border border-yorha-border group-hover:border-yorha-accent flex items-center justify-center text-yorha-accent transition-all duration-300 shadow-yorha group-hover:shadow-cyan-glow">
            <Bot className="w-6 h-6 transform group-hover:rotate-12 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-base sm:text-lg tracking-wider text-white group-hover:text-yorha-accent transition-colors">
                DEDE RAHMAT
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent">
                POD-042
              </span>
            </div>
            <p className="text-[11px] font-mono text-gray-400 hidden sm:block">
              Software Engineer // QA Tester
            </p>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-2xl bg-yorha-card/70 border border-yorha-border/60 backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              onMouseEnter={() => sounds.playHover()}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 ${
                activeSection === link.id
                  ? 'bg-yorha-accent text-black font-bold shadow-cyan-glow'
                  : 'text-gray-300 hover:text-white hover:bg-yorha-surface/60'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {/* CMS Button */}
          <button
            onClick={() => {
              sounds.playClick();
              if (onOpenCms) onOpenCms();
            }}
            onMouseEnter={() => sounds.playHover()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-yorha-surface/80 hover:bg-yorha-surface border border-yorha-border hover:border-yorha-accent/60 text-gray-300 hover:text-yorha-accent font-mono text-xs font-semibold transition-all"
            title="Open Supabase CMS Dashboard"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>CMS</span>
          </button>

          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sounds.playHover()}
            className="p-2.5 rounded-xl bg-yorha-card border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
            title="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sounds.playHover()}
            className="p-2.5 rounded-xl bg-yorha-card border border-yorha-border text-gray-300 hover:text-yorha-accent hover:border-yorha-accent transition-all"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={personalInfo.socials.cv}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sounds.playClick()}
            onMouseEnter={() => sounds.playHover()}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-yorha-gold to-yorha-goldLight text-black font-mono text-xs font-bold hover:brightness-110 shadow-yorha transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            Download CV
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              if (onOpenCms) onOpenCms();
            }}
            className="p-2 rounded-xl bg-yorha-surface border border-yorha-border text-yorha-accent text-xs font-mono"
          >
            CMS
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 rounded-xl bg-yorha-card border border-yorha-border text-yorha-accent focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-yorha-bg/95 backdrop-blur-xl border-b border-yorha-border px-6 py-6 space-y-4 animate-fadeIn">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left py-2.5 px-4 rounded-xl font-mono text-sm font-semibold transition-all ${
                  activeSection === link.id
                    ? 'bg-yorha-accent text-black font-bold'
                    : 'text-gray-300 hover:bg-yorha-surface'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="pt-4 border-t border-yorha-border/60 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-yorha-surface text-gray-300"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-yorha-surface text-gray-300"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
            <a
              href={personalInfo.socials.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-yorha-gold text-black font-mono text-xs font-bold"
            >
              <FileText className="w-3.5 h-3.5" />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
