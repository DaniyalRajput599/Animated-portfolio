import React, { useState, useEffect } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShowcaseCarousel from './components/ShowcaseCarousel';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Footer from './components/Footer';
import PortfolioFooter from './components/PortfolioFooter';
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
    <div className="relative isolate min-h-screen overflow-x-clip bg-[#09090B] text-[#FAFAFA] selection:bg-violet-500/30 selection:text-[#B8ADFF]">
      <div className="site-background" aria-hidden="true">
  {/* Ek ek shine karne wale stars */}
  <span className="shine-star" style={{ top: '12%', left: '18%', animationDelay: '0s' }} />
  <span className="shine-star" style={{ top: '28%', left: '72%', animationDelay: '1.4s' }} />
  <span className="shine-star" style={{ top: '45%', left: '38%', animationDelay: '2.8s' }} />
  <span className="shine-star" style={{ top: '60%', left: '85%', animationDelay: '0.7s' }} />
  <span className="shine-star" style={{ top: '75%', left: '12%', animationDelay: '3.6s' }} />
  <span className="shine-star" style={{ top: '18%', left: '55%', animationDelay: '4.3s' }} />
  <span className="shine-star" style={{ top: '85%', left: '62%', animationDelay: '2.1s' }} />
  <span className="shine-star" style={{ top: '38%', left: '8%', animationDelay: '5s' }} />

  {/* Tootte hue taare — 7 jagah se */}
  <span className="shooting-star" style={{ top: '8%', left: '85%', animationDelay: '0s', animationDuration: '8s' }} />
  <span className="shooting-star" style={{ top: '20%', left: '65%', animationDelay: '2.5s', animationDuration: '9s' }} />
  <span className="shooting-star" style={{ top: '5%', left: '45%', animationDelay: '4.8s', animationDuration: '7.5s' }} />
  <span className="shooting-star" style={{ top: '35%', left: '95%', animationDelay: '6.2s', animationDuration: '10s' }} />
  <span className="shooting-star" style={{ top: '50%', left: '75%', animationDelay: '1.6s', animationDuration: '8.5s' }} />
  <span className="shooting-star" style={{ top: '15%', left: '30%', animationDelay: '7.4s', animationDuration: '9.5s' }} />
  <span className="shooting-star" style={{ top: '65%', left: '90%', animationDelay: '3.9s', animationDuration: '11s' }} />
</div>
      <div className="relative z-10">
        {/* Preloader Welcome Animation */}
        <Preloader />

        {/* Floating Pill Glass Navbar */}
        <Navbar />

        {/* Intro and hanging workspace card */}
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

        {/* Portfolio footer */}
        <PortfolioFooter />

        {/* Interactive Project Detail Modal */}
        {modalProject && (
          <ProjectModal
            project={modalProject}
            onClose={() => setModalProject(null)}
          />
        )}
      </div>
    </div>
  );
}
