"use client";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const included = ["Unlimited groups", "Full expense history", "Realtime balances", "No premium tiers, ever"];

export default function PriceFlip() {
  const reduced = useReducedMotion();
  const [yearly, setYearly] = useState(false);

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-4)",
        boxShadow: "var(--shadow-lg)",
        padding: "var(--spacing-10)",
        maxWidth: 380,
        width: "100%",
        textAlign: "center",
      }}
    >
      {/* Toggle */}
      <div
        style={{
          display: "inline-flex",
          background: "var(--surface-2)",
          borderRadius: "var(--radius-full)",
          padding: "var(--spacing-2)",
          marginBottom: "var(--spacing-8)",
        }}
      >
        {["Monthly", "Yearly"].map((label, i) => {
          const active = (i === 1) === yearly;
          return (
            <button
              key={label}
              onClick={() => setYearly(i === 1)}
              style={{
                border: "none",
                cursor: "pointer",
                padding: "6px 16px",
                borderRadius: "var(--radius-full)",
                fontSize: "var(--font-size-sm)",
                fontWeight: "var(--font-weight-medium)",
                background: active ? "var(--brand)" : "transparent",
                color: active ? "var(--on-brand)" : "var(--text-2)",
                transition: "background 0.2s ease, color 0.2s ease",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Price */}
      <div style={{ position: "relative", height: 80, display: "flex", alignItems: "center", justifyContent: "center", perspective: 400 }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 7vw, 72px)", fontWeight: "var(--font-weight-bold)", display: "flex", alignItems: "center" }}>
          <span>₹</span>
          <div style={{ position: "relative", display: "inline-block", width: "1.1ch", height: "1em", overflow: "hidden" }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={yearly ? "y" : "m"}
                initial={reduced ? false : { rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { rotateX: -90, opacity: 0 }}
                transition={{ duration: reduced ? 0.01 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ position: "absolute", left: 0, top: 0 }}
              >
                0
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={yearly ? "py" : "pm"}
          initial={reduced ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)", marginBottom: "var(--spacing-6)" }}
        >
          {yearly ? "per year" : "per month"}
        </motion.div>
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
        style={{
          display: "inline-block",
          background: "var(--brand-dim)",
          color: "var(--brand)",
          border: "1px solid var(--brand-border)",
          borderRadius: "var(--radius-full)",
          padding: "4px 14px",
          fontSize: "var(--font-size-xs)",
          fontWeight: "var(--font-weight-semibold)",
          marginBottom: "var(--spacing-8)",
        }}
      >
        No credit card, ever
      </motion.div>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, textAlign: "left", display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
        {included.map((item) => (
          <li key={item} style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", fontSize: "var(--font-size-sm)", color: "var(--text-2)" }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
              <path d="M3 8.5L6.2 11.5L13 4.5" stroke="var(--brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
