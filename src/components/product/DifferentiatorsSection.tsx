"use client";
import { HugeiconsIcon } from "@hugeicons/react";
import GsapReveal from "@/components/about/GsapReveal";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import {
  UserAdd01Icon,
  Link04Icon,
  DoorOpenIcon,
} from "@hugeicons/core-free-icons";

const differentiators = [
  {
    icon: UserAdd01Icon,
    title: "Split with someone who's never heard of Divisio",
    text: "Add them to an expense and they're in the group instantly, balance and all. The moment they sign up, their whole history is already waiting for them.",
  },
  {
    icon: Link04Icon,
    title: "A friend ledger that follows people across groups",
    text: "Owe someone from a trip and a flat at the same time? One combined balance, not two separate tallies to track in your head.",
  },
  {
    icon: DoorOpenIcon,
    title: "Leaving a group never gets blocked",
    text: "No settle-up wall before you can exit, in either direction. Your balance stays visible, read-only, in history and in the friend ledger — it just stops pretending you're still active.",
  },
];

export default function DifferentiatorsSection() {
  return (
    <section style={{ padding: "var(--section-spacing) var(--spacing-12)" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto" }}>
        <GsapReveal>
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto var(--spacing-20)" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: "var(--font-weight-bold)",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                color: "var(--text)",
                marginBottom: "var(--spacing-10)",
              }}
            >
              What other apps make you configure, Divisio just does.
            </h2>
            <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.7 }}>
              No group roles, no approval queues, no settle-before-you-leave walls. Here's what that actually buys you.
            </p>
          </div>
        </GsapReveal>

        <div className="differentiators-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-16)" }}>
          {differentiators.map((d, i) => (
            <GsapReveal key={d.title} y={16} duration={0.6}>
              <SpotlightCard
                theme="light"
                spotlightColor="#FF5E1F"
                intensity={0.5}
                spotlightSize={260}
                proximity={120}
                borderGlow={0.5}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--spacing-10)",
                  height: "100%",
                  padding: "var(--spacing-16)",
                  borderRadius: "var(--radius-4)",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "var(--radius-2)",
                    background: "var(--brand-dim)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <HugeiconsIcon icon={d.icon} size={22} color="var(--brand-strong)" strokeWidth={1.6} />
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)", lineHeight: 1.3 }}>
                  {d.title}
                </div>
                <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{d.text}</p>
              </SpotlightCard>
            </GsapReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .differentiators-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
