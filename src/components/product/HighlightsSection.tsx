"use client";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import GlassCTA from "@/components/GlassCTA";

// Shared easing curves — kept consistent across all six illustrations.
const EASE_OUT: [number, number, number, number] = [0, 0, 0.58, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.42, 0, 0.58, 1];
const EASE_BACK: [number, number, number, number] = [0.34, 1.56, 0.64, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

// Matches the standard site gutter (centered var(--container-width) container, spacing-12 inset)
// so text flush against the outer edge of a full-bleed row still lines up with the rest of the page.
const GUTTER = "max(var(--spacing-12), calc((100vw - var(--container-width)) / 2 + var(--spacing-12)))";

const frameStyle: React.CSSProperties = {
  width: "100%",
  maxWidth: 640,
  boxSizing: "border-box",
};

function VisualFrame({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      style={frameStyle}
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
    >
      <svg viewBox="0 0 400 300" width="100%" height="auto" preserveAspectRatio="xMidYMid meet" aria-hidden>
        {children}
      </svg>
    </motion.div>
  );
}

/* 1. Debt simplification — a tangle of transfers collapsing into one clean settle line */
function SimplificationSvg({ reduced }: { reduced: boolean }) {
  const nodes = [
    { x: 70, y: 90 },
    { x: 70, y: 210 },
    { x: 200, y: 50 },
    { x: 330, y: 90 },
    { x: 330, y: 210 },
    { x: 200, y: 250 },
  ];
  const tangle = [
    [0, 2], [0, 4], [1, 3], [1, 5], [2, 4], [3, 5], [0, 3], [1, 2],
  ];
  const d = reduced ? 0.01 : 1;
  return (
    <>
      {tangle.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
          stroke="var(--brand-border)" strokeWidth={1.5}
          initial={{ opacity: 0.55 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9 * d, delay: (0.5 + i * 0.05) * d, ease: EASE_OUT }}
        />
      ))}
      <motion.line
        x1={70} y1={150} x2={330} y2={150}
        stroke="var(--brand)" strokeWidth={3} strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8 * d, delay: 1.1 * d, ease: EASE_IN_OUT }}
      />
      {nodes.map((n, i) => (
        <motion.circle
          key={i}
          cx={n.x} cy={n.y} r={9}
          fill="var(--surface)" stroke="var(--border)" strokeWidth={1.5}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 * d, delay: i * 0.06 * d, ease: EASE_OUT }}
        />
      ))}
      <motion.circle
        cx={200} cy={150} r={26}
        fill="var(--brand)"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 * d, delay: 1.3 * d, ease: EASE_BACK }}
      />
      <motion.path
        d="M188 150 l8 8 l16 -16"
        fill="none" stroke="var(--on-brand)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4 * d, delay: 1.7 * d, ease: EASE_OUT }}
      />
    </>
  );
}

/* 2. Flexible splits — a ring divided into uneven wedges */
function SplitsSvg({ reduced }: { reduced: boolean }) {
  const segments = [
    { start: -90, end: 10, color: "var(--brand)" },
    { start: 10, end: 95, color: "var(--brand-strong)" },
    { start: 95, end: 170, color: "#F2BE8F" },
    { start: 170, end: 270, color: "var(--brand-border)" },
  ];
  const r = 72;
  const cx = 200, cy = 150;
  function arcPoint(deg: number) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }
  const d0 = reduced ? 0.01 : 1;
  return (
    <>
      {segments.map((s, i) => {
        const p1 = arcPoint(s.start);
        const p2 = arcPoint(s.end);
        const large = s.end - s.start > 180 ? 1 : 0;
        const d = `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} 1 ${p2.x} ${p2.y} Z`;
        return (
          <motion.path
            key={i}
            d={d}
            fill={s.color}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5 * d0, delay: (0.3 + i * 0.12) * d0, ease: EASE_BACK }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          />
        );
      })}
      <circle cx={cx} cy={cy} r={30} fill="var(--surface)" />
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={cx - 10 + i * 10} cy={cy} r={3}
          fill="var(--text-2)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3 * d0, delay: (1 + i * 0.1) * d0 }}
        />
      ))}
    </>
  );
}

