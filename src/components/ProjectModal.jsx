import React, { useState, useEffect } from 'react';
import { X, ExternalLink, FileText, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sounds } from '../utils/soundEffects';

export default function ProjectModal({ project, onClose }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    // Disable body scroll when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  if (!project) return null;

  const images = project.images && project.images.length > 0 ? project.images : [];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    sounds.playClick();
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    sounds.playClick();
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] bg-yorha-card border border-yorha-border rounded-3xl shadow-2xl overflow-y-auto relative text-left yorha-corner"
      >
        {/* Close Button */}
        <button
          onClick={() => {
            sounds.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-yorha-surface/80 border border-yorha-border text-gray-300 hover:text-white hover:border-yorha-accent transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Media / Image Gallery */}
        {images.length > 0 && (
          <div className="relative w-full h-64 sm:h-80 md:h-96 bg-black/60 overflow-hidden border-b border-yorha-border/60">
            <img
              src={images[activeImageIndex]}
              alt={project.title}
              className="w-full h-full object-contain sm:object-cover"
              onError={(e) => {
                e.target.src = '/images/EMPOWR.png';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-yorha-card via-transparent to-transparent opacity-80" />

            {/* Gallery Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 border border-yorha-border text-white hover:border-yorha-accent"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 border border-yorha-border text-white hover:border-yorha-accent"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Thumbnails indicator */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        sounds.playClick();
                        setActiveImageIndex(i);
                      }}
                      className={`h-2 rounded-full transition-all ${
                        activeImageIndex === i
                          ? 'w-6 bg-yorha-accent shadow-cyan-glow'
                          : 'w-2 bg-gray-500 hover:bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Category & Title */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-yorha-accent/10 border border-yorha-accent/30 text-yorha-accent font-mono text-xs font-bold uppercase">
                {project.category}
              </span>
              {project.subtitle && (
                <span className="text-xs font-mono text-gray-400">
                  {project.subtitle}
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {project.title}
            </h2>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-yorha-accent text-black font-mono text-xs font-bold hover:brightness-110 shadow-cyan-glow transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo / Prototype</span>
              </a>
            )}

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yorha-surface border border-yorha-border hover:border-yorha-accent text-white font-mono text-xs font-semibold transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}

            {project.dok && (
              <a
                href={project.dok}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sounds.playClick()}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yorha-gold/15 border border-yorha-gold/40 hover:bg-yorha-gold/25 text-yorha-gold font-mono text-xs font-semibold transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Patent / Docs Archive</span>
              </a>
            )}
          </div>

          {/* Detailed Description */}
          <div className="bg-yorha-surface/60 p-5 rounded-2xl border border-yorha-border/60">
            <h4 className="font-mono text-xs text-yorha-gold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Project Overview & Methodology
            </h4>
            <div className="text-gray-300 text-sm sm:text-base leading-relaxed whitespace-pre-line font-sans">
              {project.details || project.shortDesc}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-mono text-xs text-gray-400 uppercase tracking-wider mb-3">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-xl bg-yorha-surface text-xs font-mono text-gray-200 border border-yorha-border hover:border-yorha-accent transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
