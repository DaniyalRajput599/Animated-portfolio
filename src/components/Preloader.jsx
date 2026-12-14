import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [active, setActive] = useState(true);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const portalRef = useRef(null);

  useEffect(() => {
    const safety = setTimeout(() => setActive(false), 3500);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => setActive(false),
      });

      tl.set([titleRef.current, subRef.current], { opacity: 0, y: 30 })
        .fromTo(
          containerRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3 },
        )
        .to(subRef.current, { opacity: 1, y: 0, duration: 0.4 })
        .to(titleRef.current, { opacity: 1, y: 0, duration: 0.5 })
        .to(portalRef.current, {
          scale: 14,
          duration: 1.3,
          ease: "power4.inOut",
          transformOrigin: "50% 50%",
        })
        .to(
          [titleRef.current, subRef.current],
          { opacity: 0, y: -10, duration: 0.4, stagger: 0.05 },
          "-=0.6",
        )
        .to(containerRef.current, { opacity: 0, duration: 0.6 });
    }, containerRef);

    return () => { clearTimeout(safety); ctx.revert(); };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-[#09090B] text-[#FAFAFA] flex items-center justify-center overflow-hidden"
    >
      <div className="text-center px-4">
        <h2
          ref={subRef}
          className="text-sm sm:text-base md:text-lg tracking-[0.25em] text-[#71717A] mb-4 uppercase font-mono"
        >
          Welcome to my Portfolio
        </h2>
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-[8rem] font-black tracking-tight select-none leading-[0.95]"
          style={{ maxWidth: "90vw", margin: "0 auto" }}
        >
          PORTFOLI
          <span
            ref={portalRef}
            className="inline-block text-[#7d6ced] origin-center"
          >
            O
          </span>
        </h1>
      </div>
    </div>
  );
}
