/*
 * From Uiverse.io by Prince4fff - https://uiverse.io/Prince4fff/slippery-baboon-37
 * MIT License, Copyright (c) Prince4fff (Prince)
 *
 * Adapted to React/TSX for this project: class names scoped with an "ac-" prefix
 * to avoid collisions, original colors/animation/behavior kept as-is (card1 variant).
 */
"use client";
import Link from "next/link";
import type { ReactNode } from "react";

export interface ArrowCardProps {
  title: string;
  description: string;
  href: string;
}

export function ArrowCard({ title, description, href }: ArrowCardProps) {
  return (
    <Link className="ac-card1" href={href}>
      <p className="ac-title">{title}</p>
      <p className="ac-small">{description}</p>
      <div className="ac-go-corner">
        <div className="ac-go-arrow">→</div>
      </div>
    </Link>
  );
}

export function ArrowCardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="ac-grid" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {children}
      <style>{`
        .ac-card1 p {
          font-family: var(--font-body);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-regular, 400);
          line-height: 1.5;
          color: var(--text-2);
          margin: 0;
        }

        .ac-card1 p.ac-title {
          font-family: var(--font-display);
          font-size: var(--font-size-md);
          font-weight: var(--font-weight-bold);
          letter-spacing: -0.01em;
          color: var(--text);
          margin-bottom: var(--spacing-2);
        }

        .ac-card1 p.ac-small {
          font-size: var(--font-size-sm);
        }

        .ac-go-corner {
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          width: 32px;
          height: 32px;
          overflow: hidden;
          top: 0;
          right: 0;
          background-color: var(--brand);
          border-radius: 0 4px 0 32px;
        }

        .ac-go-arrow {
          margin-top: -4px;
          margin-right: -4px;
          color: var(--on-brand);
          font-family: var(--font-body);
        }

        .ac-card1 {
          display: block;
          position: relative;
          max-width: 262px;
          background-color: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-3);
          padding: 32px 24px;
          margin: 12px;
          text-decoration: none;
          z-index: 0;
          overflow: hidden;
        }

        .ac-card1:before {
          content: "";
          position: absolute;
          z-index: -1;
          top: -16px;
          right: -16px;
          background: var(--brand);
          height: 32px;
          width: 32px;
          border-radius: 32px;
          transform: scale(1);
          transform-origin: 50% 50%;
          transition: transform 0.25s ease-out;
        }

        .ac-card1:hover:before {
          transform: scale(21);
        }

        .ac-card1:hover p {
          transition: all 0.3s ease-out;
          color: color-mix(in srgb, var(--on-brand) 80%, transparent);
        }

        .ac-card1:hover p.ac-title {
          color: var(--on-brand);
        }
      `}</style>
    </div>
  );
}
