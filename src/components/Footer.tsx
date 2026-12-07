import Link from "next/link";
import Button from "./Button";
import TextPressure from "./TextPressure";

const productLinks = [
  { href: "/product/debt-simplification", label: "Debt Simplification" },
  { href: "/product/flexible-splits", label: "Flexible Splits" },
  { href: "/product/real-time-balances", label: "Real-time Balances" },
  { href: "/product/group-management", label: "Group Management" },
  { href: "/product/settle-summary", label: "Settle Summary" },
];

const companyLinks = [
  { href: "/use-cases", label: "Use Cases" },
  { href: "/about", label: "About" },
  { href: "/changelog", label: "Changelog" },
  { href: "/faq", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

function Column({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.1em", textTransform: "uppercase", color: "color-mix(in srgb, var(--on-brand) 65%, transparent)", marginBottom: "var(--spacing-8)" }}>
        {label}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)" }}>
        {children}
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "var(--brand)", color: "var(--on-brand)", overflow: "hidden" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", padding: "clamp(32px, 5vw, 48px) var(--spacing-12) 0", boxSizing: "content-box" }}>
        {/* CTA band (2-column: headline left, button right) */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "var(--spacing-10)", paddingBottom: "clamp(32px, 5vw, 48px)" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-bold)", fontSize: "clamp(26px, 3vw, 38px)", letterSpacing: "-0.025em", lineHeight: 1.15, color: "var(--on-brand)", margin: 0 }}>
            Ready to stop<br />chasing payments?
          </h2>
          <Button href="https://app.divisio.neerajraisinghani.com" size="lg" hierarchy="primary" shape="rounded" style={{ background: "var(--on-brand)", color: "var(--brand)" }}>
            Get started
          </Button>
        </div>

        <div style={{ borderTop: "1px solid color-mix(in srgb, var(--on-brand) 25%, transparent)" }} />

        {/* Nav columns */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--spacing-20)", padding: "clamp(32px, 5vw, 48px) 0" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(40px, 6vw, 96px)" }}>
            <Column label="Product">
              {productLinks.map((l) => (
                <Link key={l.href} href={l.href} style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--on-brand)" }}>{l.label}</Link>
              ))}
            </Column>
            <Column label="About">
              {companyLinks.map((l) => (
                <Link key={l.href} href={l.href} style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--on-brand)" }}>{l.label}</Link>
              ))}
            </Column>
            <Column label="Legal">
              <Link href="/privacy" style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--on-brand)" }}>Privacy Policy</Link>
              <Link href="/terms" style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--on-brand)" }}>Terms of Service</Link>
            </Column>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(40px, 6vw, 96px)" }}>
            <Column label="Contact">
              <a href="mailto:divisio@neerajraisinghani.com" style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-medium)", color: "var(--on-brand)" }}>divisio@neerajraisinghani.com</a>
              <a href="https://www.linkedin.com/in/neeraj-raisinghani/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" style={{ display: "inline-flex", width: 28, height: 28, borderRadius: "var(--radius-1)", background: "color-mix(in srgb, var(--on-brand) 15%, transparent)", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--on-brand)"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>
              </a>
            </Column>
          </div>
        </div>

        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 2vw, 24px)", marginTop: "clamp(8px, 2vw, 24px)" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <TextPressure
              text="divisio"
              idle="none"
              clickRipple
              textColor="var(--on-brand)"
              minFontSize={64}
            />
          </div>
        </div>

        <div style={{ borderTop: "1px solid color-mix(in srgb, var(--on-brand) 25%, transparent)", padding: "var(--spacing-10) 0", display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "var(--spacing-8)", textAlign: "center" }}>
          <span style={{ fontSize: "var(--font-size-xs)", color: "color-mix(in srgb, var(--on-brand) 75%, transparent)" }}>
            © {new Date().getFullYear()} <a href="https://divisio.neerajraisinghani.com" target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>Divisio</a>. All rights reserved.
          </span>
          <a href="https://neerajraisinghani.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: "var(--font-size-xs)", color: "color-mix(in srgb, var(--on-brand) 75%, transparent)" }}>
            Shipped by Neeraj Raisinghani
          </a>
        </div>
      </div>
    </footer>
  );
}
