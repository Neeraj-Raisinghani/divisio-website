"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useInView, MotionValue } from "framer-motion";

// Node x positions along a 1000-wide viewBox, roughly in a horizontal row.
const NODE_X = [120, 500, 880];
const NODE_Y = [100, 60, 100];

// Tick thresholds must match each node's actual fractional position along the
// drawn path (not evenly spaced), or the path visibly passes a node before it
// ticks. The path runs from NODE_X[0] to NODE_X[last], so a node's threshold
// is its x-distance from the start over the total span.
const pathSpan = NODE_X[NODE_X.length - 1] - NODE_X[0];
const nodeThreshold = (i: number) => Math.max(0.04, (NODE_X[i] - NODE_X[0]) / pathSpan);

const STEPS = [
  { title: "Expenses logged", body: "Every expense gets added to the group ledger.", threshold: nodeThreshold(0) },
  { title: "Net balances computed", body: "Divisio nets out who owes who in the group.", threshold: nodeThreshold(1) },
  { title: "Graph reduced", body: "The minimum set of payments is calculated.", threshold: nodeThreshold(2) },
];

function buildPath() {
  const [x1, x2, x3] = NODE_X;
  const [y1, y2, y3] = NODE_Y;
  return `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${y1 - 40}, ${x2} ${y2} T ${x3} ${y3}`;
}

function Node({
  index,
  progress,
  reduced,
  inView,
}: {
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  inView: boolean;
}) {
  const threshold = STEPS[index].threshold;
  const checked = reduced ? inView : undefined;

  return (
    <div
      style={{
        position: "absolute",
        left: `${(NODE_X[index] / 1000) * 100}%`,
        top: `${(NODE_Y[index] / 160) * 100}%`,
        transform: "translate(-50%, -50%)",
      }}
    >
      <NodeCircle progress={progress} threshold={threshold} reduced={reduced} checkedOverride={checked} />
    </div>
  );
}

function NodeCircle({
  progress,
  threshold,
  reduced,
  checkedOverride,
}: {
  progress: MotionValue<number>;
  threshold: number;
  reduced: boolean;
  checkedOverride?: boolean;
}) {
  const isChecked = reduced ? !!checkedOverride : undefined;
  const bg = useTransform(progress, (p) => (p >= threshold ? "var(--brand)" : "var(--surface)"));
  const borderColor = useTransform(progress, (p) => (p >= threshold ? "var(--brand)" : "var(--border)"));

  if (reduced) {
    return (
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: isChecked ? "var(--brand)" : "var(--surface)",
          border: `2px solid ${isChecked ? "var(--brand)" : "var(--border)"}`,
        }}
      >
        {isChecked && <CheckIcon />}
      </div>
    );
  }

  return (
    <motion.div
      style={{
        width: 44,
        height: 44,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: bg,
        border: "2px solid",
        borderColor,
      }}
    >
      <motion.div style={{ opacity: useTransform(progress, (p) => (p >= threshold ? 1 : 0)) }}>
        <CheckIcon />
      </motion.div>
    </motion.div>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--on-brand)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function PathDraw() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const reduced = !!shouldReduceMotion;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 0.3"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const inView = useInView(containerRef, { once: true, amount: 0.4 });

  const d = buildPath();

  return (
    <section ref={containerRef} style={{ padding: "var(--spacing-24) 0", position: "relative" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" }}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px, 3vw, 36px)",
            fontWeight: "var(--font-weight-bold)",
            letterSpacing: "-0.025em",
            marginBottom: "var(--spacing-20)",
            textAlign: "center",
          }}
        >
          How it works
        </h2>

        <div style={{ position: "relative", width: "100%", paddingTop: "16%" }}>
          <svg
            viewBox="0 0 1000 160"
            preserveAspectRatio="none"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}
          >
            {reduced ? (
              <path
                d={d}
                fill="none"
                stroke="var(--brand)"
                strokeWidth={3}
                strokeLinecap="round"
                style={{ filter: "drop-shadow(0 0 6px var(--brand))" }}
              />
            ) : (
              <motion.path
                d={d}
                fill="none"
                stroke="var(--brand)"
                strokeWidth={3}
                strokeLinecap="round"
                style={{
                  filter: "drop-shadow(0 0 6px var(--brand))",
                  pathLength,
                }}
              />
            )}
          </svg>

          {STEPS.map((_, i) => (
            <Node key={i} index={i} progress={scrollYProgress} reduced={reduced} inView={inView} />
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--spacing-10)",
            marginTop: "var(--spacing-20)",
          }}
          className="pathdraw-steps"
        >
          {STEPS.map((step, i) => (
            <StepText key={step.title} step={step} index={i} progress={scrollYProgress} reduced={reduced} inView={inView} />
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 768px) { .pathdraw-steps { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

function StepText({
  step,
  progress,
  reduced,
  inView,
}: {
  step: { title: string; body: string; threshold: number };
  index: number;
  progress: MotionValue<number>;
  reduced: boolean;
  inView: boolean;
}) {
  const opacity = useTransform(progress, (p) => (p >= step.threshold ? 1 : 0));
  const y = useTransform(progress, (p) => (p >= step.threshold ? 0 : 16));

  if (reduced) {
    return (
      <div style={{ opacity: inView ? 1 : 0, textAlign: "center" }}>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-size-base)",
            fontWeight: "var(--font-weight-semibold)",
            marginBottom: "var(--spacing-4)",
          }}
        >
          {step.title}
        </div>
        <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{step.body}</div>
      </div>
    );
  }

  return (
    <motion.div style={{ opacity, y, textAlign: "center" }}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--font-size-base)",
          fontWeight: "var(--font-weight-semibold)",
          marginBottom: "var(--spacing-4)",
        }}
      >
        {step.title}
      </div>
      <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{step.body}</div>
    </motion.div>
  );
}
