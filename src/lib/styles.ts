import type { CSSProperties } from "react";

export const wrap: CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };

export const section: CSSProperties = { padding: "var(--section-spacing) var(--spacing-12)" };
export const heroSection: CSSProperties = { padding: "120px var(--spacing-12) var(--section-spacing)" };
export const divSection: CSSProperties = { padding: "var(--section-spacing) var(--spacing-12)", borderTop: "1px solid var(--border)" };

export const eyebrow: CSSProperties = {
  fontSize: "var(--font-size-xs)", fontWeight: "var(--font-weight-semibold)", letterSpacing: "0.08em",
  textTransform: "uppercase" as const, color: "var(--text-3)", marginBottom: 16,
};

export const eyebrowBrand: CSSProperties = { ...eyebrow, color: "var(--brand)" };

export const h1: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(34px, 5vw, 60px)",
  fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: 24,
};

export const h2: CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(26px, 3.5vw, 44px)",
  fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", lineHeight: 1.1, marginBottom: 20,
};

export const lead: CSSProperties = { fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75 };
