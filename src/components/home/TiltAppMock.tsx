"use client";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import AppMock from "@/components/AppMock";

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
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        width: "100%",
        maxWidth: 420,
        margin: "0 auto",
        transition: "transform 0.3s ease-out",
        transformStyle: "preserve-3d",
      }}
    >
      <AppMock />
    </div>
  );
}
