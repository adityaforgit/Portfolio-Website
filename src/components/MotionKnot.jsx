import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import poster from '../assets/hero-knot.webp';
import { createKnotRenderer } from '../graphics/knotRenderer';

export default function MotionKnot() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const controls = useRef(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer = null;
    let visible = true;
    let playing = true;
    let frame = 0;
    let elapsed = 0;
    let previousTime = 0;
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    function draw() {
      renderer.draw(-0.17 + Math.sin(elapsed * 0.00055) * 0.21 + currentX,
        0.20 + Math.sin(elapsed * 0.00069) * 0.47 + currentY);
    }

    function tick(time) {
      if (previousTime) elapsed += Math.min(time - previousTime, 50);
      previousTime = time;
      currentX += (targetX - currentX) * 0.09;
      currentY += (targetY - currentY) * 0.09;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      if (renderer && visible && playing && !document.hidden && !motion.matches) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }
    }

    function resize() {
      if (!renderer) return;
      renderer.resize(stage.clientWidth, stage.clientHeight);
      draw();
    }

    function initialize() {
      if (!motion.matches && !renderer) {
        renderer = createKnotRenderer(canvas);
        if (renderer) resize();
      }
      setReady(Boolean(renderer) && !motion.matches);
      sync();
    }

    function onContextLost(event) {
      event.preventDefault();
      renderer = null;
      setReady(false);
      sync();
    }

    function tilt(event) {
      if (event.pointerType !== 'mouse' || !playing || !renderer || motion.matches) return;
      const bounds = stage.getBoundingClientRect();
      targetX = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.48;
      targetY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.56;
    }

    function resetTilt() {
      targetX = 0;
      targetY = 0;
    }

    controls.current = (nextPlaying) => {
      playing = nextPlaying;
      if (!playing) resetTilt();
      sync();
    };

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resizeObserver = new ResizeObserver(resize);
    viewObserver.observe(stage);
    resizeObserver.observe(stage);
    stage.addEventListener('pointermove', tilt);
    stage.addEventListener('pointerleave', resetTilt);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', initialize);
    motion.addEventListener('change', initialize);
    document.addEventListener('visibilitychange', sync);
    initialize();

    return () => {
      cancelAnimationFrame(frame);
      controls.current = null;
      viewObserver.disconnect();
      resizeObserver.disconnect();
      stage.removeEventListener('pointermove', tilt);
      stage.removeEventListener('pointerleave', resetTilt);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', initialize);
      motion.removeEventListener('change', initialize);
      document.removeEventListener('visibilitychange', sync);
      renderer?.dispose();
    };
  }, []);

  return (
    <div className="hero-art" data-rendered={ready} ref={stageRef}>
      <img className="knot-poster" src={poster} alt="" width="1100" height="1100" fetchPriority="high" />
      <span className="knot-shadow" aria-hidden="true" />
      <canvas className="knot-canvas" ref={canvasRef} aria-hidden="true" />
      <span className="art-corners" aria-hidden="true"><i /><i /><i /><i /></span>
      {ready && (
        <button type="button" className="knot-toggle" aria-label={paused ? 'Play 3D animation' : 'Pause 3D animation'} onClick={() => {
          controls.current?.(paused);
          setPaused(!paused);
        }}>
          {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
