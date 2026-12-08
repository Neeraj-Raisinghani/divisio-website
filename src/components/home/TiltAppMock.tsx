"use client";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import AppFrameDashboard from "@/components/about/AppFrameDashboard";
import AppFrameReveal from "@/components/about/AppFrameReveal";

const MAX_TILT = 7; // degrees — subtle, not gimmicky

/**
 * Drop-in replacement for the flat hero app mock: tilts a few degrees
 * toward the cursor, damped and subtle (Apple-product-page style), flat
 * and static under prefers-reduced-motion.
 *
 * Plain CSS 3D transform, not a WebGL/react-three-fiber scene — rendering
 * the mock through a <Html transform> plane inside a Canvas (the previous
 * approach) depends on getting camera distance / distanceFactor math exactly
 * right or the content silently renders at the wrong scale. This guarantees
 * the mock is always visible.
 */
export default function TiltAppMock() {
  const shouldReduceMotion = !!useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    const el = wrapRef.current;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${-ny * MAX_TILT}deg) rotateY(${nx * MAX_TILT}deg)`;
    });
  };

  const handlePointerLeave = () => {
    if (!wrapRef.current) return;
    cancelAnimationFrame(frame.current);
    wrapRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <AppFrameReveal>
      <div
        style={{
          width: "100%",
          margin: "0 auto",
          animation: shouldReduceMotion ? "none" : "float 5s ease-in-out infinite",
          animationDelay: "1s",
        }}
      >
        <div
          ref={wrapRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            transition: "transform 0.3s ease-out",
            transformStyle: "preserve-3d",
          }}
        >
          <div
            style={{
              borderRadius: "var(--radius-4)",
              overflow: "hidden",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-2xl)",
              background: "var(--surface)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-6)",
                padding: "var(--spacing-8) var(--spacing-12)",
                borderBottom: "1px solid var(--border)",
                background: "var(--surface)",
              }}
            >
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#FEBC2E" }} />
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#28C840" }} />
            </div>
            <AppFrameDashboard />
          </div>
        </div>
      </div>
    </AppFrameReveal>
  );
}
