"use client";
import Reveal2 from "@/components/home/Reveal2";

const FACTS = [
  { stat: "45 → 9", label: "max transfers to settle a 10-person group" },
  { stat: "Free", label: "no cost to create a group or add expenses" },
  { stat: "0", label: "app installs required for members to view balances" },
  { stat: "100%", label: "balances always match across every member's device" },
];

/**
 * A static (non-scrolling) proof-points row right after the hero — the
 * standard hero -> trust-signal -> features SaaS flow, done with only facts
 * already established elsewhere on the site (debt-simplification copy,
 * WhyChooseDivisio, meta description). No fake numbers, no logos.
 */
export default function ProofStrip() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "var(--spacing-8)" }} className="proof-strip">
      {FACTS.map((f, i) => (
        <Reveal2 key={f.stat} delay={i * 0.08} y={16}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 2.6vw, 34px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.02em", color: "var(--brand)" }}>
              {f.stat}
            </div>
            <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", marginTop: "var(--spacing-2)", lineHeight: 1.5 }}>
              {f.label}
            </div>
          </div>
        </Reveal2>
      ))}
      <style>{`
        @media (max-width: 768px) {
          .proof-strip { grid-template-columns: repeat(2, 1fr) !important; row-gap: var(--spacing-14) !important; }
        }
      `}</style>
    </div>
  );
}
