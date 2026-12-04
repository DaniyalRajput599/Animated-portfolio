import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import './PortfolioFooter.css';

const email = portfolioData.personal.email;
const pageLinks = [
  { label: 'Home', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#projects' },
  { label: 'Contact', href: '#connect' }
];
const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/daniyalrajput599' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/daniyal-mustafa-519129403/' }
];
const ringCopy = "EMAIL ME • OPEN TO OPPORTUNITIES • LET'S BUILD SOMETHING •";
const nameLetters = 'DANIYAL MUSTAFA'.split('');

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PortfolioFooter() {
  const footerRef = useRef(null);
  const cursorRef = useRef(null);
  const discMagnetRef = useRef(null);
  const cursorPositionRef = useRef({ x: 0, y: 0 });
  const cursorTargetRef = useRef({ x: 0, y: 0 });
  const discPositionRef = useRef({ x: 0, y: 0 });
  const discTargetRef = useRef({ x: 0, y: 0 });
  const cursorFrameRef = useRef(null);
  const discFrameRef = useRef(null);
  const nameLetterRefs = useRef([]);
  const copyTimerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [motionOn, setMotionOn] = useState(() => !prefersReducedMotion());
  const [cursorMode, setCursorMode] = useState('default');
  const [cursorVisible, setCursorVisible] = useState(false);
  const [activeNameLetters, setActiveNameLetters] = useState([]);
  const [copyStatus, setCopyStatus] = useState('idle');

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.08 });

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => {
      setReducedMotion(event.matches);
      if (event.matches) setMotionOn(false);
    };

    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (motionOn && !reducedMotion) return undefined;

    if (cursorFrameRef.current !== null) {
      cancelAnimationFrame(cursorFrameRef.current);
      cursorFrameRef.current = null;
    }

    return undefined;
  }, [motionOn, reducedMotion]);

  useEffect(() => () => {
    if (cursorFrameRef.current !== null) cancelAnimationFrame(cursorFrameRef.current);
    if (discFrameRef.current !== null) cancelAnimationFrame(discFrameRef.current);
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);
  }, []);

  const animateCursor = () => {
    if (!motionOn || reducedMotion || cursorFrameRef.current !== null) return;

    const step = () => {
      const current = cursorPositionRef.current;
      const target = cursorTargetRef.current;
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(target.x - current.x) > 0.35 || Math.abs(target.y - current.y) > 0.35) {
        cursorFrameRef.current = requestAnimationFrame(step);
      } else {
        cursorFrameRef.current = null;
      }
    };

    cursorFrameRef.current = requestAnimationFrame(step);
  };

  const animateDiscMagnet = () => {
    if (reducedMotion || discFrameRef.current !== null) return;

    const step = () => {
      const current = discPositionRef.current;
      const target = discTargetRef.current;
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (discMagnetRef.current) {
        discMagnetRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      if (Math.abs(target.x - current.x) > 0.2 || Math.abs(target.y - current.y) > 0.2) {
        discFrameRef.current = requestAnimationFrame(step);
      } else {
        discFrameRef.current = null;
      }
    };

    discFrameRef.current = requestAnimationFrame(step);
  };

  const handleFooterPointerMove = (event) => {
    if (event.pointerType !== 'mouse') return;

    setCursorVisible(true);
    cursorTargetRef.current = { x: event.clientX, y: event.clientY };

    if (cursorPositionRef.current.x === 0 && cursorPositionRef.current.y === 0) {
      cursorPositionRef.current = cursorTargetRef.current;
    }

    const target = event.target instanceof Element
      ? event.target.closest('[data-footer-cursor]')
      : null;
    const nextMode = target?.getAttribute('data-footer-cursor') || 'default';
    setCursorMode((currentMode) => currentMode === nextMode ? currentMode : nextMode);
    animateCursor();
  };

  const handleDiscPointerMove = (event) => {
    if (event.pointerType !== 'mouse' || !motionOn || reducedMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    discTargetRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 24,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 24
    };
    animateDiscMagnet();
  };

  const handleDiscPointerLeave = () => {
    discTargetRef.current = { x: 0, y: 0 };
    animateDiscMagnet();
  };

  const handleNamePointerMove = (event) => {
    const nearestLetter = nameLetterRefs.current
      .map((letter, index) => {
        if (!letter || nameLetters[index] === ' ') return null;
        const bounds = letter.getBoundingClientRect();
        return {
          index,
          distance: Math.hypot(
            event.clientX - (bounds.left + bounds.width / 2),
            event.clientY - (bounds.top + bounds.height / 2)
          )
        };
      })
      .filter(Boolean)
      .sort((first, second) => first.distance - second.distance)[0];

    if (!nearestLetter) {
      setActiveNameLetters([]);
      return;
    }

    const nextLetter = nameLetters.findIndex(
      (letter, index) => index > nearestLetter.index && letter !== ' '
    );
    setActiveNameLetters(nextLetter === -1
      ? [nearestLetter.index]
      : [nearestLetter.index, nextLetter]);
  };

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) clearTimeout(copyTimerRef.current);

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.');
      }
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }

    copyTimerRef.current = setTimeout(() => {
      setCopyStatus('idle');
      copyTimerRef.current = null;
    }, 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: motionOn && !reducedMotion ? 'smooth' : 'auto'
    });
  };

  const handleMotionToggle = () => {
    if (motionOn && cursorFrameRef.current !== null) {
      cancelAnimationFrame(cursorFrameRef.current);
      cursorFrameRef.current = null;
    }
    if (motionOn) {
      discTargetRef.current = { x: 0, y: 0 };
      animateDiscMagnet();
    }
    setMotionOn(!motionOn);
  };

  return (
    <footer
      ref={footerRef}
      className={`portfolio-footer${isVisible ? ' is-visible' : ''}`}
      data-motion={motionOn && !reducedMotion ? 'on' : 'off'}
      onPointerMove={handleFooterPointerMove}
      onPointerLeave={() => {
        setCursorVisible(false);
        setCursorMode('default');
      }}
    >
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`portfolio-footer-cursor portfolio-footer-cursor--${cursorMode}${cursorVisible && motionOn && !reducedMotion ? ' is-visible' : ''}`}
      >
        {cursorMode === 'heading' && <span>Email</span>}
      </div>

      <div className="portfolio-footer-inner">
        <p className="portfolio-footer-eyebrow">
          <span className="portfolio-footer-eyebrow-dot" aria-hidden="true" />
          HAVE SOMETHING IN MIND?
        </p>

        <h2 className="portfolio-footer-heading">
          <a
            href={`mailto:${email}`}
            className="portfolio-footer-heading-link"
            data-footer-cursor="heading"
          >
            <span className="portfolio-footer-heading-line" style={{ '--reveal-order': 0 }}>
              <span className="portfolio-footer-heading-primary">LET'S BUILD</span>
            </span>
            <span className="portfolio-footer-heading-line" style={{ '--reveal-order': 1 }}>
              <span className="portfolio-footer-heading-primary">SOMETHING</span>
              <span className="portfolio-footer-heading-unreal">unreal</span>
            </span>
          </a>
        </h2>

        <div className="portfolio-footer-contact-row">
          <div className="portfolio-footer-email-orbit">
            <svg className="portfolio-footer-orbit-ring" viewBox="0 0 180 180" aria-hidden="true">
              <defs>
                <path
                  id="portfolio-footer-ring-path"
                  d="M 90,90 m -68,0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0"
                />
              </defs>
              <text>
                <textPath href="#portfolio-footer-ring-path">{ringCopy}</textPath>
              </text>
            </svg>
            <div
              ref={discMagnetRef}
              className="portfolio-footer-disc-magnet"
              onPointerMove={handleDiscPointerMove}
              onPointerLeave={handleDiscPointerLeave}
            >
              <a
                className="portfolio-footer-email-disc"
                href={`mailto:${email}`}
                data-footer-cursor="email"
              >
                Email me <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="portfolio-footer-write">
            <span className="portfolio-footer-label">WRITE TO ME</span>
            <div className="portfolio-footer-write-actions">
              <a className="portfolio-footer-address" href={`mailto:${email}`} data-footer-cursor="interactive">
                {email}
              </a>
              <button
                type="button"
                className="portfolio-footer-copy"
                onClick={handleCopyEmail}
                data-footer-cursor="interactive"
                aria-live="polite"
              >
                {copyStatus === 'copied' ? '✓ COPIED!' : copyStatus === 'error' ? 'COPY FAILED' : 'COPY EMAIL'}
              </button>
            </div>
          </div>
        </div>

        <div className="portfolio-footer-divider" />

        <div className="portfolio-footer-columns">
          <nav className="portfolio-footer-column" aria-label="Footer pages" style={{ '--column-order': 0 }}>
            <span className="portfolio-footer-label">PAGES</span>
            <ul>
              {pageLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} data-footer-cursor="interactive">{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="portfolio-footer-column" aria-label="Social profiles" style={{ '--column-order': 1 }}>
            <span className="portfolio-footer-label">ELSEWHERE</span>
            <ul>
              {socialLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noreferrer" data-footer-cursor="interactive">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="portfolio-footer-column portfolio-footer-status" style={{ '--column-order': 2 }}>
            <span className="portfolio-footer-label">STATUS</span>
            <p className="portfolio-footer-status-line">
              <span className="portfolio-footer-status-dot" aria-hidden="true" />
              Open to opportunities
            </p>
            <p className="portfolio-footer-status-role">{portfolioData.personal.title}</p>
          </div>

          <div className="portfolio-footer-top-wrap" style={{ '--column-order': 3 }}>
            <button type="button" className="portfolio-footer-top" onClick={scrollToTop} data-footer-cursor="interactive">
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>

        <div
          className="portfolio-footer-name"
          aria-label="Daniyal Mustafa"
          onPointerMove={handleNamePointerMove}
          onPointerLeave={() => setActiveNameLetters([])}
        >
          {nameLetters.map((letter, index) => {
            const isActive = activeNameLetters.includes(index);
            return (
              <span
                key={`${letter}-${index}`}
                ref={(element) => { nameLetterRefs.current[index] = element; }}
                aria-hidden="true"
                className={`portfolio-footer-name-letter${isActive ? ' is-hovered' : ''}`}
                style={{
                  '--letter-position': `${(index / (nameLetters.length - 1)) * 100}%`,
                  transitionDuration: isActive ? '0.45s' : '0.8s'
                }}
              >
                {letter === ' ' ? '\u00a0' : letter}
              </span>
            );
          })}
        </div>

        <div className="portfolio-footer-divider portfolio-footer-bottom-divider" />

        <div className="portfolio-footer-bottom">
          <span>© 2026 DANIYAL MUSTAFA</span>
          <span className="portfolio-footer-bottom-center">BUILT WITH CARE, CODE &amp; CREATIVITY</span>
          <button
            type="button"
            className="portfolio-footer-motion"
            onClick={handleMotionToggle}
            aria-pressed={motionOn && !reducedMotion}
            aria-label="Toggle footer motion"
            data-footer-cursor="interactive"
          >
            MOTION: {motionOn && !reducedMotion ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </footer>
  );
}
