import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroMarquee from './components/HeroMarquee';
import Hero from './components/Hero';
import ShowcaseCarousel from './components/ShowcaseCarousel';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { portfolioData } from './data/portfolioData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [modalProject, setModalProject] = useState(null);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const handleSelectProject = (id) => {
    const p = portfolioData.projects.find((proj) => proj.id === id);
    if (p) setModalProject(p);
  };

  return (
    <div className="bg-[#01010D] text-white min-h-screen relative overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Preloader Welcome Animation */}
      <Preloader />

      {/* Floating Pill Glass Navbar */}
      <Navbar />

      {/* Scroll-driven specialty marquee */}
      <HeroMarquee />

      {/* Intro and interactive workspace */}
      <Hero />

      {/* Featured project gallery */}
      <ShowcaseCarousel onSelectProject={handleSelectProject} />

      {/* 4. About Me with 3D Tilt Card & Metrics */}
      <About />

      {/* Career timeline */}
      <Experience />

      {/* Project cards */}
      <Projects />

      {/* Skills */}
      <Skills />

      {/* 8. Floating Obsidian Footer on Off-White Canvas */}
      <Footer />

      {/* Interactive Project Detail Modal */}
      {modalProject && (
        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
        />
      )}
    </div>
  );
}
