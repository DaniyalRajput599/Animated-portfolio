import React, { useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import gsap from 'gsap';

export default function About() {
  const photoCardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const card = photoCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((mouseY - centerY) / centerY) * -12;
    const rotY = ((mouseX - centerX) / centerX) * 12;

    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      scale: 1.03,
      transformPerspective: 1000,
      transformOrigin: 'center',
      duration: 0.4,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    if (photoCardRef.current) {
      gsap.to(photoCardRef.current, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out'
      });
    }
  };

  return (
    <div id="about" className="bg-[#01010D]">
      <div className="min-h-screen flex flex-col gap-10 lg:flex-row items-center justify-center px-4 sm:px-8 md:px-12 py-20 text-white overflow-hidden max-w-7xl mx-auto">
        {/* Left: 3D Interactive Tilt Photo Card */}
        <div
          ref={photoCardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-md aspect-[9/12] rounded-[24px] overflow-hidden flex-shrink-0 border border-white/20 shadow-[0_20px_60px_rgba(0,0,0,0.5)] cursor-pointer mx-auto"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={portfolioData.personal.avatar}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: About Me Text & Stat Cards */}
        <div className="w-full max-w-3xl space-y-6 sm:space-y-8 text-center lg:text-left">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            {portfolioData.about.heading}
          </h1>

          <div className="space-y-4 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-white/80">
            {portfolioData.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          {/* Responsive Stat Cards (Gc) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            {portfolioData.about.stats.map((stat, idx) => (
              <div
                key={idx}
                onMouseEnter={(e) =>
                  gsap.to(e.currentTarget, {
                    scale: 1.04,
                    backgroundColor: 'rgba(0, 187, 255, 0.2)',
                    duration: 0.3
                  })
                }
                onMouseLeave={(e) =>
                  gsap.to(e.currentTarget, {
                    scale: 1,
                    backgroundColor: 'rgba(123, 0, 255, 0.1)',
                    duration: 0.3
                  })
                }
                className="stat-card p-6 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(123, 0, 255, 0.1)',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}
              >
                <div className="text-4xl sm:text-5xl font-extrabold text-white">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-2 font-mono uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Skills Strip Below About */}
          <div className="mt-8 flex flex-wrap gap-2.5 sm:gap-4 justify-center lg:justify-start text-xs font-mono font-bold">
            {portfolioData.about.skillsPills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-white/5 border border-white/10"
                style={{ color: skill.color }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
