"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Size = "lg" | "md" | "sm";
type Hierarchy = "primary" | "secondary" | "ghost";
type Shape = "rounded" | "pill" | "square";

interface ConfettiButtonProps {
  label?: string;
  onConfirm?: () => void;
  size?: Size;
  hierarchy?: Hierarchy;
  shape?: Shape;
}

type Phase = "idle" | "loading" | "success";

interface Particle {
  id: number;
  dx: number;
  dy: number;
  rotate: number;
  color: string;
  size: number;
}

const PARTICLE_COLORS = [
  "var(--brand)",
  "var(--color-green-500)",
  "var(--color-orange-500)",
  "var(--color-yellow-500)",
];

const radius: Record<Shape, string> = {
  rounded: "var(--radius-2)",
  pill: "var(--radius-full)",
  square: "var(--radius-0)",
};

function makeParticles(): Particle[] {
  const count = 16 + Math.floor(Math.random() * 5); // 16-20
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const distance = 28 + Math.random() * 36;
    return {
      id: i,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      rotate: Math.random() * 360,
      color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
      size: 3 + Math.random() * 1.5,
    };
  });
}

export default function ConfettiButton({
  label = "Try it free",
  onConfirm,
  size = "lg",
  hierarchy = "primary",
  shape = "pill",
}: ConfettiButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [particles, setParticles] = useState<Particle[]>([]);

  const sizeStyles: Record<Size, React.CSSProperties> = useMemo(
    () => ({
      lg: { padding: "var(--spacing-5) var(--spacing-12)", fontSize: "var(--font-size-sm)" },
      md: { padding: "var(--spacing-4) var(--spacing-10)", fontSize: "var(--font-size-sm)" },
      sm: { padding: "var(--spacing-3) var(--spacing-8)", fontSize: "var(--font-size-xs)" },
    }),
    []
  );

  const hierarchyStyles: Record<Hierarchy, React.CSSProperties> = useMemo(
    () => ({
      primary: { background: "var(--brand)", color: "var(--on-brand)", border: "1px solid transparent" },
      secondary: { background: "var(--brand-dim)", color: "var(--brand)", border: "1px solid var(--brand-border)" },
      ghost: { background: "transparent", color: "var(--text-2)", border: "1px solid var(--border)" },
    }),
    []
  );

  function handleClick() {
    if (phase !== "idle") return;

    setPhase("loading");

    const loadingMs = shouldReduceMotion ? 50 : 600;
    const successMs = shouldReduceMotion ? 50 : 500;

    setTimeout(() => {
      if (!shouldReduceMotion) {
        setParticles(makeParticles());
      }
      setPhase("success");
      onConfirm?.();

      setTimeout(() => {
        setPhase("idle");
        setParticles([]);
      }, successMs + (shouldReduceMotion ? 0 : 700));
    }, loadingMs);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={phase !== "idle"}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius[shape],
        fontFamily: "var(--font-body)",
        fontWeight: "var(--font-weight-medium)",
        letterSpacing: "-0.01em",
        cursor: phase === "idle" ? "pointer" : "default",
        outline: "none",
        whiteSpace: "nowrap",
        boxSizing: "border-box",
        minWidth: "140px",
        overflow: "visible",
        transition: "opacity 0.15s",
        ...sizeStyles[size],
        ...hierarchyStyles[hierarchy],
      }}
    >
      <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", height: "1.2em" }}>
        <motion.span
          animate={{
            opacity: phase === "idle" ? 1 : 0,
            scale: phase === "idle" ? 1 : 0.6,
          }}
          transition={{ duration: shouldReduceMotion ? 0.05 : 0.25, ease: "easeOut" }}
          style={{ display: "inline-block" }}
        >
          {label}
        </motion.span>

        {phase === "loading" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.25, ease: "easeOut" }}
            style={{
              position: "absolute",
              inset: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "var(--radius-full)",
                border: "2px solid color-mix(in srgb, var(--on-brand) 30%, transparent)",
                borderTopColor: "var(--on-brand)",
                display: "inline-block",
                animation: "confetti-btn-spin 0.6s linear infinite",
              }}
            />
          </motion.span>
        )}

        {phase === "success" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: shouldReduceMotion ? "tween" : "spring",
              stiffness: 420,
              damping: 14,
              duration: shouldReduceMotion ? 0.05 : undefined,
            }}
            style={{
              position: "absolute",
              inset: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 13l4 4L19 7"
                stroke="var(--on-brand)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.span>
        )}
      </span>

      {!shouldReduceMotion && phase === "success" && particles.length > 0 && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 0,
            height: 0,
            pointerEvents: "none",
          }}
        >
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              animate={{ opacity: 0, x: p.dx, y: p.dy, rotate: p.rotate }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background: p.color,
                borderRadius: p.id % 2 === 0 ? "var(--radius-full)" : "var(--radius-0)",
              }}
            />
          ))}
        </span>
      )}

      <style>{`
        @keyframes confetti-btn-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}
