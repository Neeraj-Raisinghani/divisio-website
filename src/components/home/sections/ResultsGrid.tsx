"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_TARGET_PERCENT = 80;
const FEWEST_TRANSFERS_TARGET = 9;

// Illustrative example series: debts remaining after each settle-up step.
const DEBT_SERIES = [14, 11, 8, 6, 4, 2];

function useCountUpOnView(target: number, inView: boolean, skip: boolean) {
  const [value, setValue] = useState(skip ? target : 0);
  const startedRef = useRef(false);
  useEffect(() => {
    if (skip) {
      setValue(target);
      return;
    }
    if (!inView || startedRef.current) return;
    startedRef.current = true;
    let raf: number;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, skip, target]);
  return value;
}

function buildLinePoints(series: number[], width: number, height: number) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;
  return series
    .map((v, i) => {
      const x = (i / (series.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");
}

export default function ResultsGrid({ layout = "stack" }: { layout?: "stack" | "row" }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const ringPercent = useCountUpOnView(RING_TARGET_PERCENT, inView, !!reduceMotion);
  const fewestTransfers = useCountUpOnView(FEWEST_TRANSFERS_TARGET, inView, !!reduceMotion);

  const ringOffset = reduceMotion
    ? RING_CIRCUMFERENCE * (1 - RING_TARGET_PERCENT / 100)
    : RING_CIRCUMFERENCE * (1 - ringPercent / 100);

  const lineWidth = 160;
  const lineHeight = 80;
  const linePoints = buildLinePoints(DEBT_SERIES, lineWidth, lineHeight);

  const cellStyle: React.CSSProperties = {
    padding: "var(--spacing-8)",
    borderRadius: "var(--radius-3)",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "var(--spacing-2)",
  };

  // Row variant: no boxed card chrome — a quiet stat strip, cells separated by a
  // hairline rule rather than individual bordered/shadowed boxes.
  const rowCellStyle: React.CSSProperties = {
    padding: "var(--spacing-6) var(--spacing-8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    gap: "var(--spacing-3)",
  };

  const bigValueStyle: React.CSSProperties = {
    fontFamily: "var(--font-display)",
    fontSize: layout === "row" ? "clamp(32px, 3.4vw, 44px)" : "var(--font-size-2xl)",
    fontWeight: "var(--font-weight-bold)",
    color: "var(--text)",
    lineHeight: 1,
    letterSpacing: "-0.02em",
  };

  const labelStyle: React.CSSProperties = {
    fontSize: "var(--font-size-sm)",
    color: "var(--text-2)",
  };

  const active = layout === "row" ? rowCellStyle : cellStyle;

  return (
    <div
      ref={ref}
      style={
        layout === "row"
          ? { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }
          : { display: "flex", flexDirection: "column", gap: "var(--spacing-10)" }
      }
      className={layout === "row" ? "results-grid results-grid-row" : "results-grid"}
    >
      {/* Ring cell: 80% fewer transfers */}
      <div style={active} className={layout === "row" ? "results-stat" : undefined}>
        <svg width={120} height={120} viewBox="0 0 120 120">
          <circle
            cx={60}
            cy={60}
            r={RING_RADIUS}
            fill="none"
            stroke="var(--border)"
            strokeWidth={10}
          />
          <motion.circle
            cx={60}
            cy={60}
            r={RING_RADIUS}
            fill="none"
            stroke="var(--brand)"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={ringOffset}
            transform="rotate(-90 60 60)"
            initial={false}
            animate={{ strokeDashoffset: ringOffset }}
            transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut" }}
          />
          <text
            x="60"
            y="66"
            textAnchor="middle"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "22px",
              fontWeight: "var(--font-weight-bold)",
              fill: "var(--text)",
            }}
          >
            {reduceMotion ? RING_TARGET_PERCENT : ringPercent}%
          </text>
        </svg>
        <div style={labelStyle}>Fewer payments to settle up</div>
      </div>

      {/* Fewest transfers for a 10-person trip */}
      <div style={active} className={layout === "row" ? "results-stat" : undefined}>
        <div style={bigValueStyle}>
          {reduceMotion ? FEWEST_TRANSFERS_TARGET : fewestTransfers}
        </div>
        <div style={labelStyle}>Fewest transfers for a 10-person trip</div>
      </div>

      {/* Mini line chart: debts after each settle-up */}
      <div style={active} className={layout === "row" ? "results-stat" : undefined}>
        <svg width={lineWidth} height={lineHeight} viewBox={`0 0 ${lineWidth} ${lineHeight}`}>
          <motion.polyline
            points={linePoints}
            fill="none"
            stroke="var(--brand)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduceMotion ? false : { pathLength: 0 }}
            animate={inView || reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: reduceMotion ? 0 : 1.2, ease: "easeOut" }}
          />
        </svg>
        <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)" }}>
          Debts after each settle-up
        </div>
        <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)" }}>Example</div>
      </div>

      {/* Static fact: groups per user */}
      <div style={active} className={layout === "row" ? "results-stat" : undefined}>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={inView || reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ textAlign: "center" }}
        >
          <div style={bigValueStyle}>∞</div>
          <div style={labelStyle}>Groups per user</div>
        </motion.div>
      </div>

      {layout === "row" && (
        <style>{`
          .results-stat {
            position: relative;
            transition: transform 0.25s ease;
          }
          .results-stat:not(:last-child)::after {
            content: "";
            position: absolute;
            top: 10%;
            bottom: 10%;
            right: 0;
            width: 1px;
            background: var(--border);
          }
          .results-stat:hover { transform: translateY(-2px); }
          .results-stat svg { transition: filter 0.25s ease; }
          .results-stat:hover svg { filter: drop-shadow(0 0 6px color-mix(in srgb, var(--brand) 35%, transparent)); }
          @media (max-width: 768px) {
            .results-grid-row { grid-template-columns: repeat(2, 1fr) !important; row-gap: var(--spacing-10) !important; }
            .results-stat:nth-child(2)::after { display: none; }
            .results-stat:not(:nth-child(2n))::after { top: 15%; bottom: 15%; }
          }
        `}</style>
      )}
    </div>
  );
}
