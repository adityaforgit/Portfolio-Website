import React, { useEffect, useRef, useState } from 'react';

/**
 * HoloImage: renders a grayscale base image overlaid with an interactive <canvas>
 * performing holographic scanlines, pointer-driven RGB color bloom, and 10px-inset
 * #ff5a1f corner L-brackets.
 */
export default function HoloImage({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  badge = null,
  onClick = null,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, active: false });
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;
    img.onload = () => {
      imgRef.current = img;
      setImgReady(true);
    };
  }, [src]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgReady) return;
    let animId = null;
    let sweep = 0;

    const render = () => {
      sweep = (sweep + 0.008) % 1;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        animId = requestAnimationFrame(render);
        return;
      }
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }

      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const img = imgRef.current;
      const { x, y, active } = pointerRef.current;

      // 1. Pointer-driven Color Bloom Reveal
      if (active && img) {
        const cx = x * w;
        const cy = y * h;
        const radius = Math.max(110, Math.min(w, h) * 0.34);

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.clip();

        // Cover-fit color image inside circular bloom
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const boxRatio = w / h;
        let dw = w;
        let dh = h;
        let dx = 0;
        let dy = 0;
        if (imgRatio > boxRatio) {
          dw = h * imgRatio;
          dx = -(dw - w) / 2;
        } else {
          dh = w / imgRatio;
          dy = 0;
        }
        ctx.drawImage(img, dx, dy, dw, dh);

        // Subtle cyan/orange chromatic rim
        const rimGrad = ctx.createRadialGradient(cx, cy, radius * 0.45, cx, cy, radius);
        rimGrad.addColorStop(0, 'rgba(49, 168, 255, 0)');
        rimGrad.addColorStop(0.85, 'rgba(49, 168, 255, 0.18)');
        rimGrad.addColorStop(1, 'rgba(255, 90, 31, 0.35)');
        ctx.fillStyle = rimGrad;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();

        // Reticle ring
        ctx.strokeStyle = 'rgba(255, 90, 31, 0.72)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 2. Holographic horizontal scanlines
      ctx.fillStyle = 'rgba(7, 8, 10, 0.16)';
      for (let sy = 0; sy < h; sy += 4) {
        ctx.fillRect(0, sy, w, 1);
      }

      // 3. Sweeping holo scan beam
      const beamY = sweep * h;
      const beamGrad = ctx.createLinearGradient(0, beamY - 26, 0, beamY + 6);
      beamGrad.addColorStop(0, 'rgba(49, 168, 255, 0)');
      beamGrad.addColorStop(0.8, 'rgba(49, 168, 255, 0.16)');
      beamGrad.addColorStop(1, 'rgba(49, 168, 255, 0.48)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, beamY - 26, w, 32);

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [imgReady]);

  const handleMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      active: true,
    };
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
      onClick={onClick}
      className={`relative w-full ${aspectClass} bg-surface border border-[rgba(237,237,240,0.12)] overflow-hidden group ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      {/* Grayscale Base Image */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover object-top grayscale contrast-110 brightness-90 transition-transform duration-500 group-hover:scale-[1.02]"
        loading="lazy"
      />

      {/* Interactive Holo Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* 10px-inset #ff5a1f Corner L-Brackets */}
      <div className="absolute inset-[10px] pointer-events-none z-20">
        <span className="absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-signal opacity-70 group-hover:opacity-100 transition-opacity" />
        <span className="absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-signal opacity-70 group-hover:opacity-100 transition-opacity" />
        <span className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-signal opacity-70 group-hover:opacity-100 transition-opacity" />
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-signal opacity-70 group-hover:opacity-100 transition-opacity" />
      </div>

      {badge && (
        <div className="absolute top-5 left-5 z-20 px-2.5 py-1 bg-[#07080a]/85 border border-[rgba(237,237,240,0.18)] hud-mono text-signal">
          {badge}
        </div>
      )}
    </div>
  );
}
