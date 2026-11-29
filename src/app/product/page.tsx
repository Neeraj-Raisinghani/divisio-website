"use client";
import Link from "next/link";
import Tag from "@/components/Tag";

const wrap: React.CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };

const features = [
  { href: "/product/debt-simplification", title: "Debt Simplification", desc: "A graph algorithm reduces all group debts to the minimum possible transfers. Every time, for any group size.", tag: "Core", tagColor: "blue" as const },
  { href: "/product/flexible-splits", title: "Flexible Splits", desc: "Equal, exact amounts, percentages, or shares. Every real-world split scenario handled without workarounds.", tag: "Splitting", tagColor: "green" as const },
  { href: "/product/real-time-balances", title: "Real-time Balances", desc: "Add an expense, everyone's balance updates instantly across all devices.", tag: "Live", tagColor: "orange" as const },
  { href: "/product/group-management", title: "Group Management", desc: "Separate groups for trips, flats, friend squads. Unlimited groups, invite via link, full history.", tag: "Organisation", tagColor: "purple" as const },
  { href: "/product/settle-summary", title: "Settle Summary", desc: "One screen showing exactly who pays whom, with a direct share to WhatsApp.", tag: "Settlement", tagColor: "lime" as const },
];

export default function ProductIndexPage() {
  return (
    <>
      <section style={{ paddingTop: 120, paddingBottom: "var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06 }}>
              Everything Divisio can do.
            </h1>
          </div>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
            {features.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 2fr auto",
                  gap: "var(--spacing-20)",
                  alignItems: "center",
                  padding: "var(--spacing-14) var(--spacing-12)",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-3)",
                  boxShadow: "var(--shadow-xs)",
                  transition: "box-shadow 0.2s ease, transform 0.2s ease",
                }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "var(--shadow-md)"; el.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLElement; el.style.boxShadow = "var(--shadow-xs)"; el.style.transform = "translateY(0)"; }}
                className="feature-row"
              >
                <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(16px, 2vw, 20px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.02em" }}>{f.title}</div>
                <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{f.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
                  <Tag color={f.tagColor} variant="light">{f.tag}</Tag>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M9 4L13 8L9 12" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 640px) { .feature-row { grid-template-columns: 1fr !important; gap: var(--spacing-6) !important; } .feature-row > *:last-child { display: none; } }`}</style>
    </>
  );
}
