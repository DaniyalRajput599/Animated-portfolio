import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Sparkles, Layers, Terminal, ArrowUpRight, User, Briefcase, Menu, X, FileDown } from 'lucide-react';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-0 w-full px-4 sm:px-6 md:px-16 z-[100] transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-2.5 sm:p-3 px-4 sm:px-6 bg-[#040711]/90 border border-white/10 backdrop-blur-xl rounded-full shadow-2xl shadow-black/60">
          {/* Left: Avatar + Name */}
          <a href="#services" className="nav-item flex items-center gap-2.5 sm:gap-3 group">
            <img
              src={portfolioData.personal.avatar}
              alt="avatar"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover border border-cyan-400/40 group-hover:border-cyan-400 transition-colors"
            />
            <div className="leading-none">
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                {portfolioData.personal.firstName}
              </div>
              <div className="text-[9px] sm:text-[10px] text-indigo-400 uppercase tracking-wider font-mono">
                {portfolioData.personal.lastName}
              </div>
            </div>
          </a>

          {/* Center: Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] font-semibold tracking-widest uppercase">
            <a
              href="#services"
              className="nav-item flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>SERVICES</span>
            </a>
            <a
              href="#about"
              className="nav-item flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1"
            >
              <User className="w-3.5 h-3.5 text-indigo-400" />
              <span>ABOUT</span>
            </a>
            <a
              href="#experience"
              className="nav-item flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1"
            >
              <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
              <span>EXPERIENCE</span>
            </a>
            <a
              href="#projects"
              className="nav-item flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1"
            >
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>PROJECTS</span>
            </a>
            <a
              href="#skills"
              className="nav-item flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1"
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>SKILLS</span>
            </a>
          </nav>

          {/* Right: Connect Button & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="#connect"
              className="nav-item flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 bg-white hover:bg-slate-200 text-black rounded-full text-[10px] sm:text-xs font-bold transition shadow-sm active:scale-95"
            >
              <span>CONNECT</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Mobile Menu"
              className="md:hidden p-1.5 rounded-full border border-white/10 text-slate-300 hover:text-white bg-white/5 active:scale-95"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 sm:top-24 z-[99] bg-[#040711]/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6 flex flex-col gap-4 md:hidden shadow-2xl animate-in fade-in slide-in-from-top-3 duration-200">
          <div className="flex flex-col gap-3 text-sm font-semibold tracking-wider uppercase font-mono text-slate-300">
            <a
              href="#services"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>SERVICES</span>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </a>
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>ABOUT</span>
              <User className="w-4 h-4 text-indigo-400" />
            </a>
            <a
              href="#experience"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>EXPERIENCE</span>
              <Briefcase className="w-4 h-4 text-indigo-400" />
            </a>
            <a
              href="#projects"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>PROJECTS</span>
              <Layers className="w-4 h-4 text-indigo-400" />
            </a>
            <a
              href="#skills"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>SKILLS</span>
              <Terminal className="w-4 h-4 text-emerald-400" />
            </a>
            <a
              href="#connect"
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 rounded-xl hover:bg-white/5 hover:text-cyan-400 transition-colors flex items-center justify-between border-l-2 border-transparent hover:border-cyan-400"
            >
              <span>CONNECT</span>
              <ArrowUpRight className="w-4 h-4 text-cyan-400" />
            </a>
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 font-bold text-center text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-cyan-400/20"
            >
              <FileDown className="w-4 h-4" />
              <span>Download CV (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
