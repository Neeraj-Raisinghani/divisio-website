"use client";

import { useEffect, useRef, type CSSProperties } from "react";

interface BeamsProps {
  color?: string;
  beamCount?: number;
  speed?: number;
  blur?: number;
  style?: CSSProperties;
  className?: string;
}

// Lightweight canvas-2D "light beams" background: a handful of soft diagonal
// bands drift slowly across the canvas and fade in and out, blurred and
// blended with "lighter" so overlaps glow instead of banding. Self-contained,
// no WebGL/deps, same approach as DotGrid/Aurora.
export default function Beams({
  color = "#FF5E1F",
  beamCount = 5,
  speed = 1,
  blur = 60,
  style,
  className,
}: BeamsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const beams = Array.from({ length: beamCount }, (_, i) => ({
      offset: i / beamCount,
      drift: 0.6 + (i % 3) * 0.25,
      width: 0.14 + ((i * 37) % 10) / 100,
      phase: i * 1.7,
    }));

    let raf = 0;
    let t = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.filter = `blur(${blur}px)`;
      ctx.globalCompositeOperation = "lighter";

      const diag = Math.hypot(width, height);

      for (const beam of beams) {
        const travel = (t * beam.drift + beam.offset) % 1.3;
        const cx = -diag * 0.2 + travel * diag * 1.1;
        const pulse = 0.35 + 0.25 * Math.sin(t * 1.4 + beam.phase);

        ctx.save();
        ctx.translate(cx, height * 0.5);
        ctx.rotate(-0.4);

        const grad = ctx.createLinearGradient(-beam.width * diag * 0.5, 0, beam.width * diag * 0.5, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, color);
        grad.addColorStop(1, "transparent");

        ctx.fillStyle = grad;
        ctx.globalAlpha = pulse;
        ctx.fillRect(-beam.width * diag * 0.5, -diag, beam.width * diag, diag * 2);
        ctx.restore();
      }

      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      if (!reduceMotion) {
        t += 0.0032 * speed;
        raf = requestAnimationFrame(drawFrame);
      }
    };
    drawFrame();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [color, beamCount, speed, blur]);

  return <canvas ref={canvasRef} className={className} style={{ display: "block", width: "100%", height: "100%", ...style }} />;
}
