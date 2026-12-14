import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import SuitUpCanvas from './SuitUpCanvas';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789>#*';

function scrambleWord(from, to, t) {
  // t in [0, 1]
  if (t <= 0.05) return from;
  if (t >= 0.95) return to;
  const maxLen = Math.max(from.length, to.length);
  let out = '';
  for (let i = 0; i < maxLen; i++) {
    const threshold = (i + 0.5) / maxLen;
    if (t > threshold + 0.22) {
      if (i < to.length) out += to[i];
    } else if (t > threshold - 0.18) {
      const idx = Math.floor((t * 173 + i * 31) % SCRAMBLE_CHARS.length);
      out += SCRAMBLE_CHARS[idx];
    } else {
      if (i < from.length) out += from[i];
    }
  }
  return out;
}

export default function HeroSuitUp({ navigate }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const passed = Math.max(0, -rect.top);
      const p = Math.max(0, Math.min(1, passed / scrollable));
      setProgress(p);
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

  const topWord = scrambleWord(
    PROFILE.civilianNameTop,
    PROFILE.alterNameTop,
    Math.max(0, Math.min(1, (progress - 0.18) / 0.5))
  );
  const bottomWord = scrambleWord(
    PROFILE.civilianNameBottom,
    PROFILE.alterNameBottom,
    Math.max(0, Math.min(1, (progress - 0.28) / 0.52))
  );

  const integrityPct = String(Math.round(progress * 100)).padStart(3, '0');
  const statusLabel =
    progress < 0.08 ? 'CIVILIAN' : progress < 0.92 ? 'TRANSFORMING' : 'SUITED';
  const fileLabel = progress > 0.55 ? 'FILE 001 / ALTER EGO' : 'FILE 001 / CIVILIAN';

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[215vh] min-h-[1400px] bg-void border-b border-[rgba(237,237,240,0.12)]"
    >
      {/* Sticky 100vh Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden pt-[72px] flex items-center justify-center">
        {/* Faint Topographic Contour Lines SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-100,220 C240,120 420,380 760,260 C1100,140 1280,320 1560,180"
            stroke="#ededf0"
            strokeWidth="1"
          />
          <path
            d="M-100,310 C220,210 460,450 780,330 C1120,210 1300,390 1560,270"
            stroke="#ededf0"
            strokeWidth="1"
          />
          <path
            d="M-100,420 C260,330 490,540 810,430 C1140,320 1310,490 1560,380"
            stroke="#ededf0"
            strokeWidth="1"
          />
          <path
            d="M-100,560 C280,470 520,660 850,560 C1160,460 1340,610 1560,520"
            stroke="#ededf0"
            strokeWidth="1"
          />
          <path
            d="M120,960 C320,720 620,780 860,640 C1090,505 1290,690 1490,610"
            stroke="#ededf0"
            strokeWidth="1"
          />
        </svg>

        {/* Background Layer: Outlined Giant Top Name */}
        <div className="absolute inset-0 flex items-start justify-center pt-[13vh] sm:pt-[11vh] pointer-events-none select-none z-0 overflow-hidden">
          <h1
            className="font-display font-black uppercase display-stroke tracking-[-0.01em] leading-[0.8] whitespace-nowrap"
            style={{ fontSize: 'clamp(74px, 21vw, 370px)' }}
          >
            {topWord}
          </h1>
        </div>

        {/* Center Portrait Stage (Suit-Up Canvas) */}
        <div className="relative z-10 h-[76vh] sm:h-[82vh] aspect-[2/3] max-w-[92vw] flex items-center justify-center">
          <SuitUpCanvas progress={progress} mode="seam" />
        </div>

        {/* Foreground Layer: Solid Signal Bottom Name overlapping lower-right */}
        <div className="absolute inset-0 flex items-end justify-end pb-[12vh] sm:pb-[9vh] pr-4 sm:pr-10 pointer-events-none select-none z-20 overflow-hidden">
          <span
            className="font-display font-black uppercase text-signal tracking-[-0.01em] leading-[0.8] whitespace-nowrap"
            style={{ fontSize: 'clamp(74px, 21vw, 370px)' }}
          >
            {bottomWord}
          </span>
        </div>

        {/* HUD Viewfinder Frame & Corner L-Brackets */}
        <div className="absolute inset-x-4 sm:inset-x-8 lg:inset-x-12 top-[92px] bottom-5 sm:bottom-8 pointer-events-none z-30">
          {/* 4 Corner L-Brackets in #ff5a1f */}
          <span className="absolute top-0 left-0 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-signal" />
          <span className="absolute top-0 right-0 w-5 h-5 border-t-[1.5px] border-r-[1.5px] border-signal" />
          <span className="absolute bottom-0 left-0 w-5 h-5 border-b-[1.5px] border-l-[1.5px] border-signal" />
          <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-signal" />

          {/* Top-Left: File Identity */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-2.5">
            <span
              className={`w-2 h-2 rounded-full ${
                progress > 0.55 ? 'bg-holo' : 'bg-signal'
              } animate-pulse`}
            />
            <span className="hud-mono text-ink/90">{fileLabel}</span>
          </div>

          {/* Top-Right: Coordinates */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-right">
            <span className="hud-mono text-[rgba(237,237,240,0.62)] block">
              {PROFILE.coordinates}
            </span>
            <span className="hud-mono text-[rgba(237,237,240,0.42)] hidden sm:block">
              KOLKATA · IN
            </span>
          </div>

          {/* Bottom-Left: Bio & Quick Links */}
          <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 max-w-[270px] sm:max-w-[320px] pointer-events-auto space-y-3">
            <p className="font-sans text-xs sm:text-sm leading-relaxed text-[rgba(237,237,240,0.78)] bg-[#07080a]/75 backdrop-blur-sm p-2.5 border border-[rgba(237,237,240,0.1)]">
              {PROFILE.shortBio}
            </p>
            <div className="flex items-center gap-2">
              <a
                href="/work"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/work');
                }}
                className="hud-mono px-3 py-1.5 bg-signal text-void font-bold hover:bg-[#ff7340] transition-colors"
              >
                CASE FILES ↗
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hud-mono px-3 py-1.5 border border-[rgba(237,237,240,0.22)] bg-[#07080a]/80 text-ink hover:border-holo hover:text-holo transition-colors"
              >
                RESUME PDF ↗
              </a>
            </div>
          </div>

          {/* Bottom-Center: Scroll Prompt */}
          <div
            className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-2 transition-opacity duration-300"
            style={{ opacity: Math.max(0, 1 - progress * 2.5) }}
          >
            <span className="hud-mono text-[rgba(237,237,240,0.55)]">
              SCROLL TO SUIT UP
            </span>
            <span className="w-px h-7 bg-gradient-to-b from-signal to-transparent" />
          </div>

          {/* Bottom-Right: Suit Integrity & Status */}
          <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-36 sm:w-48 bg-[#07080a]/80 backdrop-blur-sm p-2.5 border border-[rgba(237,237,240,0.12)] space-y-2">
            <div className="flex items-center justify-between hud-mono">
              <span className="text-[rgba(237,237,240,0.55)]">SUIT INTEGRITY</span>
              <span className="text-ink font-bold">{integrityPct}%</span>
            </div>
            <div className="w-full h-[3px] bg-[rgba(237,237,240,0.14)] overflow-hidden">
              <div
                className="h-full bg-signal origin-left transition-transform duration-75"
                style={{ transform: `scaleX(${Math.max(0.03, progress)})` }}
              />
            </div>
            <div className="flex items-center justify-between hud-mono">
              <span className="text-[rgba(237,237,240,0.5)]">STATUS</span>
              <span
                className={`font-bold ${
                  statusLabel === 'CIVILIAN'
                    ? 'text-[rgba(237,237,240,0.72)]'
                    : 'text-holo'
                }`}
              >
                {statusLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
