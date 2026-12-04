import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const skillGroups = [
  {
    number: '01',
    title: 'FRONTEND',
    description: "Interfaces people don't have to fight",
    tools: [
      { name: 'HTML', brand: '#E34F26', icon: 'html' },
      { name: 'CSS', brand: '#1572B6', icon: 'css' },
      { name: 'JavaScript', brand: '#F7DF1E', ink: '#01010D', icon: 'javascript' },
      { name: 'TypeScript', brand: '#3178C6', icon: 'typescript' },
      { name: 'React', brand: '#61DAFB', ink: '#01010D', icon: 'react' },
      { name: 'Next.js', brand: '#000000', icon: 'next' },
      { name: 'Tailwind CSS', brand: '#06B6D4', icon: 'tailwind' }
    ]
  },
  {
    number: '02',
    title: 'BACKEND',
    description: 'APIs, auth and business logic',
    tools: [
      { name: 'Node.js', brand: '#339933', icon: 'node' },
      { name: 'Express', brand: '#000000', icon: 'express' },
      { name: 'EJS', brand: '#A91E50', icon: 'ejs' },
      { name: 'Python', brand: '#3776AB', icon: 'python' },
      { name: 'FastAPI', brand: '#009688', icon: 'fastapi' }
    ]
  },
  {
    number: '03',
    title: 'DATA',
    description: 'Schemas that stay sane',
    tools: [
      { name: 'SQL', brand: '#00758F', icon: 'sql' },
      { name: 'MongoDB', brand: '#47A248', icon: 'mongodb' }
    ]
  },
  {
    number: '04',
    title: 'CLOUD & DEVOPS',
    description: 'Quiet, dependable deploys',
    tools: [
      { name: 'Git', brand: '#F05033', icon: 'git' },
      { name: 'GitHub', brand: '#181717', icon: 'github' },
      { name: 'Vercel', brand: '#000000', icon: 'vercel' },
      { name: 'Docker', brand: '#2496ED', icon: 'docker' }
    ]
  },
  {
    number: '05',
    title: 'DESIGN & MOTION',
    description: 'Design and movement that feels alive',
    tools: [
      { name: 'Figma', brand: '#F24E1E', icon: 'figma' },
      { name: 'GSAP', brand: '#0AE448', ink: '#01010D', icon: 'gsap' }
    ]
  }
];

const allTools = skillGroups.flatMap((group) => group.tools);

