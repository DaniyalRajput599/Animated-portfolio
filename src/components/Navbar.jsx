import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';

const logoUrl = `${import.meta.env.BASE_URL}images/crowned-rd-shield-monogram.png`;
const logoStyle = {
  filter: 'invert(1)',
  mixBlendMode: 'screen'
};

const navigation = [
  { id: 'services', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'connect', label: 'Contact' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('services');

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  const renderLinks = (mobile = false) =>
    navigation.map(({ id, label }) => {
      const isActive = activeSection === id;
      const baseClass = mobile
        ? 'flex items-center justify-between rounded-full border px-4 py-3 text-sm font-semibold transition-colors'
        : 'rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors';
      const activeClass = isActive
        ? 'liquid-glass-active text-white'
        : 'border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white';

      return (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => handleNavigation(id)}
          aria-current={isActive ? 'page' : undefined}
          className={`${baseClass} ${activeClass}`}
        >
          <span>{label}</span>
          {mobile && <ArrowUpRight className="h-4 w-4 text-cyan-300" />}
        </a>
      );
    });

  return (
    <header className="fixed inset-x-0 top-3 z-[100] px-3 sm:top-5 sm:px-6">
      <div className="relative mx-auto max-w-7xl">
        <div className="liquid-glass-surface flex items-center justify-between rounded-full p-2 md:hidden">
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cyan-300/30 bg-[#0b1830]">
              <img src={logoUrl} alt={`${portfolioData.personal.name} logo`} style={logoStyle} className="h-full w-full object-contain" />
            </span>
            <span className="truncate text-sm font-bold tracking-wide text-white">
              {portfolioData.personal.firstName} {portfolioData.personal.lastName}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition hover:bg-white/[0.14] hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <nav
          aria-label="Main navigation"
          className="liquid-glass-surface mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 md:flex"
        >
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            aria-label={`${portfolioData.personal.name} home`}
            className="mr-1 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-cyan-300/30 bg-[#0b1830] p-1 transition hover:scale-105"
          >
            <img src={logoUrl} alt="" style={logoStyle} className="h-full w-full object-contain" />
          </a>
          <span aria-hidden="true" className="mr-1 h-6 w-px bg-white/15" />
          {renderLinks()}
        </nav>

        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="liquid-glass-surface absolute inset-x-0 top-[calc(100%+0.65rem)] mx-auto flex max-w-[calc(100vw-1.5rem)] flex-col gap-1.5 rounded-[1.75rem] p-3 md:hidden"
          >
            {renderLinks(true)}
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-indigo-400 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-950 transition hover:brightness-110"
            >
              <FileDown className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
