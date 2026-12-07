"use client";

function CheckDot() {
  return (
    <span
      aria-hidden
      style={{
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: "#2E9B5F",
        color: "#fff",
        fontSize: 10,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      ✓
    </span>
  );
}

function CardFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      style={{
        background: "var(--bg)",
        borderRadius: "var(--radius-4)",
        border: "1px solid var(--border)",
        boxShadow: "0 24px 48px -16px rgba(42, 42, 40, 0.18)",
        overflow: "hidden",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "var(--spacing-10) var(--spacing-12)", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)" }}>
          <span style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)" }}>{label}</span>
          <span
            style={{
              fontSize: "10px",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--brand-strong)",
              background: "var(--brand-dim)",
              padding: "2px 7px",
              borderRadius: "var(--radius-full)",
            }}
          >
            Beta
          </span>
        </div>
        <span style={{ color: "var(--text-3)", fontSize: 16, lineHeight: 1 }}>&times;</span>
      </div>
      {children}
    </div>
  );
}

function ParsedRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "var(--spacing-8) var(--spacing-10)", borderBottom: "1px solid var(--border)" }}>
      <span style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)" }}>
        <CheckDot />
        <span>
          <div style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)" }}>{label}</div>
          <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-2)" }}>{value}</div>
        </span>
      </span>
      <span style={{ color: "var(--text-3)", fontSize: 13 }}>&#8250;</span>
    </div>
  );
}

function ParsedPanel({ rows }: { rows: { label: string; value: string }[] }) {
  return (
    <div style={{ padding: "0 var(--spacing-12) var(--spacing-12)" }}>
      <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-2)", marginBottom: "var(--spacing-6)" }}>Parsed from your entry</div>
      <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-2)", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "var(--spacing-8) var(--spacing-10)", borderBottom: "1px solid var(--border)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)", fontSize: "var(--font-size-sm)", color: "var(--text)" }}>
            <CheckDot /> {rows.length} fields matched
          </span>
          <span style={{ color: "var(--text-3)", fontSize: 11 }}>&#9662;</span>
        </div>
        {rows.map((row) => (
          <ParsedRow key={row.label} label={row.label} value={row.value} />
        ))}
      </div>
    </div>
  );
}

export function ChatLogMock() {
  return (
    <CardFrame label="Log with Divisio">
      <div style={{ padding: "var(--spacing-12)" }}>
        <div style={{ background: "var(--brand-dim)", borderRadius: "var(--radius-2)", padding: "var(--spacing-10)", fontSize: "var(--font-size-sm)", color: "var(--text)", lineHeight: 1.5 }}>
          Paid 600 for dinner, split with Ravi and Ash
        </div>
      </div>
      <ParsedPanel
        rows={[
          { label: "Amount", value: "₹600" },
          { label: "Split with", value: "Ravi, Ash" },
          { label: "Category", value: "Food & Drink" },
        ]}
      />
    </CardFrame>
  );
}

export function ScanLogMock() {
  return (
    <CardFrame label="Scan a receipt">
      <div style={{ padding: "var(--spacing-12)" }}>
        <div
          style={{
            borderRadius: "var(--radius-2)",
            border: "1px dashed var(--border)",
            padding: "var(--spacing-14)",
            textAlign: "center",
            fontSize: "var(--font-size-xs)",
            color: "var(--text-2)",
          }}
        >
          receipt.jpg uploaded
        </div>
      </div>
      <ParsedPanel
        rows={[
          { label: "Amount", value: "₹1,240" },
          { label: "Merchant", value: "Cafe Noir" },
          { label: "Category", value: "Food & Drink" },
        ]}
      />
    </CardFrame>
  );
}

export function TypeLogMock() {
  return (
    <CardFrame label="Add an expense">
      <div style={{ padding: "var(--spacing-12)", display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
        {[
          { label: "Amount", value: "₹2,000" },
          { label: "Split method", value: "Equal" },
          { label: "Category", value: "Accommodation" },
        ].map((row) => (
          <div key={row.label} style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-2)", padding: "var(--spacing-8) var(--spacing-10)" }}>
            <div style={{ fontSize: "var(--font-size-xs)", color: "var(--text-2)", marginBottom: 2 }}>{row.label}</div>
            <div style={{ fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)" }}>{row.value}</div>
          </div>
        ))}
      </div>
    </CardFrame>
  );
}
