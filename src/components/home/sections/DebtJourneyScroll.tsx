"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { nodes, beforeEdges, afterEdges, lineLen, nm } from "@/components/DebtGraph";
import DecryptedText from "@/components/DecryptedText";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Same 8-person octagon as DebtGraph, just redrawn twice (scaled down) inside
// this scroll-scrubbed stage: once settled at the left target point, once at
// the right. Local node space is ~90-290 x, -12-196 y, centered near (190,92).
const SCALE = 0.85;
const LOCAL_CX = 190;
const LOCAL_CY = 92;
const LEFT_TARGET = { x: 150, y: 158 };
const RIGHT_TARGET = { x: 450, y: 158 };

function groupTransform(target: { x: number; y: number }) {
  const ox = target.x - LOCAL_CX * SCALE;
  const oy = target.y - LOCAL_CY * SCALE;
  return `translate(${ox} ${oy}) scale(${SCALE})`;
}

function GraphGroup({ side, edges }: { side: "left" | "right"; edges: string[][] }) {
  return (
    <g className={`djs-graph djs-graph-${side}`} transform={groupTransform(side === "left" ? LEFT_TARGET : RIGHT_TARGET)} opacity={0}>
      {edges.map(([a, b], i) => {
        const f = nm[a as keyof typeof nm], t = nm[b as keyof typeof nm];
        const dx = t.x - f.x, dy = t.y - f.y, len = Math.sqrt(dx * dx + dy * dy);
        const len2 = lineLen(a, b);
        const x2 = t.x - (dx / len) * 15, y2 = t.y - (dy / len) * 15;
        // Rounded to avoid a last-digit float mismatch between server and
        // client Math.atan2 output, which otherwise trips a React hydration
        // warning despite being visually identical.
        const angle = Math.round(Math.atan2(dy, dx) * (180 / Math.PI) * 1e6) / 1e6;
        return (
          <g key={a + b}>
            <line
              className={`djs-edge djs-edge-${side}-${i}`}
              x1={f.x + (dx / len) * 13} y1={f.y + (dy / len) * 13}
              x2={x2} y2={y2}
              stroke={side === "left" ? "var(--text-3)" : "var(--brand)"}
              strokeWidth="1.5"
              strokeDasharray={len2}
              strokeDashoffset={len2}
            />
            {/* Arrowhead is a plain, independently-positioned shape (not an
                SVG <marker>) so GSAP can control its opacity without the
                browser's marker-instancing repaint lagging behind the line. */}
            <path
              d="M-4,-3 L4,0 L-4,3 Z"
              transform={`translate(${x2} ${y2}) rotate(${angle})`}
              fill={side === "left" ? "var(--text-3)" : "var(--brand)"}
              className={`djs-marker djs-marker-${side}-${i}`}
              opacity={0}
            />
          </g>
        );
      })}
      {nodes.map((n) => (
        <g key={n.id}>
          <circle cx={n.x} cy={n.y} r={11} fill="var(--surface-2)" stroke={side === "left" ? "#000000" : "var(--brand)"} strokeWidth="1.5" />
          <text x={n.lx} y={n.ly} textAnchor={n.anchor} dominantBaseline={n.baseline} fill="var(--text-3)" fontSize="10" fontFamily="var(--font-body)" style={{ userSelect: "none" }}>
            {n.label}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function DebtJourneyScroll() {
  const root = useRef<HTMLDivElement>(null);
  const [showCounts, setShowCounts] = useState(false);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=2300",
          scrub: 0.3,
          pin: true,
        },
      });

      // 1. One circle grows (two overlapping circles read as a single one).
      tl.to([".djs-circle-left", ".djs-circle-right"], { attr: { r: 70 }, ease: "power1.out", duration: 1 });

      // 2. It splits into two groups — the left one is black and the right
      // one orange from the very start (no color transition needed).
      tl.to(".djs-circle-left", { x: LEFT_TARGET.x - 300, ease: "power2.inOut", duration: 1 }, "split");
      tl.to(".djs-circle-right", { x: RIGHT_TARGET.x - 300, ease: "power2.inOut", duration: 1 }, "split");
      tl.to(".djs-label-left", { opacity: 1, duration: 0.5 }, "split+=0.4");
      tl.to(".djs-label-right", { opacity: 1, duration: 0.5 }, "split+=0.4");

      // 3. Each circle crossfades into its own payment graph.
      tl.to([".djs-circle-left", ".djs-circle-right"], { opacity: 0, duration: 0.4 }, "reveal");
      tl.to(".djs-graph-left", { opacity: 1, duration: 0.4 }, "reveal");
      tl.to(".djs-graph-right", { opacity: 1, duration: 0.4 }, "reveal");

      // 4. Payments draw in, one after another, arrowhead appearing only once
      // each line has reached the receiver's dot. The marker starts fading in
      // a touch before the line's dash offset hits literal 0 (at ~92% drawn,
      // only a couple of px of line left) and finishes right as it does —
      // at this stroke width, the last few px are visually indistinguishable
      // from "fully drawn" anyway, so waiting for the exact 0 made the arrow
      // read as lagging behind a line that already looked complete.
      const DRAW = 0.28;
      beforeEdges.forEach((_, i) => {
        const start = 0.5 + i * 0.13;
        tl.to(`.djs-edge-left-${i}`, { strokeDashoffset: 0, ease: "power2.out", duration: DRAW }, `reveal+=${start}`);
        tl.to(`.djs-marker-left-${i}`, { opacity: 1, duration: 0.1 }, `reveal+=${start + DRAW * 0.92}`);
      });
      afterEdges.forEach((_, i) => {
        const start = 0.5 + i * 0.22;
        tl.to(`.djs-edge-right-${i}`, { strokeDashoffset: 0, ease: "power2.out", duration: DRAW }, `reveal+=${start}`);
        tl.to(`.djs-marker-right-${i}`, { opacity: 1, duration: 0.1 }, `reveal+=${start + DRAW * 0.92}`);
      });

      // 5. Once both are fully drawn, show the transfer counts — as actual
      // HTML (not SVG, so DecryptedText can scramble-reveal them), toggled by
      // scroll progress so it also disappears again when scrubbing back past
      // this point, same as everything else in the sequence.
      // Anchored to where the drawing actually finishes (not a guessed
      // offset from "reveal" — with 16 staggered edges the last one's own
      // tween can finish later than any fixed offset assumes).
      const animEnd = tl.duration();
      // Pad the timeline so there's pinned scroll room left after the counts
      // threshold for their fade-in (and DecryptedText scramble) to actually
      // play out and settle before the section unpins — otherwise the pin
      // released at the exact instant they started appearing.
      tl.to({}, { duration: 1 });
      const countsThreshold = (animEnd - 0.05) / tl.duration();
      // Hysteresis band around the threshold: scrub smoothing can make
      // progress hover right at a single boundary value for a few frames,
      // which would otherwise mount/unmount this whole subtree repeatedly.
      let visible = false;
      tl.eventCallback("onUpdate", () => {
        const p = tl.progress();
        if (!visible && p >= countsThreshold + 0.004) visible = true;
        else if (visible && p <= countsThreshold - 0.004) visible = false;
        setShowCounts((prev) => (prev === visible ? prev : visible));
      });

      // Defensive: other sections on the page (fonts loading, reveal-on-scroll
      // animations that shift layout as they settle) can change document
      // height after this trigger's position was first measured. Refresh
      // once fonts are ready and once more shortly after mount to pick up
      // any such late layout shifts. (useGSAP's callback isn't a useEffect —
      // it doesn't run a returned cleanup function — so these one-off calls
      // are left to fire and don't need to be cancelled.)
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      setTimeout(() => ScrollTrigger.refresh(), 600);
    },
    { scope: root }
  );

  return (
    <div ref={root} style={{ position: "relative", background: "var(--bg)" }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-start", gap: "var(--spacing-12)", minHeight: "100vh", padding: "120px var(--spacing-12) 0" }}>
        <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-8)", lineHeight: 1.15 }}>
            The fewest payments. Every time.
          </h2>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75 }}>
            Most expense apps track who paid. They leave you to figure out who pays whom. That math is surprisingly hard and groups almost never find the optimal answer. Divisio treats the group&apos;s debts as a graph and runs a reduction algorithm. 8 people, 15 possible transfers, reduced to 3.
          </p>
        </div>

        <div style={{ position: "relative", maxWidth: "var(--container-width)", width: "100%", margin: "0 auto" }}>
          <svg viewBox="0 0 600 260" style={{ width: "100%", overflow: "visible" }}>
            <text className="djs-label djs-label-left" x={LEFT_TARGET.x} y={26} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--text-3)" opacity={0}>
              Without Divisio
            </text>
            <text className="djs-label djs-label-right" x={RIGHT_TARGET.x} y={26} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--brand)" opacity={0}>
              With Divisio
            </text>

            <circle className="djs-circle djs-circle-left" cx={300} cy={158} r={0} fill="#FFFFFF" stroke="rgb(0, 0, 0)" strokeWidth="1.5" />
            <circle className="djs-circle djs-circle-right" cx={300} cy={158} r={0} fill="#FFFFFF" stroke="rgb(255, 94, 31)" strokeWidth="1.5" />

            <GraphGroup side="left" edges={beforeEdges} />
            <GraphGroup side="right" edges={afterEdges} />
          </svg>

          <AnimatePresence>
            {showCounts && (
              <>
                <div style={{ position: "absolute", left: "25%", top: "16%", transform: "translate(-50%, -50%)" }}>
                  <motion.div
                    key="count-left"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      display: "flex", alignItems: "baseline", gap: 6, whiteSpace: "nowrap", color: "var(--text-3)",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, lineHeight: 1 }}>
                      {beforeEdges.length}
                    </span>
                    <span style={{ fontSize: 22, fontWeight: 700 }}>
                      <DecryptedText text="transfers needed" animateOn="view" speed={28} sequential maxIterations={8} />
                    </span>
                  </motion.div>
                </div>
                <div style={{ position: "absolute", left: "75%", top: "16%", transform: "translate(-50%, -50%)" }}>
                <motion.div
                  key="count-right"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    display: "flex", alignItems: "baseline", gap: 6, whiteSpace: "nowrap", color: "var(--brand)",
                  }}
                >
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, lineHeight: 1 }}>
                    {afterEdges.length}
                  </span>
                  <span style={{ fontSize: 22, fontWeight: 700 }}>
                    <DecryptedText text="transfers. Done." animateOn="view" speed={28} sequential maxIterations={8} />
                  </span>
                </motion.div>
                </div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
