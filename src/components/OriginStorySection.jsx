import React, { useEffect, useRef, useState } from 'react';
import { ORIGIN_STORY } from '../data/portfolioData';

export default function OriginStorySection() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const passed = Math.max(0, -rect.top);
      setProgress(Math.max(0, Math.min(1, passed / scrollable)));
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const { tokens, stops } = ORIGIN_STORY;
  const pctText = String(Math.round(progress * 100)).padStart(3, '0');

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[175vh] min-h-[1150px] bg-void border-b border-[rgba(237,237,240,0.12)]"
    >
      <div className="sticky top-0 h-screen w-full pt-[96px] sm:pt-[112px] pb-10 sm:pb-14 px-5 sm:px-8 lg:px-12 flex flex-col justify-between max-w-stage mx-auto">
        {/* Top Eyebrow Row */}
        <div className="flex items-center justify-between">
          <div className="hud-mono flex items-center gap-2">
            <span className="text-signal">//</span>
            <span className="text-[rgba(237,237,240,0.68)]">ORIGIN STORY</span>
          </div>
          <div className="hud-mono text-[rgba(237,237,240,0.55)]">
            {pctText}%
          </div>
        </div>

        {/* Center Scroll-Scrubbed Statement */}
        <div className="my-auto max-w-5xl">
          <p
            className="font-sans font-medium tracking-[-0.035em] leading-[1.08]"
            style={{ fontSize: 'clamp(26px, 4.1vw, 62px)' }}
          >
            {tokens.map((tok, i) => {
              const tokenThreshold = (i / tokens.length) * 0.88;
              const active = progress >= tokenThreshold;
              return (
                <React.Fragment key={i}>
                  <span
                    className={`transition-colors duration-200 ${
                      active
                        ? tok.em
                          ? 'signal-em'
                          : 'text-ink'
                        : 'text-[rgba(237,237,240,0.12)]'
                    }`}
                  >
                    {tok.text}
                  </span>{' '}
                </React.Fragment>
              );
            })}
          </p>
        </div>

        {/* Bottom 4-Stop Timeline Bar */}
        <div className="pb-2 space-y-4">
          <div className="relative w-full h-px bg-[rgba(237,237,240,0.13)]">
            <div
              className="absolute top-0 left-0 h-px bg-signal origin-left transition-transform duration-75"
              style={{
                width: '100%',
                transform: `scaleX(${Math.max(0.01, progress)})`,
              }}
            />

            {/* Milestone Stops */}
            <div className="grid grid-cols-4 relative -top-[5px]">
              {stops.map((stop, idx) => {
                const reached = progress >= stop.threshold;
                const align =
                  idx === 0
                    ? 'items-start text-left'
                    : idx === stops.length - 1
                    ? 'items-end text-right'
                    : 'items-center text-center';
                return (
                  <div key={stop.label} className={`flex flex-col ${align}`}>
                    <span
                      className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                        reached
                          ? 'bg-signal border-signal shadow-[0_0_12px_rgba(255,90,31,0.8)]'
                          : 'bg-void border-signal/70'
                      }`}
                    />
                    <span
                      className={`hud-mono mt-3 transition-colors duration-300 ${
                        reached ? 'text-ink' : 'text-[rgba(237,237,240,0.38)]'
                      }`}
                    >
                      {stop.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
