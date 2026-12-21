import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Menu, X, ArrowUpRight, FileDown } from 'lucide-react';

const logoUrl = `${import.meta.env.BASE_URL}images/dm-logo.svg`;

const navigation = [
  { id: 'services', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Portfolio' },
  { id: 'connect', label: 'Contact' }
];

/* ---------- Liquid glass: real refraction via SVG displacement map ---------- */
let glassId = 0;

function makeDisplacementMap(width, height) {
  const w = Math.max(2, Math.round(width));
  const h = Math.max(2, Math.round(height));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const bevel = Math.min(26, h / 2);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ex = Math.min(x, w - 1 - x);
      const ey = Math.min(y, h - 1 - y);
      const fx = Math.exp(-ex / bevel) * (x < w / 2 ? -1 : 1);
      const fy = Math.exp(-ey / bevel) * (y < h / 2 ? -1 : 1);
      const i = (y * w + x) * 4;
      img.data[i] = 128 + 120 * fx;     // R = x displacement
      img.data[i + 1] = 128 + 120 * fy; // G = y displacement
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function GlassSurface({ as: Tag = 'div', className = '', children, ...props }) {
  const ref = useRef(null);
  const [filterId] = useState(() => `liquid-glass-${++glassId}`);
  const [mapUrl, setMapUrl] = useState(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 4 && r.height > 4) {
        setSize({ w: r.width, h: r.height });
        setMapUrl(makeDisplacementMap(r.width, r.height));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const supportsRefraction =
    typeof CSS !== 'undefined' && CSS.supports('backdrop-filter', 'url(#x)');
  const backdrop =
    supportsRefraction && mapUrl
      ? `url(#${filterId}) blur(1.5px) saturate(170%) brightness(1.1)`
      : 'blur(16px) saturate(170%) brightness(1.1)';

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            {mapUrl && (
              <feImage href={mapUrl} width={size.w} height={size.h} result="map" />
            )}
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="30"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <Tag
        ref={ref}
        className={`liquid-glass ${className}`}
        style={{ backdropFilter: backdrop, WebkitBackdropFilter: backdrop }}
        {...props}
      >
        {children}
      </Tag>
    </>
  );
}

const glassStyles = `
.liquid-glass{
  position:relative;
  background:linear-gradient(135deg,rgba(255,255,255,.10),rgba(255,255,255,.03) 45%,rgba(139,124,246,.08));
  border:1px solid rgba(255,255,255,.20);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.45),
    inset 0 -1px 0 rgba(255,255,255,.10),
    inset 1px 0 0 rgba(255,255,255,.14),
    inset -1px 0 0 rgba(255,255,255,.14),
    0 12px 36px rgba(0,0,0,.38);
  isolation:isolate;
}
.liquid-glass::before{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 42%);
}
.liquid-glass::after{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  box-shadow:inset 0 0 18px rgba(255,255,255,.10);
}
.liquid-glass > *{position:relative;z-index:1}
.liquid-glass:active{transform:scale(.985)}
@keyframes liquid-menu-in{
  from{opacity:0;transform:translateY(-10px) scale(.96)}
  to{opacity:1;transform:translateY(0) scale(1)}
}
.liquid-menu{animation:liquid-menu-in .32s cubic-bezier(.22,1.4,.36,1)}
@media (prefers-reduced-motion: reduce){
  .liquid-menu{animation:none}
  .liquid-glass:active{transform:none}
}
`;

/* --------------------------------- Navbar --------------------------------- */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('services');
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > lastY + 4 && !mobileOpen);
      if (y < lastY - 4 || y <= 140) setHidden(false);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  const renderLinks = (mobile = false) =>
    navigation.map(({ id, label }) => {
      const isActive = activeSection === id;
      const baseClass = mobile
        ? 'flex items-center justify-between rounded-full border px-4 py-3 text-sm font-semibold transition-all'
        : 'rounded-full border px-4 py-2.5 text-sm font-semibold transition-all';
      const activeClass = isActive
        ? 'border-white/25 bg-white/[0.14] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]'
        : 'border-transparent text-[#D4D4D8] hover:border-white/15 hover:bg-white/[0.07] hover:text-white';
      return (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => handleNavigation(id)}
          aria-current={isActive ? 'page' : undefined}
          className={`${baseClass} ${activeClass}`}
        >
          <span>{label}</span>
          {mobile && <ArrowUpRight className="h-4 w-4 text-[#B8ADFF]" />}
        </a>
      );
    });

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-3 z-[100] px-3 transition-transform duration-500 sm:top-5 sm:px-6 ${
        hidden ? '-translate-y-[140%]' : 'translate-y-0'
      }`}
    >
      <style>{glassStyles}</style>
      <div className="relative mx-auto max-w-7xl">
        {/* Mobile bar */}
        <GlassSurface className="pointer-events-auto flex items-center justify-between rounded-full p-2 md:hidden">
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.06]">
              <img src={logoUrl} alt={`${portfolioData.personal.name} logo`} className="h-full w-full object-contain" />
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
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition hover:bg-white/[0.12]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </GlassSurface>

        {/* Desktop pill */}
        <GlassSurface
          as="nav"
          aria-label="Main navigation"
          className="pointer-events-auto mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 md:flex"
        >
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            aria-label={`${portfolioData.personal.name} home`}
            className="mr-1 flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-white/[0.06] p-1 transition hover:scale-105"
          >
            <img src={logoUrl} alt="" className="h-full w-full object-contain" />
          </a>
          <span aria-hidden="true" className="mr-1 h-6 w-px bg-white/20" />
          {renderLinks()}
        </GlassSurface>

        {/* Mobile menu */}
        {mobileOpen && (
          <GlassSurface
            as="nav"
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="liquid-menu pointer-events-auto absolute inset-x-0 top-[calc(100%+0.65rem)] mx-auto flex max-w-[calc(100vw-1.5rem)] flex-col gap-1.5 rounded-[1.75rem] p-3 md:hidden"
          >
            {renderLinks(true)}
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#F4F4F5] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#09090B] transition hover:bg-white"
            >
              <FileDown className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </GlassSurface>
        )}
      </div>
    </header>
  );
}