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

/* ----- Liquid glass: SDF bevel displacement map (preview technique) ----- */
let glassId = 0;

function roundedRectSDF(x, y, w, h, r) {
  const cx = w / 2, cy = h / 2;
  const qx = Math.abs(x - cx) - (cx - r);
  const qy = Math.abs(y - cy) - (cy - r);
  const ax = Math.max(qx, 0), ay = Math.max(qy, 0);
  return Math.hypot(ax, ay) + Math.min(Math.max(qx, qy), 0) - r;
}

function makeDisplacementMap(width, height, radius) {
  const w = Math.max(2, Math.round(width));
  const h = Math.max(2, Math.round(height));
  const r = Math.min(radius, w / 2, h / 2);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const bevel = Math.min(18, h * 0.42); // thin lens edge, clear centre

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const depth = -roundedRectSDF(x + 0.5, y + 0.5, w, h, r); // inside distance
      let nx = 0, ny = 0, mag = 0;
      if (depth >= 0 && depth < bevel) {
        // surface normal from SDF gradient
        const e = 1;
        const gx = roundedRectSDF(x + e, y, w, h, r) - roundedRectSDF(x - e, y, w, h, r);
        const gy = roundedRectSDF(x, y + e, w, h, r) - roundedRectSDF(x, y - e, w, h, r);
        const len = Math.hypot(gx, gy) || 1;
        nx = gx / len;
        ny = gy / len;
        // cosine lens falloff: strongest at edge, zero at bevel end
        mag = Math.cos((depth / bevel) * (Math.PI / 2));
        mag = mag * mag;
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 + 127 * mag * nx;     // R = x displacement
      img.data[i + 1] = 128 + 127 * mag * ny; // G = y displacement
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function GlassSurface({ as: Tag = 'div', radius = 999, className = '', children, ...props }) {
  const ref = useRef(null);
  const [filterId] = useState(() => `liquid-glass-${++glassId}`);
  const [mapUrl, setMapUrl] = useState(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 4 && rect.height > 4) {
          setSize({ w: rect.width, h: rect.height });
          setMapUrl(makeDisplacementMap(rect.width, rect.height, radius));
        }
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [radius]);

  const supportsRefraction =
    typeof CSS !== 'undefined' && CSS.supports('backdrop-filter', 'url(#x)');
  const backdrop =
    supportsRefraction && mapUrl
      ? `url(#${filterId}) blur(0.6px) saturate(185%) brightness(1.12) contrast(1.05)`
      : 'blur(14px) saturate(185%) brightness(1.12)';

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            {mapUrl && (
              <feImage href={mapUrl} x="0" y="0" width={size.w} height={size.h}
                preserveAspectRatio="none" result="map" />
            )}
            {/* chromatic aberration: R/G/B bend by slightly different amounts */}
            <feDisplacementMap in="SourceGraphic" in2="map" scale="72"
              xChannelSelector="R" yChannelSelector="G" result="dispR" />
            <feColorMatrix in="dispR" type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanR" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="60"
              xChannelSelector="R" yChannelSelector="G" result="dispG" />
            <feColorMatrix in="dispG" type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanG" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="48"
              xChannelSelector="R" yChannelSelector="G" result="dispB" />
            <feColorMatrix in="dispB" type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="chanB" />
            <feBlend in="chanR" in2="chanG" mode="screen" result="rg" />
            <feBlend in="rg" in2="chanB" mode="screen" />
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
  background:linear-gradient(135deg,rgba(255,255,255,.12),rgba(255,255,255,.03) 45%,rgba(139,124,246,.10));
  border:1px solid rgba(255,255,255,.28);
  box-shadow:
    inset 0 1.5px 0 rgba(255,255,255,.65),
    inset 0 -1px 0 rgba(255,255,255,.18),
    inset 1.5px 0 0 rgba(255,255,255,.22),
    inset -1.5px 0 0 rgba(255,255,255,.22),
    inset 0 0 22px rgba(255,255,255,.10),
    0 14px 40px rgba(0,0,0,.42);
  isolation:isolate;
}
.liquid-glass::before{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  background:
    radial-gradient(120% 90% at 50% -30%,rgba(255,255,255,.38),rgba(255,255,255,0) 55%),
    linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0) 45%);
}
.liquid-glass::after{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  box-shadow:inset 0 -10px 18px rgba(139,124,246,.16), inset 0 8px 14px rgba(255,255,255,.10);
}
.liquid-glass > *{position:relative;z-index:1}
@keyframes liquid-menu-in{
  from{opacity:0;transform:translateY(-10px) scale(.96)}
  to{opacity:1;transform:translateY(0) scale(1)}
}
.liquid-menu{animation:liquid-menu-in .32s cubic-bezier(.22,1.4,.36,1)}
@media (prefers-reduced-motion: reduce){.liquid-menu{animation:none}}
`;

/* --------------------------------- Navbar --------------------------------- */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('services');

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
        ? 'border-white/30 bg-white/[0.16] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
        : 'border-transparent text-[#E4E4E7] hover:border-white/15 hover:bg-white/[0.08] hover:text-white';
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
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[100] px-3 sm:top-5 sm:px-6">
      <style>{glassStyles}</style>
      <div className="relative mx-auto max-w-7xl">
        {/* Mobile bar */}
        <GlassSurface className="pointer-events-auto flex items-center justify-between rounded-full p-2 md:hidden">
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            className="flex min-w-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/[0.06]">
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
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition hover:bg-white/[0.12]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </GlassSurface>

        {/* Desktop: logo LEFT, pill CENTRE, navbar fixed */}
        <div className="pointer-events-none hidden items-center md:grid md:grid-cols-[1fr_auto_1fr]">
          <GlassSurface className="pointer-events-auto flex h-[52px] w-[52px] items-center justify-center justify-self-start rounded-full p-1.5">
            <a
              href="#services"
              onClick={() => handleNavigation('services')}
              aria-label={`${portfolioData.personal.name} home`}
              className="flex h-full w-full items-center justify-center overflow-hidden rounded-full transition hover:scale-105"
            >
              <img src={logoUrl} alt="" className="h-full w-full object-contain" />
            </a>
          </GlassSurface>

          <GlassSurface
            as="nav"
            aria-label="Main navigation"
            className="pointer-events-auto flex w-fit items-center gap-1 justify-self-center rounded-full p-1.5"
          >
            {renderLinks()}
          </GlassSurface>

          <span aria-hidden="true" />
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <GlassSurface
            as="nav"
            id="mobile-navigation"
            aria-label="Mobile navigation"
            radius={28}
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