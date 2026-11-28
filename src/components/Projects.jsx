import React, { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = sectionRef.current.querySelectorAll('.work-stack-card');

      cards.forEach((card) => {
        const textContent = card.querySelector('.text-content');

        if (textContent) {
          gsap.fromTo(
            textContent,
            { y: 60, opacity: 0, filter: 'blur(10px)' },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: { trigger: card, start: 'top 70%' }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="bg-[#050816] pt-28 sm:pt-36 pb-36 sm:pb-48">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <h1 className="text-center text-white text-5xl sm:text-6xl md:text-7xl font-black mb-20 tracking-tight">
          WORK
        </h1>

        <div className="flex flex-col gap-24">
          {portfolioData.projects.map((project) => (
            <div
              key={project.id}
              className="work-stack-card relative w-full max-w-[1100px] mx-auto overflow-hidden rounded-[28px] shadow-[0_50px_120px_rgba(0,0,0,0.6)]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 border border-white/20 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />

              <div className="text-content relative z-10 flex h-[60vh] md:h-[70vh] lg:h-[80vh] flex-col justify-end px-6 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16 text-white">
                <span className="text-sm sm:text-base text-[#818cf8] font-semibold mb-3 font-mono">
                  {project.tagline}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                  {project.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm sm:text-base text-white/80 leading-7">
                  {project.desc}
                </p>
                <div>
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="mt-6 inline-flex rounded-full bg-indigo-600 px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition hover:bg-indigo-500 shadow-lg shadow-indigo-600/30"
                  >
                    View Project →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
