"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useInView, type MotionValue } from "framer-motion";

// All 8 people sit on a regular octagon (equal angular spacing around one
// circle). Any straight line between two points on a circle stays strictly
// inside it, so a payment line between any pair can never pass through a
// third person's dot — and labels are pushed further out, past the circle,
// so no line can cut through a name either.
// lx/ly sit the same 21px from each node's center, straight out along that
// node's own direction from the circle's center — a true uniform gap.
// anchor/baseline then tell the SVG renderer which edge of the text box to
// place at that point (using real font metrics), so the gap to the dot
// looks the same for a name above, below, or beside it — not just a label
// whose *baseline* happens to be the same distance away, which is what
// caused names below their dot (e.g. Emma) to sit visibly closer than
// names above theirs (e.g. Arjun).
export const nodes = [
  { id: "A", x: 190,   y: 14,    lx: 190,    ly: -7,    anchor: "middle", baseline: "text-after-edge",  label: "Arjun"  },
  { id: "P", x: 245.2, y: 36.8,  lx: 260.06, ly: 21.94, anchor: "start",  baseline: "text-after-edge",  label: "Priya"  },
  { id: "R", x: 268,   y: 92,    lx: 289,    ly: 92,    anchor: "start",  baseline: "central",          label: "Rohan"  },
  { id: "K", x: 245.2, y: 147.2, lx: 260.06, ly: 162.06,anchor: "start",  baseline: "text-before-edge", label: "Karan"  },
  { id: "M", x: 190,   y: 170,   lx: 190,    ly: 191,   anchor: "middle", baseline: "text-before-edge", label: "Emma"   },
  { id: "D", x: 134.8, y: 147.2, lx: 119.94, ly: 162.06,anchor: "end",    baseline: "text-before-edge", label: "Liam"   },
  { id: "S", x: 112,   y: 92,    lx: 91,     ly: 92,    anchor: "end",    baseline: "central",          label: "Sophie" },
  { id: "Y", x: 134.8, y: 36.8,  lx: 119.94, ly: 21.94, anchor: "end",    baseline: "text-after-edge",  label: "Neeraj" },
] as const;
export const beforeEdges = [
  ["A","P"],["P","R"],["R","K"],["K","M"],["M","D"],["D","S"],["S","Y"],["Y","A"],
  ["A","M"],["P","D"],["R","Y"],["K","Y"],["R","S"],["A","K"],["P","S"],
];
export const afterEdges  = [["Y","A"],["D","P"],["S","K"]];
export const nm = Object.fromEntries(nodes.map(n => [n.id, n]));

export function lineLen(a: string, b: string) {
  const f = nm[a], t = nm[b];
  return Math.sqrt((t.x - f.x) ** 2 + (t.y - f.y) ** 2);
}

const DRAW_DURATION = 0.6;

function Seg({ a, b, markerId, dashOffset, color, delay }: { a: string; b: string; markerId: string; dashOffset?: number; color: string; delay?: number }) {
  const f = nm[a], t = nm[b];
  const dx = t.x - f.x, dy = t.y - f.y, len = Math.sqrt(dx * dx + dy * dy);
  const len2 = lineLen(a, b);
  const arrived = dashOffset === 0;
  const uniqueMarkerId = `${markerId}-${a}${b}`;
  return (
    <>
      <marker id={uniqueMarkerId} markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
        <path
          d="M0,0 L6,3 L0,6 Z"
          fill={color}
          style={{
            opacity: arrived ? 1 : 0,
            transition: arrived
              ? `opacity 0.15s ease ${DRAW_DURATION + (delay ?? 0)}s`
              : "none",
          }}
        />
      </marker>
      <line
        x1={f.x + (dx / len) * 13} y1={f.y + (dy / len) * 13}
        x2={t.x - (dx / len) * 15} y2={t.y - (dy / len) * 15}
        stroke={color} strokeWidth="1.5" markerEnd={`url(#${uniqueMarkerId})`}
        strokeDasharray={dashOffset !== undefined ? `${len2}` : undefined}
        strokeDashoffset={dashOffset !== undefined ? dashOffset : undefined}
        style={{
          transition: dashOffset !== undefined
            ? `stroke-dashoffset ${DRAW_DURATION}s cubic-bezier(0.22,1,0.36,1) ${delay ?? 0}s`
            : "none",
        }}
      />
    </>
  );
}