function ToolIcon({ type, className = 'skills-tool-icon', style }) {
  const shared = {
    'aria-hidden': true,
    className: `${className} skills-icon-${type}`,
    viewBox: '0 0 32 32',
    focusable: false,
    style
  };

  if (className.startsWith('skills-marquee-icon') && type === 'javascript') {
    return (
      <svg {...shared}>
        <rect className="skills-marquee-mark-bg" x="2" y="2" width="28" height="28" rx="2" fill="#F7DF1E" />
        <path
          className="skills-marquee-mark-glyph"
          fill="#01010D"
          d="M12 8h4v11.2c0 3.2-1.5 4.9-4.5 4.9-1.9 0-3.4-.6-4.6-1.8l2-2.5c.7.7 1.4 1 2.2 1 .7 0 1-.4 1-1.5V8Zm8.2 1.1c1-.8 2.3-1.2 3.9-1.2 1.8 0 3.3.5 4.5 1.4l-1.8 2.4c-.8-.6-1.7-.9-2.6-.9-.9 0-1.4.3-1.4.8 0 .4.3.6 1.1.9l1.7.6c2.3.8 3.4 2.1 3.4 4 0 2.7-2 4.2-5.2 4.2-2 0-3.8-.6-5.1-1.8l1.9-2.4c.9.8 1.9 1.2 3 1.2.9 0 1.4-.3 1.4-.8 0-.4-.3-.6-1.2-.9l-1.7-.6c-2.3-.8-3.4-2.1-3.4-4.1 0-1.2.6-2.2 1.5-2.8Z"
        />
      </svg>
    );
  }

  if (className.startsWith('skills-marquee-icon') && type === 'typescript') {
    return (
      <svg {...shared}>
        <rect className="skills-marquee-mark-bg" x="2" y="2" width="28" height="28" rx="2" fill="#3178C6" />
        <path
          className="skills-marquee-mark-glyph"
          fill="#fff"
          d="M6 9h12v3.4h-4V23h-3.8V12.4H6V9Zm15.4 1c.9-.5 2-.8 3.4-.8 1.6 0 2.9.4 4 1.2l-1.6 2.2c-.7-.5-1.4-.7-2.3-.7-.7 0-1.1.2-1.1.6 0 .3.3.5 1 .7l1.5.5c2 .7 3 1.8 3 3.5 0 2.3-1.8 3.7-4.5 3.7-1.8 0-3.3-.5-4.5-1.5l1.7-2.2c.8.7 1.6 1 2.6 1 .7 0 1.1-.2 1.1-.6 0-.3-.3-.5-1-.7l-1.5-.5c-2-.7-3-1.8-3-3.5 0-1.2.5-2.1 1.2-2.7Z"
        />
      </svg>
    );
  }

  switch (type) {
    case 'html':
    case 'css':
      return (
        <svg {...shared}>
          <path fill="currentColor" d="M4 2h24l-2.2 25.2L16 30 6.2 27.2 4 2Z" />
          <path className="skills-icon-cutout" d="M9 8h14l-.3 3.2H12.5l.2 2.5h9.7l-.9 9.5-5.5 1.5-5.5-1.5-.4-4.1h3.4l.2 1.7 2.3.6 2.3-.6.3-4H9.9L9 8Z" />
          <text className="skills-icon-number" x="16" y="12.2" textAnchor="middle">{type === 'html' ? '5' : '3'}</text>
        </svg>
      );
    case 'javascript':
    case 'typescript':
      return (
        <svg {...shared}>
          <rect x="2" y="2" width="28" height="28" rx="2" fill={type === 'javascript' ? '#F7DF1E' : '#3178C6'} />
          <text className={type === 'javascript' ? 'skills-icon-js' : 'skills-icon-ts'} x="27" y="25" textAnchor="end">
            {type === 'javascript' ? 'JS' : 'TS'}
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg {...shared}>
          <g fill="none" stroke="currentColor" strokeWidth="1.7">
            <ellipse cx="16" cy="16" rx="13" ry="5" />
            <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="13" ry="5" transform="rotate(120 16 16)" />
          </g>
          <circle cx="16" cy="16" r="2.1" fill="currentColor" />
        </svg>
      );
    case 'next':
      return (
        <svg {...shared}>
          <circle cx="16" cy="16" r="14" fill="#000" />
          <path fill="#fff" d="M10 22V10h2.1l7 8.6V10H21v12h-2l-7.1-8.8V22H10Z" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...shared}>
          <path fill="currentColor" d="M16 8c-4.3 0-7 2.1-8 6.3 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.5 3.5 7.3 3.5 4.3 0 7-2.1 8-6.3-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2C21.7 9.9 19.8 8 16 8ZM8 18.4c-4.3 0-7 2.1-8 6.3 1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.5 3.5 7.3 3.5 4.3 0 7-2.1 8-6.3-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2-1.6-1.6-3.5-3.5-7.3-3.5Z" transform="translate(2 -4) scale(.88)" />
        </svg>
      );
    case 'node':
      return (
        <svg {...shared}>
          <path d="m16 2 12 7v14l-12 7-12-7V9l12-7Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <text className="skills-icon-node" x="16" y="18.5" textAnchor="middle">node</text>
        </svg>
      );
    case 'express':
      return (
        <svg {...shared}>
          <text className="skills-icon-express" x="16" y="22" textAnchor="middle">ex</text>
          <path d="M4 24h24" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'ejs':
      return (
        <svg {...shared}>
          <path d="M4 8.5c0-1 .8-1.8 1.8-1.8h20.4c1 0 1.8.8 1.8 1.8v15c0 1-.8 1.8-1.8 1.8H5.8c-1 0-1.8-.8-1.8-1.8v-15Z" fill="currentColor" />
          <text className="skills-icon-ejs" x="16" y="20" textAnchor="middle">EJS</text>
        </svg>
      );
    case 'python':
      return (
        <svg {...shared}>
          <path d="M16 3c-6 0-6 2.7-6 5.5v3h8v1.5H7.5C4 13 3 15.2 3 19s1.2 6 5 6h2v-3c0-3.4 2-5.5 5.4-5.5H22c3.4 0 5-2.1 5-5.5V8c0-3.3-2.6-5-11-5Zm-3.5 3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z" fill="currentColor" />
          <path d="M16 29c6 0 6-2.7 6-5.5v-3h-8V19h10.5c3.5 0 4.5-2.2 4.5-6s-1.2-6-5-6h-2v3c0 3.4-2 5.5-5.4 5.5H10c-3.4 0-5 2.1-5 5.5V24c0 3.3 2.6 5 11 5Zm3.5-3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" fill="currentColor" opacity=".72" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg {...shared}>
          <circle cx="16" cy="16" r="14" fill="currentColor" />
          <path d="m18.7 5.7-9 10.1h5.5l-1.9 10.5 9-12h-5.5l1.9-8.6Z" fill="#fff" />
        </svg>
      );
    case 'sql':
      return (
        <svg {...shared}>
          <ellipse cx="16" cy="7" rx="11" ry="4" fill="currentColor" />
          <path d="M5 7v17c0 2.2 4.9 4 11 4s11-1.8 11-4V7c0 2.2-4.9 4-11 4S5 9.2 5 7Z" fill="currentColor" />
          <path d="M5 15c0 2.2 4.9 4 11 4s11-1.8 11-4" fill="none" stroke="#01010D" strokeOpacity=".4" strokeWidth="1.2" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...shared}>
          <path d="M16 2c-1 3-2.3 4.2-4 6.5-2.5 3.5-3.4 6.1-2.7 10 .6 3.5 3.1 6.3 6.7 8.5 3.6-2.2 6.1-5 6.7-8.5.7-3.9-.2-6.5-2.7-10C18.3 6.2 17 5 16 2Z" fill="currentColor" />
          <path d="M16 9v20" stroke="#01010D" strokeOpacity=".55" strokeWidth="1.4" />
        </svg>
      );
    case 'git':
      return (
        <svg {...shared}>
          <path d="M14.4 2.7a2.3 2.3 0 0 1 3.2 0l11.7 11.7a2.3 2.3 0 0 1 0 3.2L17.6 29.3a2.3 2.3 0 0 1-3.2 0L2.7 17.6a2.3 2.3 0 0 1 0-3.2L14.4 2.7Z" fill="currentColor" />
          <path d="M10.5 10.5v11m0-7 6 6m0-11v8" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="10.5" cy="10.5" r="2" fill="#fff" />
          <circle cx="16.5" cy="10.5" r="2" fill="#fff" />
          <circle cx="16.5" cy="21" r="2" fill="#fff" />
        </svg>
      );
    case 'github':
      return (
        <svg {...shared}>
          <circle cx="16" cy="16" r="14" fill="#181717" />
          <path d="M10.2 8.5 8.4 7l.3 4.1a7 7 0 0 0-1 3.6c0 3 1.8 5.2 4.6 6.1.1.6.1 1.3.1 2.1-2.1.6-3.7-.2-4.4-1.8-.4-.8-.9-1.3-1.7-1.4-.7 0-1 .4-.5.8 1 .7 1.2 1.7 1.7 2.7.7 1.4 2.5 2.1 5 1.7v-2.1c0-.7-.2-1.2-.6-1.6-1.8-.4-3-1.4-3.5-2.8-.6-1.7-.4-3.9.9-5.3L9 13c1-.2 2 .3 3.1.7a12 12 0 0 1 7.8 0c1-.4 2.1-.9 3-.7l-.7 2.1c1.3 1.4 1.5 3.6.9 5.3-.5 1.4-1.7 2.4-3.5 2.8-.4.4-.6.9-.6 1.6v2.1c4.1-.8 6.2-3.5 6.2-7.4a7 7 0 0 0-1-3.6l.3-4.1-1.8 1.5a11 11 0 0 0-12.5 0Z" fill="#fff" transform="translate(-1 -2) scale(.9)" />
        </svg>
      );
    case 'vercel':
      return (
        <svg {...shared}>
          <path d="M16 4 30 28H2L16 4Z" fill="currentColor" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...shared}>
          <g fill="currentColor">
            <rect x="6" y="10" width="4" height="4" rx=".4" />
            <rect x="11" y="10" width="4" height="4" rx=".4" />
            <rect x="16" y="10" width="4" height="4" rx=".4" />
            <rect x="11" y="5" width="4" height="4" rx=".4" />
            <rect x="16" y="5" width="4" height="4" rx=".4" />
            <path d="M4 16h21c-.7 6-4.2 9-10.4 9H12C7 25 4 22.2 4 16Z" />
            <path d="M24 15c2-3 4-3 6-1-.9 2.2-2.7 3-5.5 2.6" />
          </g>
        </svg>
      );
    case 'figma':
      return (
        <svg {...shared}>
          <path className="skills-figma-red" d="M11 2h5v10h-5a5 5 0 1 1 0-10Z" />
          <path className="skills-figma-orange" d="M16 2h5a5 5 0 1 1 0 10h-5V2Z" />
          <path className="skills-figma-purple" d="M11 12h5v10h-5a5 5 0 1 1 0-10Z" />
          <path className="skills-figma-blue" d="M16 12h5a5 5 0 1 1 0 10h-5V12Z" />
          <path className="skills-figma-green" d="M11 22h5v5a5 5 0 1 1-5-5Z" />
        </svg>
      );
    case 'gsap':
      return (
        <svg {...shared}>
          <text className="skills-icon-gsap" x="16" y="21" textAnchor="middle">GSAP</text>
        </svg>
      );
    default:
      return <svg {...shared} />;
  }
}

