"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SpecularButton from "@/components/SpecularButton";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Literal hex, not CSS vars — SpecularButton's WebGL probe reads fillStyle off
// a detached canvas with no DOM cascade. Keep in sync with --bg / --text.
const CREAM = "#FFFAF3";
const INK = "#2A2A28";

/**
 * Mid-page CTA: full-bleed brand-orange band, ledger-style hairline rule,
 * centered serif headline with a filled + outline button pair, both using
 * the same specular shimmer as the rest of the site's primary CTAs.
 */
interface GlassCTAProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function GlassCTA({
  headline = "Stop doing the math.",
  description = "Add expenses as they happen. Divisio works out who pays whom, with the fewest transfers possible.",
  primaryLabel = "Get started",
  primaryHref = "https://app.divisio.neerajraisinghani.com",
  secondaryLabel = "See how it works",
  secondaryHref = "/#how-it-works",
}: GlassCTAProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      gsap.set(panel, { opacity: 1, scale: 1, filter: "blur(0px)" });
      return;
    }

    gsap.set(panel, { opacity: 0, scale: 0.96, filter: "blur(6px)" });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(panel, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.8, ease: "power3.out" });
      },
    });
  }, { scope: sectionRef });

  return (
    <div ref={sectionRef} style={{ width: "100%" }}>
      <div ref={panelRef} style={{ position: "relative", width: "100%", isolation: "isolate" }}>
        {/* fine paper-grain halftone, even across the whole band */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            opacity: 0.1,
            backgroundImage: "radial-gradient(var(--bg) 1.2px, transparent 1.2px)",
            backgroundSize: "10px 10px",
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            borderTop: "1px solid color-mix(in srgb, var(--bg) 35%, transparent)",
            borderBottom: "1px solid color-mix(in srgb, var(--bg) 35%, transparent)",
            padding: "var(--spacing-16) 0",
            textAlign: "left",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--spacing-10)",
          }}
        >
          <div style={{ maxWidth: 480 }}>
            <h2
              style={{
                fontFamily: "var(--font-cta-serif)",
                fontWeight: 400,
                fontSize: "clamp(32px, 4.2vw, 48px)",
                letterSpacing: "-0.01em",
                lineHeight: 1.08,
                color: "var(--bg)",
                marginBottom: "var(--spacing-4)",
              }}
            >
              {headline}
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--font-size-base)",
                color: "color-mix(in srgb, var(--bg) 82%, transparent)",
                lineHeight: 1.6,
                maxWidth: 420,
              }}
            >
              {description}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "flex-end", gap: "var(--spacing-5)", flexShrink: 0 }}>
            <SpecularButton
              href={primaryHref}
              size="lg"
              radius={8}
              tint={CREAM}
              tintOpacity={1}
              textColor={INK}
              lineColor={CREAM}
              baseColor={CREAM}
              target="_blank"
              rel="noopener noreferrer"
            >
              {primaryLabel}
            </SpecularButton>

            <SpecularButton
              href={secondaryHref}
              size="lg"
              radius={8}
              tint={CREAM}
              tintOpacity={0.06}
              textColor={CREAM}
              lineColor={CREAM}
              baseColor="#FF5E1F"
              style={{ border: "1px solid color-mix(in srgb, var(--bg) 45%, transparent)" }}
            >
              {secondaryLabel}
            </SpecularButton>
          </div>
        </div>
      </div>
    </div>
  );
}
