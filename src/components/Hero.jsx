import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FileDown, Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const laptopRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline();
      intro
        .fromTo('.hero-line-inner', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out'
        })
        .fromTo('.hero-para-inner', { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out'
        }, '-=0.35')
        .fromTo('.action-btn', { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out'
        }, '-=0.3');

      // 3D Mouse Tilt on Laptop Card (desktop only)
      const frame = laptopRef.current;
      if (frame && window.innerWidth >= 768) {
        const onMouseMove = (e) => {
          const rect = frame.getBoundingClientRect();
          const normX = (e.clientX - rect.left) / rect.width - 0.5;
          const normY = (e.clientY - rect.top) / rect.height - 0.5;
          gsap.to(frame, {
            rotateY: normX * 18,
            rotateX: -normY * 18,
            scale: 1.05,
            duration: 0.4,
            ease: 'power2.out'
          });
        };
        const onMouseLeave = () => {
          gsap.to(frame, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6, ease: 'power3.out' });
        };
        frame.addEventListener('mousemove', onMouseMove);
        frame.addEventListener('mouseleave', onMouseLeave);

        return () => {
          frame.removeEventListener('mousemove', onMouseMove);
          frame.removeEventListener('mouseleave', onMouseLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen bg-[#020105] text-white flex items-center px-4 sm:px-6 md:px-16 overflow-hidden pt-28 pb-20 md:py-28"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 w-full items-center">
        {/* Left Column: Big Headline & Stagger Lines */}
        <div className="md:col-span-7 space-y-4 sm:space-y-6">
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-cyan-300">
            {portfolioData.personal.title}
          </p>
          <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] md:text-[clamp(3.5rem,7.5vw,7.5rem)] font-black leading-[0.95] tracking-tight uppercase">
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">
                {portfolioData.personal.headlineLine1}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-indigo-300">
                {portfolioData.personal.headlineLine2}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block text-indigo-400">
                {portfolioData.personal.lastName.toUpperCase()}
              </span>
            </span>
          </h1>

          <p className="text-base sm:text-xl md:text-2xl text-slate-400 max-w-lg space-y-1 font-normal leading-relaxed">
            {portfolioData.personal.subheadlineLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden">
                <span className={`hero-para-inner block ${idx === 3 ? 'text-slate-300 font-medium' : ''}`}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 w-full sm:w-auto">
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="action-btn px-6 sm:px-7 py-3 sm:py-3.5 bg-indigo-600 hover:bg-indigo-500 rounded-full text-sm sm:text-base md:text-lg font-bold text-white transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 active:scale-95"
            >
              <FileDown className="w-5 h-5" />
              <span>Download CV</span>
            </a>
            <a
              href="#connect"
              className="action-btn px-6 sm:px-7 py-3 sm:py-3.5 border border-white/10 hover:border-white/30 rounded-full text-sm sm:text-base md:text-lg font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2 text-white active:scale-95"
            >
              <Mail className="w-5 h-5 text-cyan-400" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        {/* Right Column: 3D Mouse Tilt Frame */}
        <div className="md:col-span-5 flex justify-center w-full pt-4 md:pt-0">
          <div
            ref={laptopRef}
            className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[420px] aspect-square rounded-[2rem] overflow-hidden border border-white/10 bg-black shadow-2xl will-change-transform cursor-pointer relative group mx-auto"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <img
              src={portfolioData.personal.workspaceHero}
              alt="workspace"
              className="w-full h-full object-cover scale-105 transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4 sm:p-6">
              <span className="text-[11px] sm:text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
                Interactive 3D Workspace
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
