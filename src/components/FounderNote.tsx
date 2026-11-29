export default function FounderNote() {
  return (
    <div
      style={{
        maxWidth: 680, margin: "0 auto", textAlign: "center",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--spacing-6)",
      }}
    >
      <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: "var(--font-weight-semibold)", lineHeight: 1.4, letterSpacing: "-0.01em" }}>
        &ldquo;I built Divisio because every trip I&apos;ve been on ended the same way — someone opening a calculator at midnight trying to figure out who owes who. I wanted a version of that night that takes one link and zero arguments.&rdquo;
      </p>
      <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)" }}>
        — Neeraj Raisinghani, founder
      </p>
    </div>
  );
}
