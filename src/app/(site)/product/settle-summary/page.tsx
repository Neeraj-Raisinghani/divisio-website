import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Settle Summary",
  description: "One screen showing exactly who pays whom to clear all group debts. Share directly to WhatsApp in one tap.",
  alternates: { canonical: "https://divisio.in/product/settle-summary" },
  openGraph: { title: "Settle Summary | Divisio", description: "One screen. Everyone knows exactly what to do. Share to WhatsApp instantly.", url: "https://divisio.in/product/settle-summary" },
};

const wrap: React.CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };

export default function SettleSummaryPage() {
  return (
    <>
      <section style={{ paddingTop: 120, paddingBottom: "var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexDirection: "column", gap: 56, alignItems: "center", maxWidth: "var(--container-width)", margin: "0 auto" }}>
            <div style={{ textAlign: "center" }}>
              <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(30px, 4.5vw, 54px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: "var(--spacing-12)" }}>
                One screen.<br />Everyone knows<br />exactly what to do.
              </h1>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75, marginBottom: "var(--spacing-8)", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
                The settle summary shows the minimum transfers needed to clear all group debts  |  no ambiguity, no math, no one wondering if they&apos;ve covered their share.
              </p>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
                Share the summary directly to your WhatsApp group. Done.
              </p>
            </div>

            {/* Settle summary mock */}
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-4)", padding: "var(--spacing-12)", boxShadow: "var(--shadow-md)", width: "100%" }}>
              <div style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--text-3)", marginBottom: "var(--spacing-2)" }}>Goa Trip 2025</div>
              <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)", marginBottom: "var(--spacing-10)" }}>6 members · ₹27,900 total · 3 transfers to settle</div>

              <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-5)" }}>
                {[
                  { from: "Arjun", to: "You", amount: "₹1,400" },
                  { from: "Rohan", to: "Priya", amount: "₹950" },
                  { from: "Dev", to: "Sneha", amount: "₹600" },
                ].map((t, i) => (
                  <div key={i} style={{ padding: "var(--spacing-7) var(--spacing-8)", borderRadius: "var(--radius-3)", background: "var(--surface-2)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-5)" }}>
                      <div style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)" }}>{t.from}</div>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7H12M8 3L12 7L8 11" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <div style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)" }}>{t.to}</div>
                    </div>
                    <div style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: "var(--settle)", fontVariantNumeric: "tabular-nums" }}>{t.amount}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "var(--spacing-8)", display: "flex", gap: "var(--spacing-4)" }}>
                <Button size="md" hierarchy="primary" shape="rounded" style={{ flex: 1, justifyContent: "center" }}>Share to WhatsApp</Button>
                <Button size="md" hierarchy="ghost" shape="rounded" style={{ flex: 1, justifyContent: "center" }}>Copy link</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
