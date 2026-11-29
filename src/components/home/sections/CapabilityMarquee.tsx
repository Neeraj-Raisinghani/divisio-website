"use client";

import { useReducedMotion } from "framer-motion";

const ROW_1 = ["Real-time balances", "Works in any browser", "Unlimited groups", "Minimum-transfer settling"];
const ROW_2 = ["Minimum transfers algorithm", "Invite via link", "No download needed", "Full expense history"];

function Pill({ label }: { label: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-full)",
        padding: "var(--spacing-3) var(--spacing-8)",
        fontSize: "var(--font-size-sm)",
        color: "var(--text-2)",
        whiteSpace: "nowrap",
        marginRight: "var(--spacing-6)",
      }}
    >
      {label}
    </span>
  );
}

function Row({ items, direction, duration }: { items: string[]; direction: "left" | "right"; duration: number }) {
  const animationName = direction === "left" ? "marquee-left" : "marquee-right";
  return (
    <div
      className="marquee-track"
      style={{
        display: "flex",
        width: "max-content",
        animation: `${animationName} ${duration}s linear infinite`,
      }}
    >
      {[0, 1].map((dup) => (
        <div key={dup} style={{ display: "flex" }}>
          {items.map((item, i) => (
            <Pill key={`${dup}-${item}-${i}`} label={item} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function CapabilityMarquee() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      style={{
        padding: "var(--spacing-20) 0",
        overflow: "hidden",
      }}
    >
      <div
        className="marquee-viewport"
        style={{
          position: "relative",
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          marginBottom: "var(--spacing-10)",
        }}
      >
        <Row items={ROW_1} direction="left" duration={28} />
      </div>
      <div
        className="marquee-viewport"
        style={{
          position: "relative",
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <Row items={ROW_2} direction="right" duration={32} />
      </div>

      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .marquee-viewport:hover .marquee-track {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none !important;
          }
        }
      `}</style>
      {shouldReduceMotion && (
        <style>{`.marquee-track { animation: none !important; }`}</style>
      )}
    </section>
  );
}
