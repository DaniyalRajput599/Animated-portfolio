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
      <div className="relative w-full max-w-4xl bg-[#090e24] border border-cyan-400/30 rounded-2xl shadow-2xl shadow-cyan-950/50 overflow-hidden z-10 my-8 animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        {/* Modal Top Header Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#060a1a]/90 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl font-bold text-cyan-400">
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
            className="p-2 rounded-full border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex flex-col gap-6">
          {/* Visual Preview Banner */}
          <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-white/10 shadow-lg relative bg-black/40">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 font-mono text-xs text-cyan-300">
              {project.tagline}
            </div>
          </div>

          {/* Description & Overview */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-cyan-400 font-semibold">
              Project Overview &amp; Objective
            </h4>
            <p className="text-slate-200 text-base md:text-lg leading-relaxed">
              {project.desc}
            </p>
          </div>

          {/* Key Features List */}
          {project.features && (
            <div className="flex flex-col gap-3 pt-2">
              <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Architecture Highlights &amp; Capabilities</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-3.5 rounded-xl border border-white/5 bg-white/[0.02] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Performance & Impact Metrics */}
          {project.metrics && (
            <div className="p-5 rounded-xl border border-white/10 bg-[#040714] flex flex-wrap items-center justify-around gap-4">
              {Object.entries(project.metrics).map(([key, val], mIdx) => (
                <div key={mIdx} className="flex flex-col items-center">
                  <span className="font-display font-bold text-2xl text-cyan-400">
                    {val}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    {key.replace(/([A-Z])/g, ' $1')}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Pills */}
          <div className="flex flex-col gap-2">
            <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400">
              Technologies Utilized
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, tIdx) => (
                <span
                  key={tIdx}
                  className="px-3 py-1 rounded-full text-xs font-mono border border-cyan-400/20 bg-cyan-950/30 text-cyan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <a
                href={project.liveUrl}
                onClick={(e) => { e.preventDefault(); alert(`Live interactive preview for ${project.title} is embedded in this showcase!`); }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-cyan-300 transition-colors shadow-lg shadow-cyan-400/20"
              >
                <span>Live Showcase</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={project.githubUrl}
                onClick={(e) => { e.preventDefault(); alert(`Source repository for ${project.title} is available in developer showcase archives.`); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-white text-white font-medium text-xs uppercase tracking-wider transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-mono uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
