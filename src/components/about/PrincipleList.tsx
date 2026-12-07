"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PrincipleItem {
  text: string;
}

export default function PrincipleList({
  heading,
  items,
  tone,
}: {
  heading: string;
  items: PrincipleItem[];
  tone: "reject" | "build";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const color = tone === "build" ? "var(--color-green-700)" : "var(--color-red-500)";
  const bg = tone === "build" ? "var(--color-green-100)" : "var(--color-red-100)";
  const mark = tone === "build" ? "✓" : "✕";

  useGSAP(
    () => {
      const rows = containerRef.current?.querySelectorAll(".principle-row");
      if (!rows || !rows.length) return;
      gsap.set(rows, { opacity: 0, x: tone === "build" ? -24 : 24 });
      ScrollTrigger.batch(rows, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.08,
          }),
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--font-size-lg)",
          fontWeight: "var(--font-weight-semibold)",
          color: "var(--text)",
          marginBottom: "var(--spacing-8)",
        }}
      >
        {heading}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-5)" }}>
        {items.map((item) => (
          <div
            key={item.text}
            className="principle-row"
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "var(--spacing-5)",
              padding: "var(--spacing-5) var(--spacing-6)",
              borderRadius: "var(--radius-3)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            <span
              style={{
                flexShrink: 0,
                width: 24,
                height: 24,
                borderRadius: "var(--radius-full)",
                background: bg,
                color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
                fontWeight: "var(--font-weight-bold)",
              }}
            >
              {mark}
            </span>
            <span style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.6, paddingTop: 2 }}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
