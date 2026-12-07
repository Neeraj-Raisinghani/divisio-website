"use client";

import { useEffect, useRef, type CSSProperties } from "react";

interface AuroraProps {
  colors?: string[];
  speed?: number;
  blur?: number;
  style?: CSSProperties;
  className?: string;
}

// Lightweight canvas-2D aurora: a few soft, wide bands drifting sideways at
// different speeds and depths, blurred and blended with "lighter" so they
// glow into each other instead of sitting as flat stripes. No WebGL/deps —
// same self-contained approach as DotGrid, just a 2D context instead of GL.
export default function Aurora({
  colors = ["#FF5E1F", "#FFB454", "#7A3B86"],
  speed = 1,
  blur = 70,
  style,
  className,
}: AuroraProps) {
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

    const bands = colors.map((color, i) => ({
      color,
      depth: 0.5 + i * 0.22,
      phase: i * 2.1,
      amp: 0.16 + i * 0.05,
      freq: 1.1 + i * 0.35,
    }));

    let raf = 0;
    let t = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.filter = `blur(${blur}px)`;
      ctx.globalCompositeOperation = "lighter";

      for (const band of bands) {
        const baseY = height * (0.35 + 0.18 * Math.sin(t * 0.3 * band.depth + band.phase));
        const grad = ctx.createLinearGradient(0, baseY - height * band.amp, 0, baseY + height * band.amp);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, band.color);
        grad.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.moveTo(0, baseY);
        const steps = 10;
        for (let s = 0; s <= steps; s++) {
          const x = (width / steps) * s;
          const y =
            baseY +
            Math.sin(x * 0.004 * band.freq + t * band.depth + band.phase) * height * band.amp;
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = height * band.amp * 2;
        ctx.stroke();
      }

      ctx.filter = "none";
      ctx.globalCompositeOperation = "source-over";

      if (!reduceMotion) {
        t += 0.004 * speed;
        raf = requestAnimationFrame(drawFrame);
      }
    };
    drawFrame();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [colors, speed, blur]);

  return <canvas ref={canvasRef} className={className} style={{ display: "block", width: "100%", height: "100%", ...style }} />;
}
