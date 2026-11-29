"use client";
import { useRef, type ReactNode } from "react";
import Reveal2 from "@/components/home/Reveal2";
import Button from "@/components/Button";

const ICONS: Record<string, ReactNode> = {
  graph: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" />
      <path d="M8 7.5l2.5 8.5M16 7.5l-2.5 8.5" />
    </svg>
  ),
  splits: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v6H4zM4 14h7v6H4zM13 14h7v6h-7z" />
    </svg>
  ),
  live: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  ),
  groups: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.3" />
      <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5M14.5 15.3c2.6.3 4.5 2 4.5 4.2" />
    </svg>
  ),
  share: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="5" r="2.5" /><circle cx="18" cy="19" r="2.5" />
      <path d="M8.3 10.8l7.4-4.1M8.3 13.2l7.4 4.1" />
    </svg>
  ),
  free: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="12" rx="2" /><path d="M3 10h18M7 14h4" />
    </svg>
  ),
};

const FEATURES = [
  { title: "Minimum transfer count", desc: "A reduction algorithm turns up to 45 possible transfers into 9 or fewer, clearing all balances due.", icon: "graph" },
  { title: "Flexible split formats", desc: "Equal shares, exact amounts, or percentages -- every real-world group split works, no manual maths.", icon: "splits" },
  { title: "Instant balance update", desc: "Add an expense and every member's balance updates instantly, on any device, with no refresh needed.", icon: "live" },
  { title: "Unlimited group spaces", desc: "Separate groups for trips, flats, and friend squads, each with its own members and balance history.", icon: "groups" },
  { title: "One-tap settle summary", desc: "One screen shows exactly who pays whom, with a single tap, to share the summary direct to WhatsApp.", icon: "share" },
  { title: "Free, no signup needed", desc: "Only the group creator needs an account -- everyone else joins by link and views balances for free.", icon: "free" },
];

export default function WhyChooseDivisio() {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="why-choose-layout" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--spacing-20)", alignItems: "start" }}>
      <div className="why-choose-sticky" style={{ position: "sticky", top: 140 }}>
        <Reveal2>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-6)" }}>
            Why choose Divisio?
          </h2>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75, marginBottom: "var(--spacing-5)" }}>
            Everything you need to stop doing group-expense math by hand, from the first expense you log to the last payment that settles the group. No spreadsheets, no manual splitting, no chasing people down for what they owe.
          </p>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75, marginBottom: "var(--spacing-8)" }}>
            Built for real groups: trips, flats, and friend circles where expenses pile up fast and nobody wants to be the one tracking it all.
          </p>
          <Button href="/product" size="md" hierarchy="primary" shape="rounded">
            See how it works
          </Button>
        </Reveal2>
      </div>

      <div className="why-choose-cards" style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)" }}>
        {FEATURES.map((f, i) => (
          <Reveal2 key={f.title} delay={i * 0.08}>
            <div
              className="why-choose-cell"
              style={{
                position: "relative",
                padding: "var(--spacing-8) var(--spacing-10)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-3)",
              }}
            >
              <span
                className="why-choose-bar"
                style={{
                  position: "absolute", left: 0, top: "var(--spacing-8)",
                  width: 3, height: 20, borderRadius: "var(--radius-full)",
                  background: "var(--border)", transition: "background 0.2s, height 0.2s",
                }}
              />
              <div style={{ color: "var(--brand)", marginBottom: "var(--spacing-5)" }}>{ICONS[f.icon]}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.01em", marginBottom: "var(--spacing-3)" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.75 }}>{f.desc}</p>
            </div>
          </Reveal2>
        ))}
      </div>

      <style>{`
        .why-choose-cell:hover .why-choose-bar { background: var(--brand); height: 28px; }
        @media (max-width: 768px) {
          .why-choose-layout { grid-template-columns: 1fr !important; }
          .why-choose-sticky { position: static !important; top: auto !important; margin-bottom: var(--spacing-10); }
        }
      `}</style>
    </div>
  );
}
