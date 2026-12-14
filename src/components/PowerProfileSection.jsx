import React, { useEffect, useRef, useState } from 'react';
import { POWERS } from '../data/portfolioData';

const AXES = [
  { key: 'CLA', label: 'CLARITY' },
  { key: 'SPE', label: 'SPEED' },
  { key: 'SYS', label: 'SYSTEMS' },
  { key: 'CRA', label: 'CRAFT' },
  { key: 'RAN', label: 'RANGE' },
];

export default function PowerProfileSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const canvasRef = useRef(null);
  const animatedStatsRef = useRef({ ...POWERS[0].stats });
  const targetStatsRef = useRef({ ...POWERS[0].stats });

  useEffect(() => {
    targetStatsRef.current = { ...POWERS[activeIdx].stats };
  }, [activeIdx]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let animId = null;
    let angle = 0;

    const render = () => {
      angle += 0.015;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.min(canvas.clientWidth || 360, 420);
      if (canvas.width !== size * dpr || canvas.height !== size * dpr) {
        canvas.width = size * dpr;
        canvas.height = size * dpr;
      }

      // Smooth lerp toward target stats
      const cur = animatedStatsRef.current;
      const tgt = targetStatsRef.current;
      AXES.forEach(({ key }) => {
        cur[key] += (tgt[key] - cur[key]) * 0.12;
      });

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2 + 6;
      const maxR = size * 0.34;
      const sides = AXES.length;
      const step = (Math.PI * 2) / sides;
      const startAngle = -Math.PI / 2;

      // 1. Concentric Pentagon Gridlines
      [0.25, 0.5, 0.75, 1].forEach((ring) => {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const a = startAngle + i * step;
          const x = cx + Math.cos(a) * maxR * ring;
          const y = cy + Math.sin(a) * maxR * ring;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle =
          ring === 1 ? 'rgba(237, 237, 240, 0.22)' : 'rgba(237, 237, 240, 0.09)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // 2. Spokes + Axis Labels
      AXES.forEach((axis, i) => {
        const a = startAngle + i * step;
        const x = cx + Math.cos(a) * maxR;
        const y = cy + Math.sin(a) * maxR;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.strokeStyle = 'rgba(237, 237, 240, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const lx = cx + Math.cos(a) * (maxR + 22);
        const ly = cy + Math.sin(a) * (maxR + 22);
        ctx.fillStyle = 'rgba(237, 237, 240, 0.58)';
        ctx.font = '400 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(axis.label, lx, ly);
      });

      // 3. Rotating Holo Cyan Sweep Beam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, angle - 0.45, angle);
      ctx.closePath();
      const sweepGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
      sweepGrad.addColorStop(0, 'rgba(49, 168, 255, 0.02)');
      sweepGrad.addColorStop(1, 'rgba(49, 168, 255, 0.24)');
      ctx.fillStyle = sweepGrad;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
      ctx.strokeStyle = 'rgba(49, 168, 255, 0.72)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // 4. Signal Orange Power Polygon
      const pts = AXES.map((axis, i) => {
        const val = cur[axis.key] / 100;
        const a = startAngle + i * step;
        return {
          x: cx + Math.cos(a) * maxR * val,
          y: cy + Math.sin(a) * maxR * val,
        };
      });

      ctx.beginPath();
      pts.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 90, 31, 0.22)';
      ctx.fill();
      ctx.strokeStyle = '#ff5a1f';
      ctx.lineWidth = 2;
      ctx.shadowColor = 'rgba(255, 90, 31, 0.65)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // 5. Vertex Dots
      pts.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ff5a1f';
        ctx.fill();
        ctx.strokeStyle = '#ededf0';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  const currentPower = POWERS[activeIdx];

  return (
    <section className="relative w-full bg-void border-b border-[rgba(237,237,240,0.12)] py-20 sm:py-28">
      <div className="max-w-stage mx-auto px-5 sm:px-8 lg:px-12 space-y-10">
        {/* Eyebrow Header */}
        <div className="flex items-center justify-between">
          <div className="hud-mono flex items-center gap-3">
            <span className="text-signal">//</span>
            <span className="text-[rgba(237,237,240,0.72)]">POWER PROFILE</span>
            <span className="text-[rgba(237,237,240,0.35)]">
              0{POWERS.length} ABILITIES
            </span>
          </div>
          <span className="hud-mono text-[rgba(237,237,240,0.45)] hidden sm:inline">
            SELECT SYSTEM TO SCAN
          </span>
        </div>

        {/* 2-Column Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: 4 Interactive Power Rows */}
          <div className="lg:col-span-7 flex flex-col justify-center border-t border-[rgba(237,237,240,0.12)]">
            {POWERS.map((power, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={power.id}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="group w-full text-left py-6 sm:py-7 border-b border-[rgba(237,237,240,0.12)] flex items-center justify-between gap-4 cursor-pointer transition-all duration-300"
                >
                  <div
                    className={`flex items-baseline gap-4 sm:gap-6 transition-transform duration-300 ${
                      isActive ? 'translate-x-2 sm:translate-x-3' : ''
                    }`}
                  >
                    <span
                      className={`hud-mono transition-colors ${
                        isActive
                          ? 'text-signal'
                          : 'text-[rgba(237,237,240,0.42)] group-hover:text-signal/80'
                      }`}
                    >
                      {power.id}
                    </span>
                    <span
                      className={`font-display font-black uppercase tracking-[-0.01em] leading-[0.9] transition-colors ${
                        isActive
                          ? 'text-ink'
                          : 'text-[rgba(237,237,240,0.38)] group-hover:text-[rgba(237,237,240,0.75)]'
                      }`}
                      style={{ fontSize: 'clamp(34px, 4.6vw, 70px)' }}
                    >
                      {power.name}
                    </span>
                  </div>

                  <span
                    className={`hud-mono px-2.5 py-1 border transition-all ${
                      isActive
                        ? 'text-holo border-holo/40 bg-holo/10 opacity-100'
                        : 'border-transparent opacity-0'
                    }`}
                  >
                    ACTIVE
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Radar Panel */}
          <div className="lg:col-span-5 border border-[rgba(237,237,240,0.12)] bg-surface/60 flex flex-col justify-between">
            {/* Panel Top Bar */}
            <div className="px-5 py-3.5 border-b border-[rgba(237,237,240,0.12)] flex items-center justify-between">
              <span className="hud-mono text-holo">
                SCAN / {currentPower.id}
              </span>
              <span className="hud-mono flex items-center gap-2 text-[rgba(237,237,240,0.72)]">
                <span className="w-1.5 h-1.5 rounded-full bg-holo animate-pulse" />
                LIVE
              </span>
            </div>

            {/* Center 5-Axis Radar Canvas */}
            <div className="p-4 flex items-center justify-center min-h-[290px]">
              <canvas
                ref={canvasRef}
                className="w-full max-w-[340px] aspect-square block"
              />
            </div>

            {/* Bottom Stat Breakdown */}
            <div className="p-5 border-t border-[rgba(237,237,240,0.12)] bg-void/50 space-y-3">
              <div className="hud-mono text-signal font-bold">
                {currentPower.name}
              </div>
              <p className="font-sans text-sm text-[rgba(237,237,240,0.72)] leading-relaxed">
                {currentPower.summary}
              </p>
              <div className="pt-2 border-t border-[rgba(237,237,240,0.1)] flex flex-wrap gap-x-4 gap-y-1 hud-mono text-[rgba(237,237,240,0.68)]">
                {AXES.map(({ key }) => (
                  <span key={key}>
                    {key}{' '}
                    <span className="text-ink font-bold">
                      {String(currentPower.stats[key]).padStart(3, '0')}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
