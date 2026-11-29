"use client";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const columns = ["Divisio", "Spreadsheets", "Other split apps"];

const rows: { label: string; cells: [boolean | string, string, string] }[] = [
  { label: "Minimum-transfer settling", cells: [true, "Manual math", "Varies"] },
  { label: "Real-time balance updates", cells: [true, "Manual refresh", "Varies"] },
  { label: "No download required", cells: [true, "✓", "Usually needs an app"] },
  { label: "Unlimited groups", cells: [true, "✓", "Sometimes limited"] },
];

function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" style={{ filter: "drop-shadow(0 0 4px color-mix(in srgb, var(--brand) 60%, transparent))" }}>
      <path d="M3 8.5L6.2 11.5L13 4.5" stroke="var(--brand)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function WinTable() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const visible = reduced || inView;

  return (
    <div ref={ref} style={{ overflowX: "auto", width: "100%" }}>
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-3)",
          boxShadow: "var(--shadow-sm)",
          minWidth: 640,
        }}
      >
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr repeat(3, 1fr)", borderBottom: "1px solid var(--border)" }}>
          <div style={{ padding: "var(--spacing-5) var(--spacing-6)" }} />
          {columns.map((c, i) => (
            <div
              key={c}
              style={{
                padding: "var(--spacing-5) var(--spacing-6)",
                fontWeight: "var(--font-weight-semibold)",
                fontSize: "var(--font-size-sm)",
                textAlign: "center",
                background: i === 0 ? "var(--brand-dim)" : "transparent",
                color: i === 0 ? "var(--brand)" : "var(--text)",
              }}
            >
              {c}
            </div>
          ))}
        </div>

        {rows.map((row, idx) => (
          <motion.div
            key={row.label}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: reduced ? 0 : idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "grid",
              gridTemplateColumns: "2fr repeat(3, 1fr)",
              borderBottom: idx < rows.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <div style={{ padding: "var(--spacing-5) var(--spacing-6)", fontSize: "var(--font-size-sm)", color: "var(--text-2)" }}>{row.label}</div>
            {row.cells.map((cell, ci) => (
              <div
                key={ci}
                style={{
                  padding: "var(--spacing-5) var(--spacing-6)",
                  textAlign: "center",
                  fontSize: "var(--font-size-sm)",
                  color: ci === 0 ? "var(--text)" : "var(--text-2)",
                  background: ci === 0 ? "var(--brand-dim)" : "transparent",
                }}
              >
                {cell === true ? (
                  <span style={{ display: "inline-flex" }}>
                    <Check />
                  </span>
                ) : (
                  cell
                )}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
