import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function ShowcaseCarousel({ onSelectProject }) {
  const row1 = [...portfolioData.projects, ...portfolioData.projects];
  const reversedProjects = [...portfolioData.projects].reverse();
  const row2 = [...reversedProjects, ...reversedProjects];

  const renderProject = (project, idx) => (
    <button
      type="button"
      key={`${project.id}-${idx}`}
      onClick={() => onSelectProject && onSelectProject(project.id)}
      aria-label={`View ${project.title} project details`}
      className="relative w-[75vw] sm:w-[50vw] md:w-[35vw] lg:w-[28vw] shrink-0 group cursor-pointer text-left"
    >
      <span className="absolute -inset-2 rounded-2xl border border-[#232329] opacity-40 transition group-hover:border-[#2E2E35]" />
      <span className="relative block rounded-2xl border border-[#232329] bg-white/[0.015] shadow-xl overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-[180px] sm:h-[240px] md:h-[300px] object-cover group-hover:scale-[1.03] transition duration-500"
        />
      </span>
    </button>
  );

  return (
    <section className="py-14 sm:py-20 overflow-hidden flex flex-col gap-8 sm:gap-14" aria-label="Featured projects">
      <div className="overflow-hidden w-full">
        <div className="track scroll-left">
          {row1.map(renderProject)}
        </div>
      </div>
      <div className="overflow-hidden w-full">
        <div className="track scroll-right">
          {row2.map(renderProject)}
        </div>
      </div>
    </section>
  );
}