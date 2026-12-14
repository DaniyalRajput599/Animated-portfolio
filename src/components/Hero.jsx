import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FileDown, Mail } from 'lucide-react';
import gsap from 'gsap';
import Lanyard from './Lanyard';

export default function Hero() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 768
  );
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
      className="relative min-h-screen overflow-hidden px-4 pb-20 pt-28 text-white sm:px-6 md:flex md:items-center md:px-16 md:py-28"
    >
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
        <div className="pointer-events-auto relative z-20 space-y-4 sm:space-y-6 md:col-span-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B8ADFF] sm:text-sm">
            {portfolioData.personal.title}
          </p>
          <h1 className="text-[clamp(2.5rem,8vw,6.5rem)] font-black uppercase leading-[0.95] tracking-tight md:text-[clamp(3.5rem,7.5vw,7.5rem)]">
            <span className="block overflow-hidden">
              <span className="hero-line-inner block">{portfolioData.personal.headlineLine1}</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block bg-gradient-to-r from-[#FAFAFA] to-[#797983] bg-clip-text text-transparent">
                {portfolioData.personal.headlineLine2}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-inner block text-[#FAFAFA]">{portfolioData.personal.lastName.toUpperCase()}</span>
            </span>
          </h1>

          <p className="max-w-lg space-y-1 text-base font-normal leading-relaxed text-[#A1A1AA] sm:text-xl md:text-2xl">
            {portfolioData.personal.subheadlineLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden">
                <span className={`hero-para-inner block ${idx === 3 ? 'font-medium text-[#A1A1AA]' : ''}`}>
                  {line}
                </span>
              </span>
            ))}
          </p>

          <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row sm:gap-4 sm:pt-4">
            <a
              href={portfolioData.personal.resumeUrl}
              download
              className="action-btn flex items-center justify-center gap-2 rounded-full bg-[#F4F4F5] px-6 py-3 text-sm font-bold text-[#09090B] transition-all hover:bg-white active:scale-95 sm:px-7 sm:py-3.5 sm:text-base md:text-lg"
            >
              <FileDown className="h-5 w-5" />
              <span>Download CV</span>
            </a>
            <a
              href="#connect"
              className="action-btn flex items-center justify-center gap-2 rounded-full border border-[#232329] px-6 py-3 text-sm font-bold text-[#A1A1AA] transition-all hover:border-[#2E2E35] hover:bg-white/[0.04] hover:text-white active:scale-95 sm:px-7 sm:py-3.5 sm:text-base md:text-lg"
            >
              <Mail className="h-5 w-5 text-[#8B7CF6]" />
              <span>Contact</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}