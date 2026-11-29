import type { Metadata } from "next";
import Button from "@/components/Button";
import FoldText from "@/components/FoldText";

export const metadata: Metadata = {
  title: "About",
  description: "Divisio was built to end the awkward money conversation after every trip. One graph algorithm, minimum transfers, no spreadsheet needed.",
  alternates: { canonical: "https://divisio.in/about" },
  openGraph: { title: "About | Divisio", description: "Built to end the awkward money conversation after every trip.", url: "https://divisio.in/about" },
};

const wrap: React.CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: `0 var(--spacing-12)`, boxSizing: "content-box" };

export default function AboutPage() {
  return (
    <>
      <section style={{ paddingTop: 120, paddingBottom: "var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: "var(--spacing-14)" }}>
              Built to end the<br />money conversation.
            </h1>
            <div style={{ fontSize: "var(--font-size-md)", lineHeight: 1.75 }}>
              <FoldText
                text={'Every trip ends with 200 WhatsApp messages. Half of them are just "wait who paid for the hotel?" The spreadsheet is abandoned. The reminders get awkward. Divisio fixes this in one tap.'}
                foldStyle="paper"
                splitBy="word"
                hinge="top"
                trigger="scroll"
                foldAngle={80}
                duration={0.5}
                stagger={0.03}
                staggerFrom="start"
                ease="power3.out"
                fontSize="var(--font-size-md)"
                fontWeight="var(--font-weight-regular)"
                color="var(--text-2)"
                style={{ letterSpacing: "normal", lineHeight: 1.75 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats row */}
      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div style={wrap}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)" }} className="stats-grid">
            {[
              { value: "0", label: "Spreadsheets needed", color: "var(--color-green-500)", bg: "var(--color-green-100)" },
              { value: "∞", label: "Groups per user", color: "var(--color-blue-500)", bg: "var(--color-blue-100)" },
              { value: "Min", label: "Transfers, always", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
            ].map((s, i) => (
              <div key={s.label} style={{ padding: "var(--spacing-20) var(--spacing-16)", background: s.bg, textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-4xl)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", color: s.color, lineHeight: 1, marginBottom: "var(--spacing-4)" }}>{s.value}</div>
                <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "var(--section-spacing) var(--spacing-12)", borderTop: "1px solid var(--border)" }}>
        <div style={wrap}>
          <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-2xl)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.02em", marginBottom: "var(--spacing-8)" }}>Neeraj Raisinghani</h2>
            <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75, marginBottom: "var(--spacing-12)" }}>
              Designer and developer building products for the internet. Divisio is a personal project, built out of real trips, real arguments, and a belief that software should solve the whole problem, not half of it.
            </p>
            <div style={{ display: "flex", gap: "var(--spacing-6)", flexWrap: "wrap", justifyContent: "center" }}>
              <Button href="https://neerajraisinghani.com" size="md" hierarchy="primary" shape="rounded">neerajraisinghani.com</Button>
              <Button href="mailto:divisio@neerajraisinghani.com" size="md" hierarchy="ghost" shape="rounded">divisio@neerajraisinghani.com</Button>
              <Button href="https://linkedin.com/in/neerajraisinghani" size="md" hierarchy="ghost" shape="rounded">LinkedIn</Button>
            </div>
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 640px) { .stats-grid { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
