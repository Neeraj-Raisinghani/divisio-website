"use client";
import { useEffect, useState } from "react";
import GsapReveal from "@/components/about/GsapReveal";
import UseCasesTabs from "@/components/about/UseCasesTabs";
import GlassCTA from "@/components/GlassCTA";
import FeatureLedger from "@/components/use-cases/FeatureLedger";

const wrap: React.CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };

export default function UseCasesContent() {
  const [initialTabId, setInitialTabId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) setInitialTabId(hash);
  }, []);

  return (
    <>
      <section style={{ padding: "120px var(--spacing-12) var(--section-spacing)" }}>
        <GsapReveal>
          <div style={{ ...wrap, textAlign: "center" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, maxWidth: 560, margin: "0 auto" }}>
              Split <span style={{ color: "var(--brand)" }}>together</span>
            </h1>
            <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", marginTop: "var(--spacing-10)", maxWidth: 480, margin: "var(--spacing-10) auto 0", lineHeight: 1.65 }}>
              One live balance, settled down to the fewest transfers possible.
            </p>
          </div>
        </GsapReveal>
      </section>

      <section id="use-cases-tabs" style={{ padding: "var(--spacing-24) var(--spacing-12) var(--section-spacing)", background: "var(--brand-dim)" }}>
        <div style={wrap}>
          <UseCasesTabs initialTabId={initialTabId} />
        </div>
      </section>

      <section style={{ padding: "var(--section-spacing) var(--spacing-12)", background: "var(--brand)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <GlassCTA
            headline="See your group's balance."
            description="No setup call, no sample data. Add your first expense and watch the settle-up number update in front of you."
            secondaryLabel="Back to home"
            secondaryHref="/"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-spacing) var(--spacing-12)", background: "#F2EBDD" }}>
        <div style={wrap}>
          <GsapReveal y={16}>
            <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto var(--spacing-24)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-8)" }}>
                Every scenario, itemized.
              </h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.7 }}>
                Past equal splits and settle-up reminders, here&apos;s what actually handles the messy real-world cases.
              </p>
            </div>
          </GsapReveal>
          <FeatureLedger />
        </div>
      </section>
    </>
  );
}
