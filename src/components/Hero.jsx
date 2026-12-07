import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FileDown, Mail } from 'lucide-react';
import gsap from 'gsap';

const cardTop = 76;
const initialDropY = -160;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function Hero() {
  const sectionRef = useRef(null);
  const lanyardStageRef = useRef(null);
  const cardRef = useRef(null);
  const cardEntranceRef = useRef(null);
  const dragStartRef = useRef(null);
  const dragTargetRef = useRef({ x: 0, y: 0 });
  const dragFrameRef = useRef(null);
  const pointerMovedRef = useRef(false);
  const cardPositionRef = useRef({ x: 0, y: initialDropY });
  const velocityRef = useRef({ x: 0, y: 0 });
  const springFrameRef = useRef(null);
  const [cardPosition, setCardPosition] = useState({ x: 0, y: initialDropY });
  const [lanyardGeometry, setLanyardGeometry] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isSpringing, setIsSpringing] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [stageHeight, setStageHeight] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(min-width: 640px)').matches ? 580 : 540
  ));

  const updateLanyardGeometry = (position = cardPositionRef.current) => {
    const section = sectionRef.current;
    const stage = lanyardStageRef.current;
    const card = cardRef.current;
    if (!section || !stage || !card) return;

    const sectionRect = section.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const anchorX = stageRect.left - sectionRect.left + stageRect.width / 2;
    const stageTop = stageRect.top - sectionRect.top;
    const rotation = clamp(position.x * 0.045, -18, 18) * Math.PI / 180;
    const hangerOffset = card.offsetHeight / 2 + 4;

    setLanyardGeometry({
      width: sectionRect.width,
      height: sectionRect.height,
      anchorX,
      anchorY: Math.max(8, stageTop - 145),
      endX: anchorX + position.x + Math.sin(rotation) * hangerOffset,
      endY: stageTop + cardTop + position.y + card.offsetHeight / 2 - Math.cos(rotation) * hangerOffset
    });
  };

  const updateCardPosition = (position) => {
    cardPositionRef.current = position;
    setCardPosition(position);
    updateLanyardGeometry(position);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const stage = lanyardStageRef.current;
    const card = cardRef.current;
    if (!section || !stage || !card) return undefined;

    const initialPosition = { x: Math.min(36, stage.clientWidth * 0.08), y: initialDropY };
    cardPositionRef.current = initialPosition;
    setCardPosition(initialPosition);

    const observer = new ResizeObserver(() => updateLanyardGeometry());
    observer.observe(section);
    observer.observe(stage);
    observer.observe(card);
    updateLanyardGeometry(initialPosition);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const breakpoint = window.matchMedia('(min-width: 640px)');
    const updateStageHeight = () => setStageHeight(breakpoint.matches ? 580 : 540);
    breakpoint.addEventListener('change', updateStageHeight);
    return () => breakpoint.removeEventListener('change', updateStageHeight);
  }, []);

  useEffect(() => {
    const flipTimer = window.setTimeout(
      () => setIsFlipped((flipped) => !flipped),
      isFlipped ? 2000 : 5000
    );
    return () => window.clearTimeout(flipTimer);
  }, [isFlipped]);

  useEffect(
    () => () => {
      if (springFrameRef.current !== null) {
        cancelAnimationFrame(springFrameRef.current);
      }
      if (dragFrameRef.current !== null) {
        cancelAnimationFrame(dragFrameRef.current);
      }
    },
    []
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const intro = gsap.timeline();
      intro
        .fromTo('.hero-line-inner', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.12, duration: 0.8, ease: 'power3.out'
        })
        .fromTo('.hero-para-inner', { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out'
        }, '-=0.35')
        .fromTo('.action-btn', { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out'
        }, '-=0.3')
        .fromTo(cardEntranceRef.current, { rotation: -14 }, {
          rotation: 0,
          duration: 2.4,
          ease: 'elastic.out(1, 0.55)'
        }, 2.55)
        .call(animateCardReturn, [], 2.55);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateCardReturn = () => {
    if (springFrameRef.current !== null) {
      cancelAnimationFrame(springFrameRef.current);
      springFrameRef.current = null;
    }

    let { x, y } = cardPositionRef.current;
    let velocityX = velocityRef.current.x * 0.32;
    let velocityY = velocityRef.current.y * 0.32;
    let previousTime = 0;

    if (Math.abs(x) < 0.5 && Math.abs(y) < 0.5) {
      setIsSpringing(false);
      updateCardPosition({ x: 0, y: 0 });
      return;
    }

    setIsSpringing(true);
    const animate = (time) => {
      const frameScale = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;
      previousTime = time;

      velocityX = (velocityX - x * 0.075 * frameScale) * Math.pow(0.82, frameScale);
      velocityY = (velocityY - y * 0.075 * frameScale) * Math.pow(0.82, frameScale);
      x += velocityX * frameScale;
      y += velocityY * frameScale;

      if (
        Math.abs(x) < 0.6 &&
        Math.abs(y) < 0.6 &&
        Math.abs(velocityX) < 0.6 &&
        Math.abs(velocityY) < 0.6
      ) {
        springFrameRef.current = null;
        setIsSpringing(false);
        updateCardPosition({ x: 0, y: 0 });
        return;
      }

      updateCardPosition({ x, y });
      springFrameRef.current = requestAnimationFrame(animate);
    };

    springFrameRef.current = requestAnimationFrame(animate);
  };

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (springFrameRef.current !== null) {
      cancelAnimationFrame(springFrameRef.current);
      springFrameRef.current = null;
      setIsSpringing(false);
    }
    if (dragFrameRef.current !== null) {
      cancelAnimationFrame(dragFrameRef.current);
      dragFrameRef.current = null;
    }

    const section = sectionRef.current.getBoundingClientRect();
    const stage = lanyardStageRef.current.getBoundingClientRect();
    const card = cardRef.current.getBoundingClientRect();
    const startCenterX = stage.left + stage.width / 2;
    const startTop = stage.top + cardTop;

    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      originX: cardPositionRef.current.x,
      originY: cardPositionRef.current.y,
      minX: section.left + card.width / 2 - startCenterX,
      maxX: section.right - card.width / 2 - startCenterX,
      minY: section.top + 16 - startTop,
      maxY: section.bottom - card.height - 16 - startTop
    };
    dragTargetRef.current = cardPositionRef.current;
    pointerMovedRef.current = false;
    velocityRef.current = { x: 0, y: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    const dragStart = dragStartRef.current;
    if (!dragStart) return;

    const deltaX = event.clientX - dragStart.pointerX;
    const deltaY = event.clientY - dragStart.pointerY;
    if (Math.hypot(deltaX, deltaY) > 5) pointerMovedRef.current = true;

    dragTargetRef.current = {
      x: clamp(dragStart.originX + deltaX, dragStart.minX, dragStart.maxX),
      y: clamp(dragStart.originY + deltaY, dragStart.minY, dragStart.maxY)
    };

    if (dragFrameRef.current !== null) return;

    let previousTime = 0;
    const followPointer = (time) => {
      const bounds = dragStartRef.current;
      if (!bounds) {
        dragFrameRef.current = null;
        return;
      }

      const frameScale = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;
      previousTime = time;

      const current = cardPositionRef.current;
      const target = dragTargetRef.current;
      let velocityX = velocityRef.current.x;
      let velocityY = velocityRef.current.y;
      velocityX = (velocityX + (target.x - current.x) * 0.065 * frameScale) * Math.pow(0.8, frameScale);
      velocityY = (velocityY + (target.y - current.y) * 0.065 * frameScale) * Math.pow(0.8, frameScale);

      const proposedX = current.x + velocityX * frameScale;
      const proposedY = current.y + velocityY * frameScale;
      const x = clamp(proposedX, bounds.minX, bounds.maxX);
      const y = clamp(proposedY, bounds.minY, bounds.maxY);
      if (x !== proposedX) velocityX = 0;
      if (y !== proposedY) velocityY = 0;
      velocityRef.current = { x: velocityX, y: velocityY };

      if (
        Math.abs(target.x - x) < 0.35 &&
        Math.abs(target.y - y) < 0.35 &&
        Math.abs(velocityX) < 0.25 &&
        Math.abs(velocityY) < 0.25
      ) {
        dragFrameRef.current = null;
        velocityRef.current = { x: 0, y: 0 };
        updateCardPosition(target);
        return;
      }

      updateCardPosition({ x, y });
      dragFrameRef.current = requestAnimationFrame(followPointer);
    };

    dragFrameRef.current = requestAnimationFrame(followPointer);
  };

  const handlePointerUp = () => {
    if (dragFrameRef.current !== null) {
      cancelAnimationFrame(dragFrameRef.current);
      dragFrameRef.current = null;
    }
    dragStartRef.current = null;
    setIsDragging(false);
    animateCardReturn();
  };

  const handleCardClick = () => {
    if (pointerMovedRef.current) {
      pointerMovedRef.current = false;
      return;
    }
    setIsFlipped((flipped) => !flipped);
  };

  const handleCardKeyDown = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const section = sectionRef.current.getBoundingClientRect();
    const stage = lanyardStageRef.current.getBoundingClientRect();
    const card = cardRef.current.getBoundingClientRect();
    const startTop = stage.top + cardTop;
    const nextY = clamp(
      cardPositionRef.current.y + (event.key === 'ArrowDown' ? 24 : -24),
      section.top + 16 - startTop,
      section.bottom - card.height - 16 - startTop
    );
    setIsDragging(true);
    setIsSpringing(false);
    velocityRef.current = { x: 0, y: nextY - cardPositionRef.current.y };
    updateCardPosition({ ...cardPositionRef.current, y: nextY });
  };

  const handleCardKeyUp = (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    setIsDragging(false);
    animateCardReturn();
  };

  let lanyardPath = '';
  if (lanyardGeometry) {
    const { anchorX, anchorY, endX, endY } = lanyardGeometry;
    const deltaX = endX - anchorX;
    const deltaY = endY - anchorY;
    const curve = Math.sign(deltaX || 1) * Math.min(42, Math.abs(deltaX) * 0.12 + Math.max(0, deltaY) * 0.035);
    lanyardPath = `M ${anchorX} ${anchorY} C ${anchorX + deltaX * 0.18 + curve} ${anchorY + deltaY * 0.34}, ${endX - deltaX * 0.18 + curve} ${endY - deltaY * 0.34}, ${endX} ${endY}`;
  }

  const faceStyle = {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    borderRadius: '1.2rem',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden'
  };
  const cardRotation = clamp(cardPosition.x * 0.045, -18, 18);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#020105] px-4 pb-20 pt-28 text-white sm:px-6 md:flex md:items-center md:px-16 md:py-28"
    >
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[140px] sm:h-[600px] sm:w-[600px]" />

      {lanyardGeometry && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible"
          viewBox={`0 0 ${lanyardGeometry.width} ${lanyardGeometry.height}`}
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lanyard-gradient" x1="0" x2="0.9" y1="0" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="20%" stopColor="#1e293b" />
              <stop offset="48%" stopColor="#0b1120" />
              <stop offset="72%" stopColor="#334155" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <filter id="lanyard-shadow" x="-60%" y="-20%" width="220%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#020617" floodOpacity="0.85" />
            </filter>
          </defs>
          <path id="lanyard-ribbon" d={lanyardPath} fill="none" stroke="#020617" strokeWidth="21" strokeLinecap="round" filter="url(#lanyard-shadow)" />
          <path d={lanyardPath} fill="none" stroke="url(#lanyard-gradient)" strokeWidth="15" strokeLinecap="round" />
          <path d={lanyardPath} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round" />
          <path d={lanyardPath} fill="none" stroke="#020617" strokeOpacity="0.72" strokeWidth="1.8" strokeDasharray="1.5 3" strokeLinecap="round" />
          <text fill="#f8fafc" stroke="#0f172a" strokeOpacity="0.85" strokeWidth="2.2" paintOrder="stroke" fontFamily="monospace" fontSize="8" fontWeight="900" letterSpacing="0.6">
            <textPath href="#lanyard-ribbon" startOffset="2%" textLength="105" lengthAdjust="spacingAndGlyphs">DANIYAL MUSTAFA</textPath>
          </text>
          <circle cx={lanyardGeometry.anchorX} cy={lanyardGeometry.anchorY} r="7" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2" />
        </svg>
      )}

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-10">
        <div className="relative z-20 order-last space-y-4 sm:space-y-6 md:order-first md:col-span-7">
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

        <div className="relative z-30 order-first flex w-full justify-center pt-4 md:order-last md:col-span-5 md:pt-0">
          <div
            ref={lanyardStageRef}
            className="relative mx-auto h-[540px] w-full max-w-[420px] select-none sm:h-[580px]"
            style={{ height: stageHeight }}
          >
            <button
              ref={cardRef}
              type="button"
              aria-label="Portfolio card. Drag to move or click to flip."
              aria-pressed={isFlipped}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onClick={handleCardClick}
              onKeyDown={handleCardKeyDown}
              onKeyUp={handleCardKeyUp}
              onBlur={() => {
                if (isDragging) handlePointerUp();
              }}
              className="absolute left-1/2 z-20 aspect-[768/1132] w-[min(100%,300px)] touch-none rounded-[1.25rem] bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              style={{
                top: `${cardTop}px`,
                width: 'min(100%, 300px)',
                aspectRatio: '768 / 1132',
                transform: `translate3d(calc(-50% + ${cardPosition.x}px), ${cardPosition.y}px, 0) rotate(${cardRotation}deg)`,
                transition: isDragging || isSpringing ? 'none' : 'transform 120ms linear',
                cursor: isDragging ? 'grabbing' : 'grab',
                perspective: '1200px'
              }}
            >
              <span
                className="absolute -top-5 left-1/2 z-20 flex h-8 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/70 bg-gradient-to-b from-slate-100 via-slate-400 to-slate-700 shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                aria-hidden="true"
              >
                <span className="h-3 w-3 rounded-full border-2 border-slate-700 bg-slate-950 shadow-inner" />
              </span>

              <span
                ref={cardEntranceRef}
                className="absolute inset-0 block"
                style={{
                  transformOrigin: '50% 0%',
                  transformStyle: 'preserve-3d'
                }}
              >
                <span
                  className="relative block h-full w-full"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    border: '2px solid rgba(245,234,213,0.8)',
                    borderRadius: '1.25rem',
                    backgroundColor: '#0b1628',
                    boxShadow: '0 35px 90px rgba(0,0,0,0.7), 0 0 45px rgba(56,189,248,0.12)',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 700ms cubic-bezier(0.2, 0.75, 0.2, 1)'
                  }}
                >
                  <span style={faceStyle}>
                    <img
                      src={portfolioData.personal.poster}
                      alt="Daniyal Mustafa full stack developer portfolio poster"
                      draggable="false"
                      className="h-full w-full object-cover"
                    />
                  </span>

                  <span
                    className="bg-[#f5ead5]"
                    style={{ ...faceStyle, transform: 'rotateY(180deg)' }}
                  >
                    <img
                      src={portfolioData.personal.backPoster}
                      alt="Daniyal Rajput's GCT Bhakkar WhatsApp QR card"
                      draggable="false"
                      className="h-full w-full object-cover"
                    />
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
