"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export interface ProductCardProps {
  title: string;
  description: string;
  href: string;
  illustration: ReactNode;
}

export function ProductCard({ title, description, href, illustration }: ProductCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP({ scope: cardRef });

  const handleEnter = contextSafe(() => {
    gsap.killTweensOf(iconRef.current);
    gsap.to(iconRef.current, {
      scale: 1.15,
      y: -6,
      x: 6,
      color: "var(--brand)",
      opacity: 1,
      duration: 0.5,
      ease: "back.out(2.2)",
      overwrite: "auto",
    });
  });

  const handleLeave = contextSafe(() => {
    gsap.killTweensOf(iconRef.current);
    gsap.to(iconRef.current, {
      scale: 1,
      y: 0,
      x: 0,
      color: "var(--text-3)",
      opacity: 0.4,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  return (
    <Link
      className="pc-card"
      href={href}
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="pc-image">
        <div className="pc-icon-wrap" ref={iconRef}>
          {illustration}
        </div>
        <div className="pc-image-text">
          <span className="pc-headline">{title}</span>
          <p className="pc-desc">{description}</p>
        </div>
      </div>
    </Link>
  );
}

export function ProductCardGrid({ children }: { children: ReactNode }) {
  return (
    <div className="pc-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
      {children}
      <style>{`
        .pc-grid {
          grid-template-columns: repeat(4, 1fr);
        }

        @media (max-width: 1100px) {
          .pc-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 640px) {
          .pc-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        .pc-card {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          height: 320px;
          border-radius: var(--radius-4, 12px);
          overflow: hidden;
          text-decoration: none;
          border: 1px solid var(--border);
          position: relative;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease;
        }

        .pc-card:hover {
          transform: scale(1.05) translateY(-3px);
          box-shadow: var(--shadow-md);
          z-index: 2;
        }

        .pc-image {
          position: relative;
          width: 100%;
          height: 100%;
          background: var(--brand-dim);
          flex: 1;
          overflow: hidden;
        }

        .pc-icon-wrap {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 240px;
          height: 240px;
          right: -56px;
          bottom: -20px;
          color: var(--text-3);
          opacity: 0.5;
          will-change: transform, opacity, color;
        }

        .pc-image-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
          position: absolute;
          width: calc(100% - 48px);
          max-width: 260px;
          left: 24px;
          top: 24px;
        }

        .pc-headline {
          font-family: var(--font-display);
          font-weight: var(--font-weight-semibold, 500);
          font-size: 20px;
          line-height: 25px;
          letter-spacing: -0.01em;
          color: var(--text);
        }

        .pc-desc {
          font-family: var(--font-body);
          font-weight: var(--font-weight-regular, 400);
          font-size: 14px;
          line-height: 18px;
          color: var(--text-2);
          margin: 0;
        }
      `}</style>
    </div>
  );
}
