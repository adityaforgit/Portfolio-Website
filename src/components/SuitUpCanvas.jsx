import React, { useEffect, useRef, useState } from 'react';
import artwork from '../assets/hero-knot.webp';

/**
 * Reveals an edge-detected version of the artwork using a scroll-driven seam or
 * an interactive X-ray lens.
 */
export default function SuitUpCanvas({
  progress = 0,
  mode = 'seam', // 'seam' | 'xray'
  className = '',
}) {
  const canvasRef = useRef(null);
  const buffersRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.42, active: false });
  const [loaded, setLoaded] = useState(false);

  // Build both versions of the artwork in offscreen buffers.
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = artwork;

    img.onload = () => {
      if (cancelled) return;
      const w = 540;
      const h = Math.round((img.naturalHeight / img.naturalWidth) * w) || 810;

      // 1. Civilian Canvas Buffer (deep monochrome with void fade)
      const civCanvas = document.createElement('canvas');
      civCanvas.width = w;
      civCanvas.height = h;
      const civCtx = civCanvas.getContext('2d');
      civCtx.drawImage(img, 0, 0, w, h);

      const civData = civCtx.getImageData(0, 0, w, h);
      const src = civData.data;

      // Grayscale intensity lookup for edge detection
      const lum = new Float32Array(w * h);
      for (let i = 0; i < w * h; i++) {
        const idx = i * 4;
        const g = 0.299 * src[idx] + 0.587 * src[idx + 1] + 0.114 * src[idx + 2];
        lum[i] = g;
        // Crisp monochrome contrast grade
        const boosted = Math.max(0, Math.min(255, (g - 128) * 1.15 + 122));
        src[idx] = boosted;
        src[idx + 1] = boosted;
        src[idx + 2] = boosted + 4 > 255 ? 255 : boosted + 4;
      }
      civCtx.putImageData(civData, 0, 0);

      // 2. Alter Ego Canvas Buffer (dark obsidian exosuit contrast + Sobel rim/wireframe + HUD visor)
      const altCanvas = document.createElement('canvas');
      altCanvas.width = w;
      altCanvas.height = h;
      const altCtx = altCanvas.getContext('2d');
      const altData = altCtx.createImageData(w, h);
      const dst = altData.data;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const i = y * w + x;
          const idx = i * 4;
          const g = lum[i];

          // Sobel edge magnitude
          let edge = 0;
          if (x > 1 && x < w - 2 && y > 1 && y < h - 2) {
            const gx =
              -lum[(y - 1) * w + (x - 1)] +
              lum[(y - 1) * w + (x + 1)] -
              2 * lum[y * w + (x - 1)] +
              2 * lum[y * w + (x + 1)] -
              lum[(y + 1) * w + (x - 1)] +
              lum[(y + 1) * w + (x + 1)];
            const gy =
              -lum[(y - 1) * w + (x - 1)] -
              2 * lum[(y - 1) * w + x] -
              lum[(y - 1) * w + (x + 1)] +
              lum[(y + 1) * w + (x - 1)] +
              2 * lum[(y + 1) * w + x] +
              lum[(y + 1) * w + (x + 1)];
            edge = Math.min(255, Math.sqrt(gx * gx + gy * gy) * 0.45);
          }

          // Shoulder / collar armor region (lower 32% of portrait)
          const ny = y / h;
          const nx = x / w;
          const isCollarZone = ny > 0.68 && Math.abs(nx - 0.5) < 0.46;

          // Darken base into obsidian armor tone
          let base = (g / 255) * 145;
          if (isCollarZone) {
            // Hex carbon weave texture on shirt -> armored suit
            const hexPattern = ((x + y) % 10 < 2 || (x - y + 1000) % 10 < 2) ? 0.65 : 1.0;
            base = base * 0.36 * hexPattern + 12;
          }

          // Edge color blend: left side cyan #31a8ff, right side signal #ff5a1f
          const sideMix = Math.max(0, Math.min(1, (nx - 0.25) / 0.5));
          const edgeR = 49 * (1 - sideMix) + 255 * sideMix;
          const edgeG = 168 * (1 - sideMix) + 90 * sideMix;
          const edgeB = 255 * (1 - sideMix) + 31 * sideMix;

          const edgeStrength = edge > 34 ? (edge - 34) / 221 : 0;

          // Subtle scanline modulation
          const scan = y % 4 === 0 ? 0.86 : 1.0;

          let r = (base * 0.82 + edgeR * edgeStrength * 1.15) * scan;
          let gr = (base * 0.88 + edgeG * edgeStrength * 1.15) * scan;
          let b = (base * 1.02 + edgeB * edgeStrength * 1.15) * scan;

          // Collar cyber seam glow
          if (ny > 0.67 && ny < 0.682 && Math.abs(nx - 0.5) < 0.36) {
            r = Math.min(255, r + 180);
            gr = Math.min(255, gr + 70);
            b = Math.min(255, b + 20);
          }

          dst[idx] = Math.min(255, Math.max(0, r));
          dst[idx + 1] = Math.min(255, Math.max(0, gr));
          dst[idx + 2] = Math.min(255, Math.max(0, b));
          dst[idx + 3] = 255;
        }
      }
      altCtx.putImageData(altData, 0, 0);

      // Draw crisp HUD Visor Optics & Chest Emblem onto Alter Ego buffer
      altCtx.save();
      // Left & right cyber-visor lens glow aligned to glasses region (~36% height)
      const visorY = h * 0.365;
      const drawLensGlow = (cx, cy, rx, ry, color) => {
        const grad = altCtx.createRadialGradient(cx, cy, 4, cx, cy, rx * 1.35);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(49, 168, 255, 0)');
        altCtx.fillStyle = grad;
        altCtx.beginPath();
        altCtx.ellipse(cx, cy, rx * 1.3, ry * 1.3, 0, 0, Math.PI * 2);
        altCtx.fill();

        altCtx.strokeStyle = 'rgba(49, 168, 255, 0.72)';
        altCtx.lineWidth = 1.6;
        altCtx.beginPath();
        altCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        altCtx.stroke();
      };

      drawLensGlow(w * 0.37, visorY, w * 0.115, h * 0.055, 'rgba(49, 168, 255, 0.28)');
      drawLensGlow(w * 0.635, visorY * 0.97, w * 0.115, h * 0.055, 'rgba(49, 168, 255, 0.28)');

      // Tactical targeting ticks & emblem
      altCtx.strokeStyle = 'rgba(255, 90, 31, 0.85)';
      altCtx.lineWidth = 1.5;
      // Bridge connector
      altCtx.beginPath();
      altCtx.moveTo(w * 0.485, visorY - 2);
      altCtx.lineTo(w * 0.52, visorY - 4);
      altCtx.stroke();

      // Collar chest crest AT-03
      altCtx.fillStyle = 'rgba(255, 90, 31, 0.9)';
      altCtx.font = '700 12px "JetBrains Mono", monospace';
      altCtx.textAlign = 'center';
      altCtx.fillText('AT // 03', w * 0.5, h * 0.84);
      altCtx.restore();

      buffersRef.current = { civCanvas, altCanvas, w, h };
      setLoaded(true);
    };

    return () => {
      cancelled = true;
    };
  }, []);

  // Draw current frame whenever progress or pointer changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const buffers = buffersRef.current;
    if (!canvas || !buffers) return;

    const { civCanvas, altCanvas, w, h } = buffers;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    if (mode === 'seam') {
      // Base: Civilian
      ctx.drawImage(civCanvas, 0, 0);

      const clamped = Math.max(0, Math.min(1, progress));
      const seamY = clamped * h;

      if (clamped > 0.005) {
        // Clip top region for Alter Ego suited portrait
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, seamY);
        ctx.clip();
        ctx.drawImage(altCanvas, 0, 0);
        ctx.restore();
      }

      // Glowing plasma seam while transforming (0.01 .. 0.99)
      if (clamped > 0.01 && clamped < 0.99) {
        ctx.save();
        // Orange outer plasma bloom
        const glowGrad = ctx.createLinearGradient(0, seamY - 34, 0, seamY + 34);
        glowGrad.addColorStop(0, 'rgba(255, 90, 31, 0)');
        glowGrad.addColorStop(0.42, 'rgba(255, 90, 31, 0.45)');
        glowGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
        glowGrad.addColorStop(0.58, 'rgba(49, 168, 255, 0.5)');
        glowGrad.addColorStop(1, 'rgba(49, 168, 255, 0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, seamY - 34, w, 68);

        // Jagged energy arc line across seam
        ctx.strokeStyle = '#ff5a1f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const jitter = Math.sin(x * 0.08 + clamped * 40) * 3.5;
          if (x === 0) ctx.moveTo(x, seamY + jitter);
          else ctx.lineTo(x, seamY + jitter);
        }
        ctx.stroke();

        // White-hot horizontal core
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.fillRect(0, seamY - 1, w, 2);
        ctx.restore();
      }
    } else {
      // X-ray pointer lens mode (for /about page)
      ctx.drawImage(civCanvas, 0, 0);
      const { x, y, active } = pointerRef.current;
      const radius = active ? w * 0.25 : w * 0.17;
      const cx = x * w;
      const cy = y * h;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(altCanvas, 0, 0);
      ctx.restore();

      // Glowing reticle ring
      ctx.save();
      ctx.strokeStyle = '#ff5a1f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(49, 168, 255, 0.6)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Soft void-black vignette so portrait melts seamlessly into #07080a
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.24, w * 0.5, h * 0.5, w * 0.72);
    vig.addColorStop(0, 'rgba(7, 8, 10, 0)');
    vig.addColorStop(0.72, 'rgba(7, 8, 10, 0.35)');
    vig.addColorStop(1, 'rgba(7, 8, 10, 0.96)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // Bottom fade
    const bFade = ctx.createLinearGradient(0, h * 0.76, 0, h);
    bFade.addColorStop(0, 'rgba(7, 8, 10, 0)');
    bFade.addColorStop(1, '#07080a');
    ctx.fillStyle = bFade;
    ctx.fillRect(0, h * 0.76, w, h * 0.24);
  }, [progress, mode, loaded]);

  // Pointer tracking for X-ray lens mode
  const handlePointerMove = (e) => {
    if (mode !== 'xray' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      active: true,
    };
    // Trigger redraw via light state or direct requestAnimationFrame
    requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      const buffers = buffersRef.current;
      if (!canvas || !buffers) return;
      const { civCanvas, altCanvas, w, h } = buffers;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(civCanvas, 0, 0);
      const { x, y } = pointerRef.current;
      const radius = w * 0.25;
      const cx = x * w;
      const cy = y * h;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(altCanvas, 0, 0);
      ctx.restore();
      ctx.save();
      ctx.strokeStyle = '#ff5a1f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(49, 168, 255, 0.65)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.24, w * 0.5, h * 0.5, w * 0.72);
      vig.addColorStop(0, 'rgba(7, 8, 10, 0)');
      vig.addColorStop(0.72, 'rgba(7, 8, 10, 0.35)');
      vig.addColorStop(1, 'rgba(7, 8, 10, 0.96)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    });
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={() => {
        if (mode === 'xray') {
          pointerRef.current.active = false;
        }
      }}
      className={`block w-full h-full object-contain ${className}`}
    />
  );
}
