"use client";

import { type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";

export interface BentoCardProps {
  title: string;
  body: string;
  href: string;
  icon: IconSvgElement;
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
  dark?: boolean;
}

const cardBase: CSSProperties = {
  position: "relative",
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  overflow: "hidden",
  minHeight: 190,
  height: "100%",
  padding: "var(--spacing-6)",
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-3)",
  boxShadow: "var(--shadow-sm)",
  textDecoration: "none",
};

function handleMove(event: ReactMouseEvent<HTMLAnchorElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  card.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function BentoCard({ title, body, href, icon, colSpan, dark }: BentoCardProps) {
  const darkStyle: CSSProperties = dark
    ? {
        background:
          "linear-gradient(165deg, color-mix(in srgb, var(--brand) 55%, black 45%) 0%, black 70%)," +
          "radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--brand) 40%, transparent) 0%, transparent 55%)",
        border: "1px solid color-mix(in srgb, white 12%, transparent)",
      }
    : {};

  return (
    <a
      href={href}
      onMouseMove={handleMove}
      className={`bento-card${dark ? " bento-card-dark" : ""}`}
      style={{ ...cardBase, ...darkStyle, gridColumn: colSpan === 2 ? "span 2" : undefined }}
    >
      <span className="bento-card-spotlight" aria-hidden="true" />
      <HugeiconsIcon
        icon={icon}
        size={90}
        strokeWidth={1}
        className="bento-card-watermark"
        style={{ position: "absolute", top: "var(--spacing-6)", right: "var(--spacing-6)", color: dark ? "#fff" : "var(--brand)", opacity: dark ? 0.14 : 0.1 }}
      />
      <HugeiconsIcon icon={icon} size={28} strokeWidth={1.6} style={{ position: "relative", color: dark ? "#fff" : "var(--brand)", marginBottom: "var(--spacing-5)" }} />
      <div style={{ position: "relative", fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.01em", marginBottom: "var(--spacing-3)", color: dark ? "#fff" : "var(--text-1)" }}>
        {title}
      </div>
      <p style={{ position: "relative", fontSize: "var(--font-size-sm)", color: dark ? "rgba(255,255,255,0.75)" : "var(--text-2)", lineHeight: 1.65, maxWidth: colSpan === 2 ? 640 : 420, marginBottom: "var(--spacing-6)" }}>
        {body}
      </p>
      <span className="bento-card-cta" style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 6, fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-semibold)", color: dark ? "#fff" : "var(--brand)" }}>
        Learn more
        <HugeiconsIcon icon={ArrowRight02Icon} size={15} strokeWidth={2} className="bento-card-arrow" />
      </span>
    </a>
  );
}

export function BentoGrid({ children }: { children: ReactNode }) {
  return (
    <div className="bento-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-6)" }}>
      {children}
      <style>{`
        .bento-card {
          transition: border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease;
        }
        .bento-card:hover {
          border-color: var(--brand-border);
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
        .bento-card-dark:hover {
          border-color: color-mix(in srgb, white 24%, transparent);
        }
        .bento-card-watermark { transition: opacity 0.3s ease, transform 0.4s ease; }
        .bento-card:hover .bento-card-watermark { opacity: 0.16; transform: scale(1.08); }
        .bento-card-arrow { transition: transform 0.25s ease; }
        .bento-card:hover .bento-card-arrow { transform: translateX(3px); }

        .bento-card-spotlight {
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--brand) 18%, transparent), transparent 70%);
        }
        .bento-card-dark .bento-card-spotlight {
          background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, white 16%, transparent), transparent 70%);
        }
        .bento-card:hover .bento-card-spotlight { opacity: 1; }

        .bento-card::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          border-radius: inherit;
          opacity: 0;
          transition: opacity 0.3s ease;
          box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--brand) 45%, transparent);
        }
        .bento-card:hover::after { opacity: 1; }
        .bento-card-dark::after {
          box-shadow: inset 0 0 0 1px color-mix(in srgb, white 35%, transparent);
        }

        @media (max-width: 768px) {
          .bento-grid { grid-template-columns: 1fr !important; }
          .bento-grid > * { grid-column: span 1 !important; }
        }
      `}</style>
    </div>
  );
}
