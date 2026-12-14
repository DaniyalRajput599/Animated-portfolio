import React, { useEffect } from 'react';
import { X, ExternalLink, Code2, CheckCircle2, Sparkles } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-4xl bg-[#101013] border border-[#232329] rounded-2xl overflow-hidden z-10 my-8 animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Modal Top Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-[#232329] bg-[#101013]/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-bold text-[#8B7CF6]">
              {project.id}
            </span>
            <div className="h-4 w-px bg-white/20" />
            <h3 className="font-display font-bold text-lg md:text-xl text-white truncate max-w-md">
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full border border-[#232329] text-[#A1A1AA] hover:border-[#2E2E35] hover:text-white hover:bg-white/[0.04] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex flex-col gap-6">
          {/* Visual Preview Banner */}
          <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#232329] relative bg-white/[0.015]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#101013]/90 backdrop-blur-md border border-[#2E2E35] font-mono text-xs text-[#B8ADFF]">
              {project.tagline}
            </div>
          </div>

          {/* Description & Overview */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#B8ADFF] font-semibold">
              Project Overview &amp; Objective
            </h4>
            <p className="text-[#A1A1AA] text-base md:text-lg leading-relaxed">
              {project.desc}
            </p>
          </div>

          {/* Key Features List */}
          {project.features && (
            <div className="flex flex-col gap-3 pt-2">
              <h4 className="text-xs uppercase font-mono tracking-widest text-[#71717A] font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#8B7CF6]" />
                <span>Architecture Highlights &amp; Capabilities</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3.5 rounded-xl border border-[#232329] bg-white/[0.015] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-[#A1A1AA]">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance & Impact Metrics */}
          {project.metrics && (
            <div className="p-5 rounded-xl border border-[#232329] bg-white/[0.015] flex flex-wrap items-center justify-around gap-4">
              {Object.entries(project.metrics).map(([key, val], mIdx) => (
                <div key={mIdx} className="flex flex-col items-center">
                  <span className="font-display font-bold text-2xl text-[#8B7CF6]">
                    {val}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-[#71717A]">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#71717A]">
              Technologies Utilized
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-full text-xs font-mono border border-[#232329] bg-white/[0.015] text-[#A1A1AA]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-[#232329] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                onClick={(e) => { e.preventDefault(); alert(`Live interactive preview for ${project.title} is embedded in this showcase!`); }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F4F4F5] text-[#09090B] font-bold text-xs uppercase tracking-wider hover:bg-white transition-colors"
              >
                <span>Live Showcase</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={project.githubUrl}
                onClick={(e) => { e.preventDefault(); alert(`Source repository for ${project.title} is available in developer showcase archives.`); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#232329] hover:border-[#2E2E35] text-[#A1A1AA] hover:text-white font-medium text-xs uppercase tracking-wider transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-[#71717A] hover:text-white transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
