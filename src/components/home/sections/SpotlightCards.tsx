"use client";

import { useRef, useState, useEffect, MouseEvent } from "react";
import Link from "next/link";

const FEATURES = [
  { n: "01", title: "Debt simplification", body: "Graph reduction algorithm finds the minimum payments to clear all balances. Works for any group size." },
  { n: "02", title: "Flexible splits", body: "Equal, exact amounts, percentages, or shares. Every real-world split scenario handled." },
  { n: "03", title: "Real-time balances", body: "Add an expense and every member sees their balance update instantly." },
  { n: "04", title: "Group management", body: "Separate groups for each trip, flat, or squad. Unlimited groups, full history, invite via link." },
  { n: "05", title: "Settle summary", body: "One screen showing exactly who pays whom. Share directly to WhatsApp." },
];

function SpotlightCard({ n, title, body, hoverEnabled }: { n: string; title: string; body: string; hoverEnabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!hoverEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={{
        position: "relative",
        padding: "var(--spacing-14)",
        borderRadius: "var(--radius-3)",
        background: "var(--text)",
        border: "1px solid color-mix(in srgb, var(--on-brand) 12%, transparent)",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      {hoverEnabled && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--brand) 25%, transparent), transparent 70%)",
            transition: "background 100ms linear",
            pointerEvents: "none",
            zIndex: 0,
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            borderRadius: "var(--radius-2)",
            border: "1px solid color-mix(in srgb, var(--on-brand) 20%, transparent)",
            marginBottom: "var(--spacing-10)",
            fontSize: "var(--font-size-xs)",
            fontWeight: "var(--font-weight-bold)",
            fontVariantNumeric: "tabular-nums",
            color: "var(--on-brand)",
          }}
        >
          {n}
        </div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-size-md)",
            fontWeight: "var(--font-weight-semibold)",
            letterSpacing: "-0.015em",
            marginBottom: "var(--spacing-4)",
            color: "var(--on-brand)",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: "var(--font-size-sm)",
            color: "color-mix(in srgb, var(--on-brand) 70%, transparent)",
            lineHeight: 1.65,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  );
}

function CtaTile({ hoverEnabled }: { hoverEnabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!hoverEnabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  return (
    <Link href="/product" style={{ display: "block" }}>
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        style={{
          position: "relative",
          padding: "var(--spacing-14)",
          borderRadius: "var(--radius-3)",
          background: "var(--text)",
          border: "1px solid color-mix(in srgb, var(--on-brand) 12%, transparent)",
          overflow: "hidden",
          isolation: "isolate",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        {hoverEnabled && (
          <div
            aria-hidden
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--brand) 25%, transparent), transparent 70%)",
              transition: "background 100ms linear",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />
        )}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-size-md)",
            fontWeight: "var(--font-weight-semibold)",
            color: "var(--on-brand)",
          }}
        >
          See all features
        </div>
      </div>
    </Link>
  );
}

export default function SpotlightCards() {
  const [hoverEnabled, setHoverEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setHoverEnabled(mq.matches);
    const listener = (e: MediaQueryListEvent) => setHoverEnabled(e.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  return (
    <section style={{ padding: "var(--spacing-24) 0", background: "var(--text)" }}>
      <div style={{ maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "var(--spacing-8)",
          }}
          className="spotlight-grid"
        >
          {FEATURES.map((f) => (
            <SpotlightCard key={f.n} n={f.n} title={f.title} body={f.body} hoverEnabled={hoverEnabled} />
          ))}
          <CtaTile hoverEnabled={hoverEnabled} />
        </div>
      </div>

      <style>{`@media (max-width: 768px) { .spotlight-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}
