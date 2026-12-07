import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FileDown, Mail } from 'lucide-react';
import gsap from 'gsap';
import Lanyard from './Lanyard';

/*
 * Hero.jsx — v4.1, FULL-HERO lanyard layer
 * ============================================================
 * Alfari's card is the React Bits "Lanyard" component — pure
 * Three.js, verlet/spring rope physics, real 3D extruded card,
 * woven strap mesh, metal ring + clamp, drag-anywhere + throw +
 * click-flip. Source fetched unmodified from reactbits.dev
 * (registry: Lanyard-JS-TW, deps: three@^0.180.0, MIT) and copied
 * into ./Lanyard.jsx in this same folder. Do NOT hand-edit
 * Lanyard.jsx. Do NOT replace it with CSS.
 *
 * INSTALL (one command, in the project root):
 *   npm install three@^0.180.0
 * No other new dependency. React 18 + Vite + Tailwind stay as-is.
 *
 * FILES TO ADD:
 *   src/components/Lanyard.jsx        <- the real component
 *   public/images/daniyal-strap.png  <- black strap texture, LANDSCAPE
 *                                        1024x256, white "DM DANIYAL MUSTAFA"
 * FILES TO REPLACE:
 *   src/components/Hero.jsx          <- this file (keep the name Hero.jsx)
 * NOTHING ELSE CHANGES. index.css, App.jsx, tailwind.config.js,
 * index.html, portfolioData.js stay as they are.
 *
 * TWO THINGS THIS VERSION FIXES vs v4.0:
 * 1. NO MORE BOX. The old version put the Lanyard in a small
 *    420px box, so the card could only move inside that box.
 *    Now the Lanyard layer is the WHOLE hero section on desktop
 *    (absolute inset-0), so the card can be dragged anywhere in
 *    the hero, exactly like Alfari's. On mobile it stays a normal
 *    580px block above the text, like the original design.
 * 2. STRAP FROM THE TOP. The component anchors the strap at the
 *    top edge of its container. With the container now being the
 *    whole hero, the strap starts at the very top of the hero
 *    instead of from the middle of the section.
 * 3. POINTER EVENTS (v4.2 fix). The full-hero canvas sits UNDER
 *    the text grid (z-10 vs z-20), and the grid box covers the
 *    whole hero width — so clicks/drags on the card hit the grid,
 *    never the canvas, and flip + drag stopped working. Fix: the
 *    grid is pointer-events-none, only the text block itself is
 *    pointer-events-auto. Clicks on empty hero space now reach
 *    the canvas (card drag/flip works), clicks on the text and
 *    buttons still work. The canvas only grabs the card itself,
 *    and once a drag starts it keeps pointer capture even while
 *    crossing over the text.
 * The text sits ABOVE the canvas (z-20 vs z-10), so the buttons
 * stay clickable. The canvas only grabs the card itself — dragging
 * empty hero space does nothing.
 *
 * Physics (rubber strap, calm at rest):
 *   elasticity 0.7 — strap stretches when pulled, still springy
 *   damping 0.65   — settles calmly, does not fly off-screen
 *   breeze 0.25    — gentle idle air, not a left-right pendulum
 *   strapLength 0.40 desktop / 0.05 mobile — strap short, card near top
 *   size 0.46 desktop / 0.27 mobile — card ~10px bigger on desktop,
 *     ~335px on mobile (canvas is the whole tall section there)
 *   finish glossy — clearcoat shine: light sweeps across the card
 *     as it swings/flips, the shining effect on Alfari's card
 *   gravity 1, metal silver
 * Auto-flip is NOT in the stock component — Alfari's measured
 * auto-flip (front ~45s, back ~3s) is his own timer on top of it.
 */

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 768
  );
  // Card drop timing: the Lanyard intro (card drops in from the top)
  // starts when the card mounts. Delay the mount so the drop happens
  // right when the preloader lifts. 2000ms matches the ~2s preloader.
  // If your Preloader.jsx uses a different duration, change this ONE
  // number to match it.
  const CARD_DELAY_MS = 2000;
  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShowCard(true), CARD_DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline()
        .fromTo('.hero-line-inner', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out'
        })
        .fromTo('.hero-para-inner', { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out'
        }, '-=0.35')
        .fromTo('.action-btn', { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out'
        }, '-=0.3');
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      className="relative min-h-screen overflow-hidden bg-[#020105] px-4 pb-20 pt-28 text-white sm:px-6 md:flex md:items-center md:px-16 md:py-28"
    >
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[140px] sm:h-[600px] sm:w-[600px]" />

      {/* THE REAL LANYARD — full-hero layer on ALL screens.
          Desktop: absolute inset-0, card on the right (anchor right).
          Mobile: ALSO absolute inset-0 now — the old version kept a
          small 580px box on mobile, so the card could only move
          inside that box. Now the canvas is the whole hero on
          mobile too, so the card can be dragged anywhere in the
          hero. The text is pushed down (pt-[400px] on the grid
          below) so the card hangs in clear space above it, like
          the original mobile layout — card on top, text below.
          Mobile props are smaller because the canvas is now the
          whole tall section: size 0.27 keeps the card ~335px tall,
          strapLength 0.05 keeps the strap short and the card near
          the top. */}
      <div className="absolute inset-0 z-10">
        {showCard && (
        <Lanyard
          frontImage={portfolioData.personal.poster}
          backImage={portfolioData.personal.backPoster}
          strapImage={`${import.meta.env.BASE_URL}images/daniyal-strap.png`}
          strapColor="#111111"
          strapWidth={0.65}
          strapLength={isDesktop ? 0.39 : 0.02}
          size={isDesktop ? 0.48 : 0.36}
          anchor={isDesktop ? 'right' : 'center'}
          orientation="portrait"
          finish="glossy"
          metal="silver"
          gravity={1}
          damping={0.65}
          elasticity={0.7}
          breeze={0.25}
          interactive
          intro
          autoFlip
          flipFrontMs={7000}
          flipBackMs={3000}
        />
        )}
      </div>

      <div className="pointer-events-none relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 pt-[400px] md:grid-cols-12 md:gap-10 md:pt-0">
        {/* Left: hero text — UNCHANGED. pointer-events-auto so the
            buttons stay clickable and the text selectable, while the
            rest of the grid lets clicks pass through to the canvas. */}
        <div className="pointer-events-auto relative z-20 space-y-4 sm:space-y-6 md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300 sm:text-sm">
            {portfolioData.personal.title}
          </p>
          <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-black uppercase leading-[0.95] tracking-tight md:text-[clamp(3.5rem,7.5vw,7.5rem)]">
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">{portfolioData.personal.headlineLine1}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block bg-gradient-to-r from-white via-cyan-200 to-indigo-300 bg-clip-text text-transparent">
                {portfolioData.personal.headlineLine2}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block text-indigo-400">{portfolioData.personal.lastName.toUpperCase()}</span>
            </span>
          </h1>

          <p className="max-w-lg space-y-1 text-base font-normal leading-relaxed text-slate-400 sm:text-xl md:text-2xl">
            {portfolioData.personal.subheadlineLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden">
                <span className={`hero-para-inner block ${idx === 3 ? 'font-medium text-slate-300' : ''}`}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:gap-4 sm:pt-4">
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="action-btn flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 transition-all hover:bg-indigo-500 active:scale-95 sm:px-7 sm:py-3.5 sm:text-base md:text-lg"
            >
              <FileDown className="h-5 w-5" />
              <span>Download CV</span>
            </a>
            <a
              href="#connect"
              className="action-btn flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-bold text-white transition-all hover:border-white/30 hover:bg-white/10 active:scale-95 sm:px-7 sm:py-3.5 sm:text-base md:text-lg"
            >
              <Mail className="h-5 w-5 text-cyan-400" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