/* 3. Real-time balances — a live waveform with a traveling pulse */
function BalancesSvg({ reduced }: { reduced: boolean }) {
  const path = "M40 170 L100 170 L120 120 L150 210 L180 90 L210 170 L260 170 L285 140 L320 170 L360 170";
  const draw = reduced ? 0.01 : 1.1;
  return (
    <>
      <motion.path
        d={path}
        fill="none" stroke="var(--brand-border)" strokeWidth={2}
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: draw, ease: EASE_IN_OUT }}
      />
      <motion.path
        d={path}
        fill="none" stroke="var(--brand)" strokeWidth={3} strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: draw, ease: EASE_IN_OUT }}
      />
      {/* Pulse dot: draws once with the line, then keeps traveling the same path on a gentle loop. */}
      <motion.circle
        r={6} fill="var(--brand)"
        initial={{ offsetDistance: "0%", opacity: 0 }}
        whileInView={
          reduced
            ? { offsetDistance: "100%", opacity: 1 }
            : { offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }
        }
        viewport={{ once: true, amount: 0.5 }}
        transition={
          reduced
            ? { duration: draw, ease: EASE_IN_OUT }
            : { duration: 2.6, ease: EASE_IN_OUT, repeat: Infinity, repeatDelay: 0.5, times: [0, 0.08, 0.92, 1] }
        }
        style={{ offsetPath: `path("${path}")` }}
      />
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: draw }}
      >
        <rect x={272} y={198} width={62} height={30} rx={8} fill="var(--surface)" stroke="var(--border)" />
        <motion.circle
          cx={283} cy={213} r={3.5} fill="var(--color-green-600, #2E9B5F)"
          animate={reduced ? {} : { opacity: [1, 0.4, 1] }}
          transition={reduced ? {} : { duration: 1.6, repeat: Infinity, ease: EASE_IN_OUT }}
        />
        <text x={308} y={218} textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text)">Live</text>
      </motion.g>
    </>
  );
}

/* 4. Settle in a couple of taps — a checkmark with expanding rings */
function SettleSvg({ reduced }: { reduced: boolean }) {
  return (
    <>
      {!reduced && [0, 1].map((i) => (
        <motion.circle
          key={i}
          cx={200} cy={150} r={34}
          fill="none" stroke="var(--brand)" strokeWidth={1.5}
          initial={{ scale: 1, opacity: 0.5 }}
          whileInView={{ scale: 2.1, opacity: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.8, delay: 0.3 + i * 0.5, repeat: Infinity, repeatDelay: 0.6, ease: EASE_OUT }}
          style={{ transformOrigin: "200px 150px" }}
        />
      ))}
      <motion.circle
        cx={200} cy={150} r={38}
        fill="var(--brand)"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, ease: EASE_BACK }}
      />
      <motion.path
        d="M182 150 l13 13 l24 -28"
        fill="none" stroke="var(--on-brand)" strokeWidth={4.5} strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT }}
      />
      <motion.rect
        x={90} y={120} width={70} height={60} rx={10}
        fill="var(--surface)" stroke="var(--border)"
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 90 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
      <motion.rect
        x={240} y={120} width={70} height={60} rx={10}
        fill="var(--surface)" stroke="var(--border)"
        initial={{ opacity: 0, x: 250 }}
        whileInView={{ opacity: 1, x: 240 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </>
  );
}

/* 5. Recurring expenses — a looping refresh cycle */
function RecurringSvg({ reduced }: { reduced: boolean }) {
  const d1 = reduced ? 0.01 : 1;
  return (
    <>
      {/* Reveal once, then keep a slow continuous spin going — the whole point of "recurring" */}
      <motion.g
        initial={{ rotate: 0 }}
        whileInView={reduced ? {} : { rotate: 360 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={reduced ? {} : { duration: 18, repeat: Infinity, ease: "linear", delay: 1.6 }}
        style={{ transformOrigin: "200px 150px" }}
      >
        <motion.path
          d="M 200 90 A 60 60 0 1 1 143 131"
          fill="none" stroke="var(--brand)" strokeWidth={4} strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: d1, ease: EASE_IN_OUT }}
        />
        <motion.path
          d="M153 150 L143 131 L123 138"
          fill="none" stroke="var(--brand)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3 * d1, delay: 0.9 * d1 }}
        />
        <motion.path
          d="M 200 210 A 60 60 0 1 1 257 169"
          fill="none" stroke="var(--brand)" strokeWidth={4} strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: d1, delay: 0.3 * d1, ease: EASE_IN_OUT }}
        />
        <motion.path
          d="M247 150 L257 169 L277 162"
          fill="none" stroke="var(--brand)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.3 * d1, delay: 1.2 * d1 }}
        />
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={200} cy={150} r={4 + i * 5}
          fill="none" stroke="var(--brand-border)" strokeWidth={1}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4 * d1, delay: (1.4 + i * 0.1) * d1 }}
        />
      ))}
    </>
  );
}

