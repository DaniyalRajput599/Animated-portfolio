import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const pills = sectionRef.current.querySelectorAll('.skill-pill');

      pills.forEach((pill) => {
        gsap.fromTo(
          pill,
          { opacity: 0, y: 80, scale: 0.7 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: pill, start: 'top 85%' }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="min-h-screen bg-[#050816] px-6 py-24 text-white text-center"
    >
      <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-black mb-20 tracking-tight">
        MY SKILLS
      </h1>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-6 sm:grid-cols-4">
        {portfolioData.skills.map((skill, idx) => (
          <div
            key={idx}
            onMouseEnter={(e) =>
              gsap.to(e.currentTarget, {
                scale: 1.1,
                boxShadow: '0 0 30px rgba(99,102,241,0.6)',
                duration: 0.3
              })
            }
            onMouseLeave={(e) =>
              gsap.to(e.currentTarget, {
                scale: 1,
                boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
                duration: 0.3
              })
            }
            className="skill-pill group flex h-[120px] min-h-[120px] items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-slate-900 to-slate-950 px-4 text-sm font-bold shadow-[0_10px_40px_rgba(0,0,0,0.4)] transition-transform duration-300 cursor-pointer"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
