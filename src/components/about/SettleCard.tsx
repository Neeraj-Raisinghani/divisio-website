// Mirrors the 5-person / 3-transfer "after" example used by DebtGraph3D
// elsewhere on the site, so the same worked example recurs across pages.
const TRANSFERS = [
  { from: "You", to: "Arjun", amount: "₹2,150" },
  { from: "Rohan", to: "Priya", amount: "₹860" },
  { from: "Sneha", to: "You", amount: "₹430" },
];

export default function SettleCard() {
  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-4)",
        padding: "var(--spacing-8)",
        maxWidth: 360,
        boxShadow: "0 1px 2px color-mix(in srgb, var(--text) 6%, transparent)",
      }}
    >
      <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-3)", marginBottom: "var(--spacing-6)" }}>
        Settle up &middot; Goa trip
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
        {TRANSFERS.map((t, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "var(--spacing-5) var(--spacing-6)",
              background: "var(--bg)",
              borderRadius: "var(--radius-3)",
            }}
          >
            <span style={{ fontSize: "var(--font-size-sm)", color: "var(--text)" }}>
              {t.from} <span style={{ color: "var(--text-3)" }}>&rarr;</span> {t.to}
            </span>
            <span style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: "var(--brand)", fontVariantNumeric: "tabular-nums" }}>
              {t.amount}
            </span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "var(--spacing-6)", fontSize: "var(--font-size-xs)", color: "var(--text-3)" }}>
        3 transfers settle all 5 people. Without Divisio that could take 10.
      </div>
    </div>
  );
}
