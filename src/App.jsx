import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminDashboard from './components/admin/AdminDashboard';
import GlobalRobotStage from './components/3d/GlobalRobotStage';
import { podReports } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [modelType, setModelType] = useState('rocky_glb');
  const [podMessage, setPodMessage] = useState(podReports[0].text);
  const [showCms, setShowCms] = useState(() => {
    return window.location.pathname.startsWith('/admin') || window.location.hash === '#admin';
  });

  // Listen to url hash changes for #admin
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#admin') {
        setShowCms(true);
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Section Observer to automatically update active nav and Pod reports as user scrolls
  useEffect(() => {
    if (showCms) return;

    const handleScroll = () => {
      const sections = ['hero', 'skills', 'experience', 'projects', 'contact'];
      const scrollPos = window.scrollY + 250;

      for (let sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            if (activeSection !== sectionId) {
              setActiveSection(sectionId);
              // Trigger contextual Pod message
              const report = podReports.find((r) => r.id === sectionId);
              if (report) {
                setPodMessage(report.text);
              }
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, showCms]);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const report = podReports.find((r) => r.id === sectionId);
    if (report) {
      setPodMessage(report.text);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePodSpeak = (text) => {
    setPodMessage(text);
  };

  // If in CMS mode, render the Admin Dashboard
  if (showCms) {
    return (
      <div className="min-h-screen bg-yorha-bg text-yorha-text font-sans">
        <div className="fixed inset-0 scanline-overlay z-50 pointer-events-none opacity-30" />
        <AdminDashboard onExit={() => {
          window.history.replaceState(null, '', '/');
          setShowCms(false);
        }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yorha-bg text-yorha-text font-sans selection:bg-yorha-accent selection:text-black relative">
      {/* Subtle CRT Scanline overlay effect */}
      <div className="fixed inset-0 scanline-overlay z-40 pointer-events-none opacity-40" />

      {/* Navigation */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Full-Viewport Seamless Floating 3D Robot/Pod Companion */}
      <GlobalRobotStage
        activeSection={activeSection}
        onPodSpeak={handlePodSpeak}
        podMessage={podMessage}
        modelType={modelType}
        setModelType={setModelType}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection
          onNavigate={handleNavigate}
          onPodSpeak={handlePodSpeak}
          podMessage={podMessage}
          modelType={modelType}
        />
        <SkillsSection onPodSpeak={handlePodSpeak} podMessage={podMessage} />
        <ExperienceSection onPodSpeak={handlePodSpeak} podMessage={podMessage} />
        <ProjectsSection onPodSpeak={handlePodSpeak} podMessage={podMessage} />
        <ContactSection onPodSpeak={handlePodSpeak} podMessage={podMessage} />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
