"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const POINTS = [
  {
    title: "Private by default",
    desc: "Group data is only visible to members of that group. No public profiles, no discovery feed.",
    path: "M12 2l8 4v6c0 5-3.4 8.4-8 10-4.6-1.6-8-5-8-10V6l8-4z",
  },
  {
    title: "No ads, ever",
    desc: "Divisio isn't funded by showing you ads inside an app about your friends' money.",
    path: "M4 6h16M4 12h16M4 18h10",
  },
  {
    title: "We don't sell your data",
    desc: "Your expenses and balances are yours. They're not a product we sell to anyone.",
    path: "M4 4h16v12H4zM4 16l4 4h8l4-4",
  },
];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".trust-card");

    cards.forEach((card) => {
      const path = card.querySelector("path");
      if (path instanceof SVGPathElement) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      }
    });

    ScrollTrigger.batch(cards, {
      start: "top 85%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power3.out" });
        batch.forEach((card, i) => {
          const path = card.querySelector("path");
          if (path instanceof SVGPathElement) {
            gsap.to(path, { strokeDashoffset: 0, duration: 0.9, delay: 0.15 * i + 0.1, ease: "power2.out" });
          }
        });
      },
    });
  }, { scope: ref });

  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-10)" }} className="trust-grid">
      {POINTS.map((p) => (
        <div
          key={p.title}
          className="trust-card"
          style={{
            opacity: 0,
            transform: "translateY(24px)",
            textAlign: "center",
            padding: "var(--spacing-10) var(--spacing-6)",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-3)",
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ margin: "0 auto var(--spacing-6)" }}>
            <path d={p.path} />
          </svg>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.01em", marginBottom: "var(--spacing-3)" }}>
            {p.title}
          </h3>
          <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.7 }}>{p.desc}</p>
        </div>
      ))}
      <style>{`
        @media (max-width: 768px) {
          .trust-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