/* 6. AI insights — an ascending trend line with a spark */
function InsightsSvg({ reduced }: { reduced: boolean }) {
  const bars = [30, 55, 40, 70, 50, 85];
  const d2 = reduced ? 0.01 : 1;
  return (
    <>
      {bars.map((h, i) => (
        <motion.rect
          key={i}
          x={70 + i * 44} y={220 - h} width={22} height={h} rx={4}
          fill="var(--brand-border)"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 * d2, delay: i * 0.08 * d2, ease: EASE_OUT }}
          style={{ transformOrigin: "bottom", transformBox: "fill-box" }}
        />
      ))}
      <motion.path
        d="M70 190 L114 165 L158 180 L202 130 L246 150 L290 95"
        fill="none" stroke="var(--brand)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: d2, delay: 0.5 * d2, ease: EASE_IN_OUT }}
      />
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5, delay: 1.5 * d2, ease: EASE_BACK }}
        style={{ transformOrigin: "290px 95px" }}
      >
        {/* Settles into place, then twinkles gently to draw the eye back to the summary */}
        <motion.g
          animate={reduced ? {} : { scale: [1, 1.18, 1], rotate: [0, 12, 0] }}
          transition={reduced ? {} : { duration: 2.2, repeat: Infinity, repeatDelay: 1.4, ease: EASE_IN_OUT, delay: 0.6 }}
          style={{ transformOrigin: "290px 95px" }}
        >
          <circle cx={290} cy={95} r={9} fill="var(--brand)" />
          <path d="M290 88 L292 94 L298 95 L292 97 L290 103 L288 97 L282 95 L288 94 Z" fill="var(--on-brand)" />
        </motion.g>
      </motion.g>
    </>
  );
}

const visuals = [SimplificationSvg, SplitsSvg, BalancesSvg, SettleSvg, RecurringSvg, InsightsSvg];

const features = [
  {
    eyebrow: "Settling",
    title: "Fewer transfers, by default",
    description: "Every debt in a group runs through the same graph-reduction calculation. A trip that would otherwise need 45 transfers settles in 9 or fewer, automatically, every time a balance changes.",
    href: "/product/debt-simplification",
  },
  {
    eyebrow: "Splitting",
    title: "Split it however it was spent",
    description: "Equal, exact, by percentage, or by shares. Switch methods freely, expense by expense, so the split always matches how the group actually spent the money.",
    href: "/product/flexible-splits",
  },
  {
    eyebrow: "Balances",
    title: "Numbers that never go stale",
    description: "Balances update the moment someone logs an expense, live, for every member currently looking at the group. No pull-to-refresh, no reopening the screen for the right number.",
    href: "/product/real-time-balances",
  },
  {
    eyebrow: "Settling",
    title: "Settle in a couple of taps",
    description: "Mark a balance fully paid in one tap, or record a partial payment. Divisio recalculates exactly what's left, no multi-step wizard required.",
    href: "/product/settle-summary",
  },
  {
    eyebrow: "Logging",
    title: "Recurring expenses log themselves",
    description: "Rent, subscriptions, the weekly grocery run. Set it once and Divisio logs it automatically at every interval, no confirmation tap required.",
    href: "/product",
  },
  {
    eyebrow: "Insights",
    title: "Where the money actually went",
    description: "A deterministic category breakdown and spend trend, with a short AI-written summary layered on top. The AI only writes the sentence, never the number.",
    href: "/product",
  },
];