function ToolTile({ tool, revealDelay }) {
  return (
    <article
      className="skills-tool"
      tabIndex={0}
      style={{
        '--tool-brand': tool.brand,
        '--tool-icon': tool.icon === 'vercel' || tool.icon === 'express' ? '#F8FAFC' : tool.brand,
        '--tool-hover-ink': tool.ink || '#F8FAFC',
        '--reveal-delay': `${revealDelay}s`
      }}
      aria-label={tool.name}
    >
      <ToolIcon type={tool.icon} />
      <span className="skills-tool-name">{tool.name}</span>
    </article>
  );
}

function SkillsMarquee({ variant, trackRef }) {
  return (
    <div className={`skills-marquee skills-marquee-${variant}`}>
      <div className="skills-marquee-track" ref={trackRef}>
        {[0, 1].map((copy) => (
          <div
            className="skills-marquee-sequence"
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {allTools.map((tool, index) => (
              <span className="skills-marquee-chip" key={`${copy}-${tool.name}-${index}`}>
                <ToolIcon
                  type={tool.icon}
                  className={`skills-marquee-icon${variant === 'cyan' ? ' skills-marquee-icon--mono' : ''}`}
                  style={{
                    '--tool-brand': tool.brand,
                    color: variant === 'cyan'
                      ? '#01010D'
                      : ['next', 'express', 'github', 'vercel'].includes(tool.icon)
                        ? '#F8FAFC'
                        : tool.brand
                  }}
                />
                {tool.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const firstMarqueeRef = useRef(null);
  const secondMarqueeRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorPositionRef = useRef({ x: 0, y: 0 });
  const cursorTargetRef = useRef({ x: 0, y: 0 });
  const cursorFrameRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tracks = [firstMarqueeRef.current, secondMarqueeRef.current].filter(Boolean);
    if (!tracks.length) return undefined;

    const setDurations = () => {
      tracks.forEach((track) => {
        const sequenceWidth = track.scrollWidth / 2;
        if (sequenceWidth > 0) {
          track.style.setProperty('--marquee-duration', `${sequenceWidth / 20}s`);
        }
      });
    };

    setDurations();
    const observer = new ResizeObserver(setDurations);
    tracks.forEach((track) => observer.observe(track));
    window.addEventListener('resize', setDurations);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', setDurations);
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mousePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateCursorAvailability = () => {
      setCursorEnabled(mousePointer.matches && !reducedMotion.matches);
      if (reducedMotion.matches || !mousePointer.matches) {
        setCursorVisible(false);
      }
    };

    updateCursorAvailability();
    reducedMotion.addEventListener('change', updateCursorAvailability);
    mousePointer.addEventListener('change', updateCursorAvailability);

    return () => {
      reducedMotion.removeEventListener('change', updateCursorAvailability);
      mousePointer.removeEventListener('change', updateCursorAvailability);
    };
  }, []);

  useEffect(() => {
    if (cursorEnabled || cursorFrameRef.current === null) return undefined;
    cancelAnimationFrame(cursorFrameRef.current);
    cursorFrameRef.current = null;
    return undefined;
  }, [cursorEnabled]);

  useEffect(() => () => {
    if (cursorFrameRef.current !== null) cancelAnimationFrame(cursorFrameRef.current);
  }, []);

  const animateCursor = () => {
    if (!cursorEnabled || cursorFrameRef.current !== null) return;

    const step = () => {
      const current = cursorPositionRef.current;
      const target = cursorTargetRef.current;
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }

      if (Math.abs(target.x - current.x) > 0.35 || Math.abs(target.y - current.y) > 0.35) {
        cursorFrameRef.current = requestAnimationFrame(step);
      } else {
        cursorFrameRef.current = null;
      }
    };

    cursorFrameRef.current = requestAnimationFrame(step);
  };

  const handleSkillsPointerMove = (event) => {
    if (!cursorEnabled || event.pointerType !== 'mouse') return;

    cursorTargetRef.current = { x: event.clientX, y: event.clientY };
    setCursorVisible(true);

    const target = event.target instanceof Element
      ? event.target.closest('.skills-tool, .skills-marquee-chip')
      : null;
    setCursorMode(target?.matches('.skills-tool') ? 'tile' : target ? 'marquee' : 'default');
    animateCursor();
  };

  const handleSkillsPointerLeave = () => {
    setCursorVisible(false);
    setCursorMode('default');
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`skills-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="skills-heading"
      onPointerMove={handleSkillsPointerMove}
      onPointerLeave={handleSkillsPointerLeave}
    >
      <div
        ref={cursorRef}
        className={`skills-cursor skills-cursor--${cursorMode}${cursorEnabled && cursorVisible ? ' is-visible' : ''}`}
        aria-hidden="true"
      >
        <span className="skills-cursor-disc" />
      </div>
      <div className="skills-section-inner">
        <p className="skills-eyebrow">
          <span aria-hidden="true">•</span>
          THE STACK
        </p>

        <div className="skills-heading-block">
          <h2 className="skills-heading" id="skills-heading">
            <span className="skills-heading-line">
              <span className="skills-heading-word" style={{ '--word-order': 0 }}>TOOLS</span>
              <span className="skills-heading-word" style={{ '--word-order': 1 }}>I</span>
            </span>
            <span className="skills-heading-line">
              <span className="skills-heading-word skills-heading-ship" style={{ '--word-order': 2 }}>ship</span>
              <span className="skills-heading-word" style={{ '--word-order': 3 }}>WITH</span>
            </span>
            <span className="skills-heading-line skills-heading-muted">
              <span className="skills-heading-word" style={{ '--word-order': 4 }}>EVERY</span>
              <span className="skills-heading-word" style={{ '--word-order': 5 }}>DAY</span>
            </span>
          </h2>
          <p className="skills-intro-copy">
            Twenty tools across the whole path, from design to deploy. Hover a tile to see it in its own colour.
          </p>
        </div>

        <div className="skills-heading-divider" />

        <div className="skills-groups">
          {skillGroups.map((group, groupIndex) => (
            <section className="skills-group" key={group.number} aria-labelledby={`skills-group-${group.number}`}>
              <div
                className="skills-group-label"
                style={{ '--group-delay': `${groupIndex * 0.12}s` }}
              >
                <span className="skills-group-number">{group.number}</span>
                <h3 id={`skills-group-${group.number}`}>{group.title}</h3>
                <p>{group.description}</p>
              </div>
              <div className="skills-tools-grid">
                {group.tools.map((tool, toolIndex) => (
                  <ToolTile
                    key={tool.name}
                    tool={tool}
                    revealDelay={groupIndex * 0.12 + toolIndex * 0.06}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="skills-marquees" aria-label="All technologies">
          <SkillsMarquee variant="glass" trackRef={firstMarqueeRef} />
          <SkillsMarquee variant="cyan" trackRef={secondMarqueeRef} />
        </div>
      </div>
    </section>
  );
}
