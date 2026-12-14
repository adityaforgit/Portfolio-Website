import React, { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

export default function MissionTunnelSection({ navigate }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const imagesRef = useRef({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressState, setProgressState] = useState(0);

  // Preload project cover images for canvas 3D tunnel projection
  useEffect(() => {
    PROJECTS.forEach((p) => {
      const img = new Image();
      img.src = p.coverImage;
      imagesRef.current[p.slug] = img;
    });
  }, []);

  // Scroll listener mapping container progress -> activeIndex
  useEffect(() => {
    let rafId = null;

    const update = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const passed = Math.max(0, -rect.top);
      const p = Math.max(0, Math.min(1, passed / scrollable));
      progressRef.current = p;
      setProgressState(p);

      const idx = Math.min(
        PROJECTS.length - 1,
        Math.max(0, Math.floor(p * PROJECTS.length))
      );
      setActiveIndex(idx);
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

  // 3D Wireframe Tunnel + Flying Mission Frames Canvas Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let animId = null;
    let time = 0;

    const render = () => {
      time += 0.016;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear void
      ctx.fillStyle = '#07080a';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.63;
      const cy = height * 0.44;
      const p = progressRef.current;
      const travel = p * 5.2; // Tunnel travel distance

      // Perspective helper
      const project = (x, y, z) => {
        const focal = Math.min(width, height) * 0.85;
        const scale = focal / Math.max(0.18, z);
        return {
          sx: cx + x * scale,
          sy: cy + y * scale,
          scale,
        };
      };

      // 1. Floor & Ceiling Perspective Grid Lines
      const halfW = 1.65;
      const halfH = 1.05;
      ctx.strokeStyle = 'rgba(237, 237, 240, 0.08)';
      ctx.lineWidth = 1;
      for (let gx = -4; gx <= 4; gx++) {
        const xVal = (gx / 4) * halfW;
        const nearB = project(xVal, halfH, 0.35);
        const farB = project(xVal, halfH, 6.5);
        ctx.beginPath();
        ctx.moveTo(nearB.sx, nearB.sy);
        ctx.lineTo(farB.sx, farB.sy);
        ctx.stroke();

        const nearT = project(xVal, -halfH, 0.35);
        const farT = project(xVal, -halfH, 6.5);
        ctx.beginPath();
        ctx.moveTo(nearT.sx, nearT.sy);
        ctx.lineTo(farT.sx, farT.sy);
        ctx.stroke();
      }

      // 2. Receding Rectangular Tunnel Ribs
      const ribCount = 14;
      const ribSpacing = 0.48;
      const ribOffset = travel % ribSpacing;

      for (let i = ribCount; i >= 0; i--) {
        const z = 0.35 + i * ribSpacing - ribOffset;
        if (z < 0.22) continue;
        const tl = project(-halfW, -halfH, z);
        const br = project(halfW, halfH, z);
        const rw = br.sx - tl.sx;
        const rh = br.sy - tl.sy;

        const isAccent = (i + Math.floor(travel / ribSpacing)) % 4 === 0;
        const alpha = Math.max(0.04, Math.min(0.45, 1 - z / 6.8));

        ctx.strokeStyle = isAccent
          ? `rgba(255, 90, 31, ${alpha * 0.72})`
          : `rgba(237, 237, 240, ${alpha * 0.25})`;
        ctx.lineWidth = isAccent ? 1.4 : 1;
        ctx.strokeRect(tl.sx, tl.sy, rw, rh);
      }

      // 3. Holo Cyan Speed Streaks on Side Walls
      for (let s = 0; s < 10; s++) {
        const side = s % 2 === 0 ? -1 : 1;
        const laneY = ((s * 0.37) % 1.4) - 0.7;
        const zBase = ((s * 0.71 - travel * 1.4 - time * 0.35) % 5.5 + 5.5) % 5.5 + 0.45;
        const p1 = project(side * halfW * 0.96, laneY, zBase);
        const p2 = project(side * halfW * 0.96, laneY, zBase + 0.38);
        ctx.strokeStyle = 'rgba(49, 168, 255, 0.45)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      }

      // 4. Flying Mission Cards along Z-Axis
      const total = PROJECTS.length;
      const continuousIdx = p * (total - 1);

      const cardsToDraw = PROJECTS.map((proj, idx) => {
        const delta = idx - continuousIdx; // 0 = right in focus
        const z = 1.25 + delta * 1.15;
        return { proj, idx, delta, z };
      })
        .filter((c) => c.z > 0.32 && c.z < 6.4)
        .sort((a, b) => b.z - a.z); // Painter's algorithm: far to near

      cardsToDraw.forEach(({ proj, idx, delta, z }) => {
        const isCurrent = Math.abs(delta) < 0.48;
        const xOffset = (idx % 2 === 0 ? 0.16 : 0.04) + delta * 0.16;
        const yOffset = -0.06 + (idx % 2 === 0 ? -0.04 : 0.03);

        const cardW = 1.08;
        const cardH = 0.68;
        const tl = project(xOffset - cardW / 2, yOffset - cardH / 2, z);
        const br = project(xOffset + cardW / 2, yOffset + cardH / 2, z);
        const w = br.sx - tl.sx;
        const h = br.sy - tl.sy;

        const opacity = Math.max(0.1, Math.min(1, 1.15 - Math.abs(delta) * 0.42));

        ctx.save();
        ctx.globalAlpha = opacity;

        // Card dark frame
        ctx.fillStyle = '#0e1013';
        ctx.fillRect(tl.sx, tl.sy, w, h);

        // Project screenshot inside frame
        const img = imagesRef.current[proj.slug];
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(tl.sx + 2, tl.sy + 2, Math.max(0, w - 4), Math.max(0, h - 4));
          ctx.clip();

          // Cover fit
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const boxRatio = w / h;
          let dw = w;
          let dh = h;
          let dx = tl.sx;
          let dy = tl.sy;
          if (imgRatio > boxRatio) {
            dw = h * imgRatio;
            dx = tl.sx - (dw - w) / 2;
          } else {
            dh = w / imgRatio;
            dy = tl.sy;
          }
          ctx.filter = isCurrent ? 'grayscale(25%) contrast(1.08)' : 'grayscale(90%) brightness(0.65)';
          ctx.drawImage(img, dx, dy, dw, dh);
          ctx.filter = 'none';

          // Subtle scanline overlay on active card
          ctx.fillStyle = 'rgba(7, 8, 10, 0.22)';
          ctx.fillRect(tl.sx, tl.sy, w, h);
          ctx.restore();
        }

        // Crisp Signal Border on active record, hairline on others
        ctx.strokeStyle = isCurrent
          ? '#ff5a1f'
          : 'rgba(237, 237, 240, 0.24)';
        ctx.lineWidth = isCurrent ? 2 : 1;
        ctx.strokeRect(tl.sx, tl.sy, w, h);

        // Holo corner badge inside card
        if (w > 110) {
          ctx.fillStyle = 'rgba(7, 8, 10, 0.85)';
          ctx.fillRect(tl.sx + 10, tl.sy + 10, 88, 22);
          ctx.strokeStyle = isCurrent ? 'rgba(255, 90, 31, 0.7)' : 'rgba(237, 237, 240, 0.2)';
          ctx.lineWidth = 1;
          ctx.strokeRect(tl.sx + 10, tl.sy + 10, 88, 22);
          ctx.fillStyle = isCurrent ? '#ff5a1f' : '#ededf0';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText(`FILE ${proj.code}`, tl.sx + 18, tl.sy + 24);
        }

        ctx.restore();
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const currentProject = PROJECTS[activeIndex];

  const jumpToRecord = (idx) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    const targetP = PROJECTS.length > 1 ? idx / (PROJECTS.length - 1) : 0;
    window.scrollTo({
      top: top + targetP * scrollable,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={containerRef}
      id="works"
      className="relative w-full h-[360vh] min-h-[2400px] bg-void border-b border-[rgba(237,237,240,0.12)]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden pt-[72px]">
        {/* Fullscreen 3D Tunnel Canvas */}
        <canvas
          ref={canvasRef}
          onClick={() => navigate(`/work/${currentProject.slug}`)}
          className="absolute inset-0 w-full h-full cursor-pointer"
          title={`Open ${currentProject.title} Case File`}
        />

        {/* Subtle Left & Bottom Gradient Scrim for Foreground Readout Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-[#07080a]/25 to-[#07080a]/65 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a]/95 via-[#07080a]/55 to-transparent pointer-events-none" />

        {/* HUD Overlay Layer */}
        <div className="relative z-10 max-w-stage mx-auto h-full px-5 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col justify-between pointer-events-none">
          {/* Top Eyebrow Bar */}
          <div className="flex items-center justify-between pointer-events-auto">
            <div className="hud-mono flex items-center gap-3">
              <span className="text-signal">//</span>
              <span className="text-[rgba(237,237,240,0.72)]">MISSION FILES</span>
              <span className="text-[rgba(237,237,240,0.35)]">
                0{PROJECTS.length} RECORDS
              </span>
            </div>

            <a
              href="/work"
              onClick={(e) => {
                e.preventDefault();
                navigate('/work');
              }}
              className="hud-mono px-3 py-1.5 border border-[rgba(237,237,240,0.2)] bg-[#07080a]/80 text-ink hover:border-signal hover:text-signal transition-colors"
            >
              FULL ARCHIVE ↗
            </a>
          </div>

          {/* Center-Right Scrubber (7/5 Ticks) */}
          <div className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 flex flex-col items-end gap-3 pointer-events-auto">
            {PROJECTS.map((proj, idx) => {
              const isAct = idx === activeIndex;
              return (
                <button
                  key={proj.slug}
                  onClick={() => jumpToRecord(idx)}
                  className="group flex items-center gap-2 py-1 cursor-pointer"
                  title={proj.title}
                >
                  <span
                    className={`hud-mono transition-opacity ${
                      isAct
                        ? 'text-signal opacity-100'
                        : 'text-[rgba(237,237,240,0.4)] opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {proj.code}
                  </span>
                  <span
                    className={`h-[2px] transition-all duration-300 ${
                      isAct
                        ? 'w-7 bg-signal'
                        : 'w-3 bg-[rgba(237,237,240,0.28)] group-hover:w-5 group-hover:bg-ink'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom-Left Active Record Readout */}
          <div className="max-w-xl space-y-3 pointer-events-auto">
            <div className="flex items-end gap-4">
              <span
                className="font-display font-black display-stroke-signal leading-none"
                style={{ fontSize: 'clamp(44px, 6vw, 84px)' }}
              >
                {currentProject.code}
              </span>
              <div className="pb-1.5 space-y-1">
                <span className="hud-mono text-holo block">
                  {currentProject.badge}
                </span>
                <span className="hud-mono text-[rgba(237,237,240,0.58)] block">
                  {currentProject.discipline} · {currentProject.year}
                </span>
              </div>
            </div>

            <h2
              className="font-display font-black uppercase text-ink tracking-[-0.01em] leading-[0.88]"
              style={{ fontSize: 'clamp(46px, 6.5vw, 96px)' }}
            >
              {currentProject.title}
            </h2>

            <p className="font-sans text-sm sm:text-base text-[rgba(237,237,240,0.75)] max-w-md leading-relaxed">
              {currentProject.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => navigate(`/work/${currentProject.slug}`)}
                className="hud-mono px-4 py-2 bg-signal text-void font-bold hover:bg-[#ff7340] transition-colors cursor-pointer"
              >
                OPEN CASE FILE ↗
              </button>
              {currentProject.links[0] && (
                <a
                  href={currentProject.links[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hud-mono px-4 py-2 border border-[rgba(237,237,240,0.22)] bg-[#07080a]/80 text-ink hover:border-holo hover:text-holo transition-colors"
                >
                  {currentProject.links[0].label} ↗
                </a>
              )}
              <span className="hud-mono text-[rgba(237,237,240,0.42)]">
                SCROLL TUNNEL ({String(Math.round(progressState * 100)).padStart(3, '0')}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