function HighlightRow({
  eyebrow,
  title,
  description,
  href,
  reverse,
  Visual,
  reduced,
  isLast,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  reverse?: boolean;
  Visual: React.ComponentType<{ reduced: boolean }>;
  reduced: boolean;
  isLast?: boolean;
}) {
  return (
    <div
      className="highlights-row"
      style={{
        width: "100%",
        borderBottom: isLast ? "none" : "2px solid var(--text)",
      }}
    >
      <div
        className="highlights-row-grid"
        style={{
          boxSizing: "border-box",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          alignItems: "stretch",
          minHeight: 380,
        }}
      >
        <div
          style={{
            order: reverse ? 2 : 1,
            background: "#F2EBDD",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "var(--spacing-8)",
            boxSizing: "border-box",
          }}
        >
          <VisualFrame>
            <Visual reduced={reduced} />
          </VisualFrame>
        </div>
        <motion.div
          style={{
            order: reverse ? 1 : 2,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingTop: "var(--spacing-20)",
            paddingBottom: "var(--spacing-20)",
            paddingLeft: reverse ? GUTTER : "var(--spacing-16)",
            paddingRight: reverse ? "var(--spacing-16)" : GUTTER,
            background: "var(--bg)",
            boxSizing: "border-box",
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          variants={fadeUp}
        >
          <div style={{ width: "100%", maxWidth: "calc((var(--container-width) - var(--spacing-20)) / 2)" }}>
            <span
              style={{
                display: "block",
                fontSize: "var(--font-size-xs)",
                fontWeight: "var(--font-weight-semibold)",
                color: "var(--brand-strong)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "var(--spacing-6)",
              }}
            >
              {eyebrow}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px, 2.6vw, 30px)",
                fontWeight: "var(--font-weight-bold)",
                letterSpacing: "-0.02em",
                lineHeight: 1.2,
                color: "var(--text)",
                marginBottom: "var(--spacing-8)",
              }}
            >
              {title}
            </h3>
            <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65, marginBottom: "var(--spacing-10)" }}>
              {description}
            </p>
            <Button href={href} hierarchy="secondary" size="md" shape="rounded">
              Explore
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function HighlightsSection() {
  const reduced = useReducedMotion() ?? false;
  return (
    <section style={{ background: "#F2EBDD" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "border-box" }}>
        <motion.div
          style={{ textAlign: "center", maxWidth: 640, margin: "0 auto var(--spacing-16)" }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeUp}
        >
          <span
            style={{
              display: "block",
              fontSize: "var(--font-size-xs)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--brand-strong)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "var(--spacing-10)",
            }}
          >
            Highlights
          </span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px, 3.4vw, 42px)",
              fontWeight: "var(--font-weight-bold)",
              letterSpacing: "-0.025em",
              lineHeight: 1.15,
              color: "var(--text)",
            }}
          >
            The features that do the most work.
          </h2>
        </motion.div>
      </div>

      <div className="highlights-rows" style={{ position: "relative", borderTop: "2px solid var(--text)" }}>
        <div
          aria-hidden
          className="highlights-vline"
          style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: 2,
            background: "var(--text)",
            transform: "translateX(-50%)",
            pointerEvents: "none",
          }}
        />

        {features.map((f, i) => (
          <HighlightRow
            key={f.title}
            eyebrow={f.eyebrow}
            title={f.title}
            description={f.description}
            href={f.href}
            reverse={i % 2 === 0}
            Visual={visuals[i]}
            reduced={reduced}
            isLast={i === features.length - 1}
          />
        ))}
      </div>

      <section style={{ padding: "var(--section-spacing) var(--spacing-12)", background: "var(--brand)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 var(--spacing-12)" }}>
          <GlassCTA
            headline="See the rest of what it can do."
            description="These are just the highlights. Every capability, worked example and all, is below."
            primaryLabel="Get started"
            secondaryLabel="See all capabilities"
            secondaryHref="/product#capabilities"
          />
        </div>
      </section>

      <style>{`
        @media (max-width: 820px) {
          .highlights-row-grid { grid-template-columns: 1fr !important; }
          .highlights-row-grid > div { order: unset !important; }
          .highlights-vline { display: none !important; }
        }
      `}</style>
    </section>
  );
}
