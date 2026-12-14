import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = sectionRef.current.querySelectorAll('.exp-item');

      items.forEach((item, idx) => {
        const dot = item.querySelector('.exp-dot');
        const content = item.querySelector('.exp-content');

        gsap.fromTo(
          item,
          { opacity: 0, y: 120, scale: 0.9 },
          {
            opacity: 1,
            y: 0,
            scale: 1 - idx * 0.02,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              end: 'top 40%',
              scrub: 1
            }
          }
        );

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.5, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: { trigger: item, start: 'top 80%', scrub: 1 }
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content.children,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                end: 'top 50%',
                scrub: 1
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden py-24 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-2 gap-16">
        {/* Left: Sticky Title Block */}
        <div className="lg:sticky lg:top-24 h-fit">
          <span className="px-4 py-2 rounded-full border border-[#232329] bg-white/[0.015] text-[#B8ADFF] text-sm font-mono uppercase tracking-widest inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#8B7CF6]" />
            <span className="text-[#B8ADFF]">✦ EXPERIENCE</span>
          </span>
          <h2 className="text-5xl sm:text-6xl font-bold text-white mt-8 tracking-tight">
            CAREER &amp; HIGHLIGHTS
          </h2>
          <p className="text-[#A1A1AA] text-xl mt-6 max-w-md leading-relaxed">
            Building AI systems, scalable apps and creative digital products.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#8B7CF6] to-[#232329]" />
          <div className="space-y-10">
            {portfolioData.experience.map((item, idx) => (
              <div key={idx} className="exp-item relative flex gap-8">
                <div className="relative z-20">
                  <div className="w-4 h-4 bg-[#8B7CF6] rounded-full mt-12 exp-dot" />
                </div>
                <div className="exp-content flex-1 rounded-[28px] border border-[#232329] bg-white/[0.015] backdrop-blur-xl p-8 hover:border-[#2E2E35] hover:bg-white/[0.025] transition-all">
                  <div className="grid md:grid-cols-[120px_1fr] gap-6">
                    <div className="text-4xl font-bold text-white font-mono">
                      {item.year}
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        {item.role}
                      </h3>
                      <p className="text-[#A1A1AA] mt-4 leading-relaxed">
                        {item.desc}
                      </p>
                      <div className="mt-4 text-[#B8ADFF] font-medium font-mono text-sm">
                        {item.stack}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}