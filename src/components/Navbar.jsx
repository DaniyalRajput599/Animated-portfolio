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

/* ----- Liquid glass: SDF bevel displacement map (real refraction) ----- */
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
  const bevel = Math.min(14, h * 0.34);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const depth = -roundedRectSDF(x + 0.5, y + 0.5, w, h, r);
      let nx = 0, ny = 0, mag = 0;
      if (depth >= 0 && depth < bevel) {
        const e = 1;
        const gx = roundedRectSDF(x + e, y, w, h, r) - roundedRectSDF(x - e, y, w, h, r);
        const gy = roundedRectSDF(x, y + e, w, h, r) - roundedRectSDF(x, y - e, w, h, r);
        const len = Math.hypot(gx, gy) || 1;
        nx = gx / len;
        ny = gy / len;
        mag = Math.cos((depth / bevel) * (Math.PI / 2));
        mag = Math.pow(mag, 1.25);
      }
      const i = (y * w + x) * 4;
      img.data[i] = 128 + 127 * mag * nx;
      img.data[i + 1] = 128 + 127 * mag * ny;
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
      ? `url(#${filterId}) blur(0px) saturate(190%) brightness(1.08) contrast(1.05)`
      : 'blur(0px) saturate(190%) brightness(1.08) contrast(1.05)';

  return (
    <>
      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
            {mapUrl && (
              <feImage href={mapUrl} x="0" y="0" width={size.w} height={size.h}
                preserveAspectRatio="none" result="map" />
            )}
            <feDisplacementMap in="SourceGraphic" in2="map" scale="84"
              xChannelSelector="R" yChannelSelector="G" result="dispR" />
            <feColorMatrix in="dispR" type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanR" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="70"
              xChannelSelector="R" yChannelSelector="G" result="dispG" />
            <feColorMatrix in="dispG" type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="chanG" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="56"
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
  --mx:50%;--my:50%;
  position:relative;
  background:
    linear-gradient(135deg,rgba(255,255,255,.09),rgba(14,13,26,.38) 45%,rgba(139,124,246,.12) 80%,rgba(255,255,255,.05));
  border:1px solid rgba(255,255,255,.32);
  box-shadow:
    inset 0 1.5px 0 rgba(255,255,255,.68), inset 0 3px 6px rgba(255,255,255,.22),
    inset 0 -1px 0 rgba(255,255,255,.10),
    inset 1.5px 0 0 rgba(255,255,255,.34),
    inset -1.5px 0 0 rgba(255,255,255,.34),
    inset 0 -16px 24px rgba(139,124,246,.28), inset 0 0 24px rgba(255,255,255,.08), 0 16px 42px rgba(0,0,0,.45);
  isolation:isolate;
  transition:transform .35s cubic-bezier(.22,1.4,.36,1), box-shadow .35s ease;
}
.liquid-glass:hover{
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.5),
    inset 0 -1px 0 rgba(255,255,255,.14),
    inset 1px 0 0 rgba(255,255,255,.14),
    inset -1px 0 0 rgba(255,255,255,.14),
    0 18px 44px rgba(0,0,0,.44);
}
.liquid-glass:active{transform:scale(.97,.93)}
.liquid-glass::before{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:0;
  background:
    radial-gradient(110px 52px at var(--mx) var(--my),rgba(255,255,255,.34),rgba(255,255,255,.08) 45%,rgba(255,255,255,0) 70%),
    radial-gradient(90% 55% at 50% -30%,rgba(255,255,255,.24),rgba(255,255,255,0) 55%),
    linear-gradient(180deg,rgba(255,255,255,.03),rgba(255,255,255,0) 38%);
  opacity:.85;transition:opacity .3s ease;
}
.liquid-glass:hover::before{opacity:1}
.liquid-glass::after{
  content:"";position:absolute;inset:1px;border-radius:inherit;pointer-events:none;z-index:0;
  border-top:1px solid rgba(255,255,255,.5);
  box-shadow:inset 0 -10px 18px rgba(0,0,0,.16), inset 0 8px 12px rgba(255,255,255,.025);
}
.liquid-glass > *{position:relative;z-index:1}
.glass-indicator{
  position:absolute;top:1px;bottom:1px;left:0;z-index:0;border-radius:999px;pointer-events:none;
  background:
    radial-gradient(120% 140% at 50% -20%,rgba(255,255,255,.40),rgba(255,255,255,.10) 55%,rgba(139,124,246,.26));
  border:1px solid rgba(255,255,255,.45);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.42),
    inset 0 -8px 14px rgba(0,0,0,.14),
    inset 1px 0 0 rgba(255,255,255,.14),
    inset -1px 0 0 rgba(255,255,255,.14),
    0 6px 18px rgba(0,0,0,.26);
  transition:transform .55s cubic-bezier(.22,1.5,.36,1), width .55s cubic-bezier(.22,1.5,.36,1), opacity .25s ease;
}
.nav-link{transition:color .25s ease, transform .3s cubic-bezier(.22,1.4,.36,1)}
.nav-link:hover{transform:translateY(-1px) scale(1.05)}
.nav-link:active{transform:scale(.94)}
.nav-name{
  font-family:Georgia,'Times New Roman',serif;
  font-size:13.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;line-height:1.1;
  color:#ffffff;text-shadow:0 1px 8px rgba(0,0,0,.45);
  white-space:nowrap;
}
.hire-me{
  background:linear-gradient(135deg,#8B7CF6,#6d5df0);
  color:#fff;font-weight:700;letter-spacing:.02em;
  box-shadow:inset 0 1.5px 0 rgba(255,255,255,.62), inset 0 3px 6px rgba(255,255,255,.20), inset 0 -8px 14px rgba(0,0,0,.22), 0 10px 26px rgba(139,124,246,.42);
  transition:transform .3s cubic-bezier(.22,1.4,.36,1), box-shadow .3s ease, filter .3s ease;
}
.hire-me:hover{transform:translateY(-1px) scale(1.04);filter:brightness(1.1);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.7), inset 0 -8px 14px rgba(0,0,0,.22), 0 14px 34px rgba(139,124,246,.55)}
.hire-me:active{transform:scale(.95)}
@keyframes liquid-menu-in{
  from{opacity:0;transform:translateY(-10px) scale(.96)}
  to{opacity:1;transform:translateY(0) scale(1)}
}
.liquid-menu{animation:liquid-menu-in .32s cubic-bezier(.22,1.4,.36,1)}
@media (prefers-reduced-motion: reduce){
  .liquid-menu{animation:none}
  .glass-indicator,.nav-link,.liquid-glass{transition:none}
}
`;

/* --------------------------------- Navbar --------------------------------- */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('services');
  const [indicator, setIndicator] = useState({ x: 0, w: 0, show: false });
  const navRef = useRef(null);
  const linkRefs = useRef({});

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

  const moveIndicator = (id) => {
    const nav = navRef.current;
    const link = linkRefs.current[id];
    if (!nav || !link) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    setIndicator({ x: linkRect.left - navRect.left, w: linkRect.width, show: true });
  };

  useEffect(() => {
    const t = setTimeout(() => moveIndicator(activeSection), 60);
    return () => clearTimeout(t);
  }, [activeSection]);

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  const trackGlint = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const renderDesktopLinks = () =>
    navigation.map(({ id, label }) => (
      <a
        key={id}
        ref={(el) => { linkRefs.current[id] = el; }}
        href={`#${id}`}
        onClick={() => handleNavigation(id)}
        onMouseEnter={() => moveIndicator(id)}
        onFocus={() => moveIndicator(id)}
        aria-current={activeSection === id ? 'page' : undefined}
        className={`nav-link rounded-full px-6 py-3 text-sm font-semibold ${
          activeSection === id ? 'text-white' : 'text-[#E4E4E7] hover:text-white'
        }`}
      >
        {label}
      </a>
    ));

  const renderMobileLinks = () =>
    navigation.map(({ id, label }) => (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => handleNavigation(id)}
        aria-current={activeSection === id ? 'page' : undefined}
        className={`flex items-center justify-between rounded-full border px-4 py-3 text-sm font-semibold transition-all active:scale-[.98] ${
          activeSection === id
            ? 'border-white/30 bg-white/[0.16] text-white'
            : 'border-transparent text-[#E4E4E7] hover:border-white/15 hover:bg-white/[0.08] hover:text-white'
        }`}
      >
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 text-[#B8ADFF]" />
      </a>
    ));

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[100] px-3 sm:top-5 sm:px-6">
      <style>{glassStyles}</style>
      <div className="relative mx-auto max-w-7xl">
        {/* Mobile bar */}
        <GlassSurface
          onMouseMove={trackGlint}
          className="pointer-events-auto flex items-center justify-between rounded-full p-1.5 md:hidden"
        >
          <a
            href="#services"
            onClick={() => handleNavigation('services')}
            className="flex min-w-0 items-center gap-2 rounded-full py-0.5 pl-0.5 pr-2"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/[0.06]">
              <img src={logoUrl} alt={`${portfolioData.personal.name} logo`} className="h-full w-full object-contain" />
            </span>
            <span className="nav-name truncate">
              {portfolioData.personal.firstName} {portfolioData.personal.lastName}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white transition hover:bg-white/[0.12] active:scale-90"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </GlassSurface>

        {/* Desktop: logo LEFT, pill CENTRE, navbar fixed */}
        <div className="pointer-events-none hidden items-center md:grid md:grid-cols-[1fr_auto_1fr]">
          <GlassSurface
            onMouseMove={trackGlint}
            className="pointer-events-auto flex h-[56px] w-[56px] items-center justify-center justify-self-start rounded-full p-1.5 hover:scale-105"
          >
            <a
              href="#services"
              onClick={() => handleNavigation('services')}
              aria-label={`${portfolioData.personal.name} home`}
              className="flex h-full w-full items-center justify-center overflow-hidden rounded-full"
            >
              <img src={logoUrl} alt="" className="h-full w-full object-contain" />
            </a>
          </GlassSurface>

          <GlassSurface
            as="nav"
            aria-label="Main navigation"
            onMouseMove={trackGlint}
            onMouseLeave={() => moveIndicator(activeSection)}
            className="pointer-events-auto flex w-fit items-center gap-1 justify-self-center rounded-full p-2"
          >
            <span ref={navRef} className="relative flex items-center gap-1">
              <span
                aria-hidden="true"
                className="glass-indicator"
                style={{
                  width: indicator.w,
                  opacity: indicator.show ? 1 : 0,
                  transform: `translateX(${indicator.x}px)`,
                }}
              />
              {renderDesktopLinks()}
            </span>
          </GlassSurface>

          <GlassSurface
            onMouseMove={trackGlint}
            className="pointer-events-auto flex items-center justify-self-end rounded-full p-1.5"
          >
            <a
              href="#connect"
              onClick={() => handleNavigation('connect')}
              className="hire-me flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </GlassSurface>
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
            {renderMobileLinks()}
            <a
              href="#connect"
              onClick={() => handleNavigation('connect')}
              className="hire-me mt-1 flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm"
            >
              Hire Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#F4F4F5] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#09090B] transition hover:bg-white active:scale-[.98]"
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
