"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from "framer-motion";

/**
 * Scroll-tied entrance for the app-frame: as the section scrolls up from
 * below the hero into view, the dashboard rises, scales up from a slight
 * tilt, and sharpens into focus — settling flat once it reaches center.
 *
 * The range is anchored to viewport-relative points on the element itself
 * (95% down the viewport → 30% down), not to "the element's top at the very
 * bottom of the viewport" ("start end"). That old 0%-reference point only
 * ever exists for an element that starts fully below the fold; for one
 * that's already partially on screen at load (the hero mock, sitting right
 * under the headline), that scroll position doesn't exist, so progress
 * never cleanly clamps to 1.
 *
 * Once progress reaches 1, the element drops back to a plain, transform-
 * and filter-free wrapper instead of staying on an animated "rest" value
 * (`filter: blur(0px)`, `transform: scale(1) rotateX(0deg)`). Any non-`none`
 * filter — even blur(0) — keeps the browser rendering that element's text
 * through a compositing/filter pipeline rather than normal crisp text
 * rendering, which is why it looks permanently soft even long after the
 * reveal animation has finished.
 */
export default function AppFrameReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "start 0.3"] });
  const [settled, setSettled] = useState(!!shouldReduceMotion);
  // useScroll's very first measurement can itself already read >= 0.999 —
  // before layout has fully settled, or simply because the element already
  // satisfies the offset at scroll position 0 — which would let the old
  // "change" listener skip straight to settled and never render the
  // animated frames at all. Require having actually observed progress below
  // 1 first, so the reveal is guaranteed to play at least once.
  const sawUnsettledRef = useRef(false);

  const y = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [120, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [1, 1] : [0.88, 1]);
  const rotateX = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [10, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], shouldReduceMotion ? [1, 1, 1] : [0, 0.8, 1]);
  const blur = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [6, 0]);
  const filter = useTransform(blur, (b) => `blur(${b}px)`);

  // Once the reveal has genuinely completed, stay settled — scrolling back
  // up through the trigger zone shouldn't re-blur content the user has
  // already seen clearly.
  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (value < 0.999) {
      sawUnsettledRef.current = true;
      return;
    }
    if (sawUnsettledRef.current) setSettled(true);
  });

  if (settled) return <div>{children}</div>;

  return (
    <div ref={ref} style={{ perspective: 1400 }}>
      <motion.div style={{ y, scale, rotateX, opacity, filter, transformOrigin: "center top" }}>
        {children}
      </motion.div>
    </div>
  );
}
