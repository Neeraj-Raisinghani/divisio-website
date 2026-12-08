"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import GsapReveal from "@/components/about/GsapReveal";
import { GitBranchIcon, ListViewIcon, Wallet01Icon } from "@hugeicons/core-free-icons";

const levels = [
  {
    icon: GitBranchIcon,
    title: "Simplified",
    description: "Divisio reduces every debt in the group to the fewest payments possible. The default for every new group.",
  },
  {
    icon: ListViewIcon,
    title: "Raw",
    description: "Switch it off per group to see every individual debt, unreduced, exactly as each expense created it.",
  },
  {
    icon: Wallet01Icon,
    title: "Partial",
    description: "Settle the whole balance in one tap, or record a partial payment. Either way, nothing is forced all-or-nothing.",
  },
];

export default function ControlLevelsSection() {
  return (
    <section style={{ padding: "var(--section-spacing) var(--spacing-12)", background: "var(--surface-tan)" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto" }}>
        <GsapReveal>
          <div
            className="control-header"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "var(--spacing-16)",
              marginBottom: "var(--spacing-20)",
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: "var(--font-weight-bold)",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                color: "var(--text)",
                maxWidth: 420,
              }}
            >
              You decide how much Divisio simplifies.
            </h2>
            <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.6, maxWidth: 380, textAlign: "right" }}>
              From a fully reduced settlement to the raw, unsimplified list, pick the right view for each group.
            </p>
          </div>
        </GsapReveal>

        <div className="control-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-16)" }}>
          {levels.map((l, i) => (
            <GsapReveal key={l.title} y={16} duration={0.6 + i * 0.05}>
              <div
                style={{
                  borderRadius: "var(--radius-4)",
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  aria-hidden
                  style={{
                    height: 96,
                    background: "linear-gradient(180deg, var(--brand-dim) 0%, color-mix(in srgb, var(--bg) 100%, transparent) 100%)",
                    display: "flex",
                    alignItems: "flex-start",
                    padding: "var(--spacing-12)",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "var(--radius-2)",
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 10px -4px color-mix(in srgb, var(--text) 15%, transparent)",
                    }}
                  >
                    <HugeiconsIcon icon={l.icon} size={20} color="var(--brand-strong)" strokeWidth={1.6} />
                  </div>
                </div>

                <div style={{ padding: "var(--spacing-14) var(--spacing-14) var(--spacing-16)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)", marginBottom: "var(--spacing-6)" }}>
                    {l.title}
                  </div>
                  <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{l.description}</p>
                </div>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .control-header { flex-direction: column; align-items: flex-start !important; }
          .control-header p { text-align: left !important; }
        }
        @media (max-width: 640px) {
          .control-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
