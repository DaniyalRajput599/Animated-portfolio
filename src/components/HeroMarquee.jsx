import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const badgeStyle = (bg) => ({
  color: 'black',
  background: bg,
  display: 'inline-block',
  padding: 'clamp(4px, 1.2vw, 12px) clamp(12px, 2.5vw, 24px)',
  margin: '0 clamp(6px, 1.5vw, 15px)',
  borderRadius: 'clamp(8px, 1.5vw, 14px)',
  verticalAlign: 'middle',
  fontWeight: 800,
});

export default function HeroMarquee() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const nameBadgeRef = useRef(null);
  const fsdBadgeRef = useRef(null);
  const uiuxBadgeRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const textEl = textRef.current;
      if (!textEl) return;

      const calculateScroll = () => {
        const parentW = textEl.parentElement?.clientWidth || window.innerWidth;
        return Math.max(0, textEl.scrollWidth - parentW + window.innerWidth * 0.15);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${calculateScroll() + window.innerHeight * 0.5}`,
          scrub: 0.05,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        }
      });

      tl.to(textEl, { x: () => -calculateScroll(), ease: 'none' })
        .from(nameBadgeRef.current, { x: 40, opacity: 0, scale: 0.95, duration: 0.3 }, 0.05)
        .from(fsdBadgeRef.current, { x: 50, opacity: 0, scale: 0.95, duration: 0.3 }, 0.15)
        .from(uiuxBadgeRef.current, { y: 25, opacity: 0, scale: 0.95, duration: 0.3 }, 0.25);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div style={{ background: '#01010D', color: 'white', overflow: 'hidden', position: 'relative' }}>
      <section
        ref={sectionRef}
        style={{ height: '100vh', overflow: 'hidden', position: 'relative' }}
      >
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center' }}>
          <h1
            ref={textRef}
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 8.5rem)',
              fontWeight: 900,
              whiteSpace: 'nowrap',
              lineHeight: 1,
              paddingLeft: '5vw',
              paddingRight: '20vw',
              letterSpacing: '-2px',
            }}
          >
            HELLO — MY NAME IS{' '}
            <span ref={nameBadgeRef} style={badgeStyle('#ff9f1c')}>
              {portfolioData.personal.firstName.toUpperCase()}
            </span>
            —{' '}
            <span style={badgeStyle('#F5A0FA')}>CREATIVE DEVELOPER</span>
            —{' '}
            <span ref={fsdBadgeRef} style={badgeStyle('#00CFEB')}>
              FULL STACK DEVELOPER
            </span>
            —{' '}
            <span ref={uiuxBadgeRef} style={badgeStyle('#51EB00')}>
              UI UX DESIGNER
            </span>
          </h1>
        </div>
      </section>
    </div>
  );
}
