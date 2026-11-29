"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useReducedMotion, animate } from "framer-motion";
import Image from "next/image";

const chaosRows = [
  { text: 'Arjun: paid 1200 for hotel??', bg: "var(--color-yellow-100)" },
  { text: "Priya: wait who owes what", bg: "var(--surface-2)" },
  { text: "Rohan: I'll just transfer separately", bg: "var(--color-yellow-100)" },
  { text: "Sneha: can someone just make a sheet", bg: "var(--surface-2)" },
];

export default function GlowUpSlider() {
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    // auto-hint: 50 -> 35 -> 50, as a critically-damped spring (non-momentum hint, no overshoot)
    const seq = async () => {
      await animate(50, 35, {
        type: "spring",
        bounce: 0,
        duration: 0.6,
        onUpdate: (v) => setPos(v),
      });
      await animate(35, 50, {
        type: "spring",
        bounce: 0,
        duration: 0.6,
        onUpdate: (v) => setPos(v),
      });
    };
    const t = setTimeout(seq, 400);
    return () => {
      clearTimeout(t);
    };
  }, [reduced]);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") {
      setPos((p) => Math.max(0, p - step));
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      setPos((p) => Math.min(100, p + step));
      e.preventDefault();
    } else if (e.key === "Home") {
      setPos(0);
      e.preventDefault();
    } else if (e.key === "End") {
      setPos(100);
      e.preventDefault();
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        position: "relative",
        width: "100%",
        margin: "0 auto",
        aspectRatio: "16 / 9",
        borderRadius: "var(--radius-4)",
        overflow: "hidden",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow-lg)",
        touchAction: "none",
        userSelect: "none",
        cursor: "ew-resize",
      }}
    >
      {/* Before layer — full width, underneath */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "var(--surface-2)",
          padding: "var(--spacing-6)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-3)",
        }}
      >
        <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)", marginBottom: 4 }}>
          spreadsheet / group chat (illustration)
        </div>
        {chaosRows.map((r) => (
          <div
            key={r.text}
            style={{
              background: r.bg,
              borderRadius: 4,
              padding: "4px 8px",
              fontFamily: "monospace",
              fontSize: 11,
              color: "var(--text-2)",
              lineHeight: 1.4,
            }}
          >
            {r.text}
          </div>
        ))}
      </div>

      {/* After layer — clipped to reveal from the right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          clipPath: `inset(0 0 0 ${pos}%)`,
        }}
      >
        <Image
          src="/divisio.png"
          alt="Divisio app, clean settle up screen"
          width={1456}
          height={816}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {/* Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Before / after comparison"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: `${pos}%`,
          transform: "translateX(-50%)",
          width: 2,
          background: "var(--brand)",
          boxShadow: "0 0 12px color-mix(in srgb, var(--brand) 50%, transparent)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 32,
            height: 32,
            borderRadius: "50%",
            background: "var(--brand)",
            boxShadow: "0 0 12px color-mix(in srgb, var(--brand) 50%, transparent)",
          }}
        />
      </div>
    </div>
  );
}
