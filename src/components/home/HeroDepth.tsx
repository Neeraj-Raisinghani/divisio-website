"use client";
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Shared scroll-progress wrapper for the hero: text and mock drift at
 * different speeds (independent depth planes) as the hero scrolls past.
 */
export default function HeroDepth({
  text,
  mock,
}: {
  text: ReactNode;
  mock: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -36]);
  const mockY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -96]);
  const mockScale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [1, 0.96]);

  return (
    <div ref={ref}>
      <motion.div style={{ y: textY }}>{text}</motion.div>
      <motion.div style={{ y: mockY, scale: mockScale }}>{mock}</motion.div>
    </div>
  );
}