const NodeEl = ({ n }: { n: typeof nodes[number] }) => (
  <g key={n.id}>
    <circle cx={n.x} cy={n.y} r={11} fill="var(--surface-2)" stroke="color-mix(in srgb, var(--on-brand) 10%, transparent)" strokeWidth="1" />
    <text
      x={n.lx} y={n.ly}
      textAnchor={n.anchor}
      dominantBaseline={n.baseline}
      fill="var(--text-3)" fontSize="10" fontFamily="var(--font-body)"
      style={{ userSelect: "none" }}
    >
      {n.label}
    </text>
  </g>
);

export default function DebtGraph(_props: { scrollProgress?: MotionValue<number> }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [phase, setPhase] = useState<"idle" | "before" | "clearing" | "after" | "done">("idle");

  // Plays once, reliably, the first time the section scrolls into view —
  // no dependency on exact scroll position, so "Without Divisio" always
  // gets to draw its lines in before clearing to "With Divisio".
  useEffect(() => {
    if (!inView || phase !== "idle") return;
    setPhase("before");
    const t1 = setTimeout(() => setPhase("clearing"), 1800);
    const t2 = setTimeout(() => setPhase("after"), 2400);
    const t3 = setTimeout(() => setPhase("done"), 3600);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [inView, phase]);

  const showBefore   = phase === "before" || phase === "clearing";
  const showAfter    = phase === "after" || phase === "done";
  const beforeOpacity = phase === "clearing" ? 0 : phase === "before" ? 1 : 0;

  return (
    <div ref={ref}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--spacing-8)", alignItems: "center", marginBottom: "var(--spacing-8)" }}>
        <motion.div animate={{ opacity: showBefore ? 1 : 0.25 }} transition={{ duration: 0.6 }}
          style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)" }}>Without Divisio</motion.div>
        <div style={{ color: "var(--text-3)", fontSize: "var(--font-size-md)" }}>→</div>
        <motion.div animate={{ opacity: showAfter ? 1 : 0.25 }} transition={{ duration: 0.6 }}
          style={{ fontSize: "var(--font-size-xs)", color: "var(--brand)" }}>With Divisio</motion.div>
      </div>

      <svg viewBox="0 0 800 200" style={{ width: "100%", overflow: "visible" }}>
        <defs>
          <marker id="mb" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="color-mix(in srgb, var(--on-brand) 20%, transparent)" />
          </marker>
          <marker id="ma" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)" />
          </marker>
        </defs>

        <g style={{ color: "color-mix(in srgb, var(--on-brand) 20%, transparent)", opacity: beforeOpacity, transition: "opacity 0.8s ease" }}>
          {beforeEdges.map(([a, b], i) => (
            <Seg
              key={a+b}
              a={a} b={b}
              markerId="mb"
              color="color-mix(in srgb, var(--on-brand) 20%, transparent)"
              dashOffset={showBefore ? 0 : lineLen(a, b)}
              delay={i * 0.07}
            />
          ))}
          {nodes.map(n => <NodeEl key={n.id} n={n} />)}
        </g>

        <line x1="430" y1="0" x2="430" y2="190" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />

        <g style={{ transform: "translateX(430px)" }}>
          {afterEdges.map(([a, b], i) => (
            <Seg key={a+b} a={a} b={b} markerId="ma" color="var(--brand)"
              dashOffset={showAfter ? 0 : lineLen(a, b)}
              delay={i * 0.12}
            />
          ))}
          {nodes.map(n => <NodeEl key={n.id} n={n} />)}
        </g>
      </svg>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "var(--spacing-8)", marginTop: "var(--spacing-6)" }}>
        <motion.div animate={{ opacity: showBefore ? 1 : 0.25 }} transition={{ duration: 0.6 }}
          style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)" }}>15 transfers needed</motion.div>
        <div />
        <motion.div animate={{ opacity: showAfter ? 1 : 0.25 }} transition={{ duration: 0.6 }}
          style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", color: showAfter ? "var(--brand)" : "var(--text-3)" }}>
          {phase === "done" ? "3 transfers. Done." : "3 transfers."}
        </motion.div>
      </div>
    </div>
  );
}
