"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import GlareHover from "@/components/reactbits/GlareHover";

// Same three-panel pillar composition as the reference hero, in Divisio's
// own light palette: cream/surface grounds, brand orange standing in for
// the reference's silver highlight. Each panel sweeps a glare on hover,
// and the pillars drift at different speeds as the hero scrolls past —
// a depth parallax, near panel slowest, far panel fastest.

export default function HeroPanels() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const near = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -24]);
  const mid = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -48]);
  const far = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -80]);

  return (
    <div ref={ref} className="hero-panels" style={{ display: "flex", alignItems: "stretch", gap: 2, height: "100%" }}>
      {/* Panel 1 — near plane, drifts slowest */}
      <GlareHover
        width="100%"
        height="100%"
        borderRadius="0px"
        glareColor="#FFFDF8"
        glareOpacity={0.55}
        glareAngle={-30}
        glareSize={60}
        style={{ flex: "0 0 23%" }}
      >
        <div style={{ width: "100%", height: "100%", background: "var(--brand-dim)", overflow: "hidden", position: "relative" }}>
          <motion.div
            style={{
              position: "absolute",
              left: "20%",
              bottom: 0,
              width: "90%",
              height: "78%",
              borderRadius: "50% 50% 0 0",
              y: near,
              background:
                "linear-gradient(100deg, var(--brand-dim) 0%, var(--brand-border) 22%, var(--brand) 46%, #FFFDF8 58%, var(--brand-border) 78%, var(--brand-dim) 100%)",
            }}
          />
        </div>
      </GlareHover>

      {/* Panel 2 — mid plane, two overlapping pillars */}
      <GlareHover
        width="100%"
        height="100%"
        borderRadius="0px"
        glareColor="#FFFDF8"
        glareOpacity={0.5}
        glareAngle={-30}
        glareSize={70}
        style={{ flex: "0 0 41%" }}
      >
        <div style={{ width: "100%", height: "100%", background: "var(--surface)", overflow: "hidden", position: "relative" }}>
          <motion.div
            style={{
              position: "absolute",
              left: "-10%",
              bottom: 0,
              width: "85%",
              height: "96%",
              borderRadius: "50% 50% 0 0",
              y: mid,
              background:
                "linear-gradient(105deg, var(--surface) 0%, var(--brand-border) 20%, var(--brand-strong) 40%, #FFFDF8 55%, var(--brand) 68%, var(--brand-border) 86%, var(--surface) 100%)",
            }}
          />
          <motion.div
            style={{
              position: "absolute",
              right: "4%",
              bottom: 0,
              width: "52%",
              height: "82%",
              borderRadius: "50% 50% 0 0",
              y: near,
              background:
                "linear-gradient(100deg, var(--surface) 0%, var(--brand-border) 25%, var(--brand) 55%, var(--surface-2) 85%, var(--surface) 100%)",
            }}
          />
        </div>
      </GlareHover>

      {/* Panel 3 — far plane, drifts fastest */}
      <GlareHover
        width="100%"
        height="100%"
        borderRadius="0px"
        glareColor="#FFDCC2"
        glareOpacity={0.4}
        glareAngle={-30}
        glareSize={60}
        style={{ flex: "0 0 30%" }}
      >
        <div style={{ width: "100%", height: "100%", background: "var(--text)", overflow: "hidden", position: "relative" }}>
          <motion.div
            style={{
              position: "absolute",
              left: "10%",
              top: "6%",
              width: "14%",
              height: "88%",
              y: far,
              background: "linear-gradient(180deg, #FFFDF8 0%, var(--brand) 55%, color-mix(in srgb, var(--text) 60%, var(--brand)) 100%)",
            }}
          />
          <motion.div
            style={{
              position: "absolute",
              right: 0,
              bottom: 0,
              width: "62%",
              height: "40%",
              y: far,
              background: "var(--brand)",
              borderRadius: "14px 14px 0 0",
            }}
          />
        </div>
      </GlareHover>
    </div>
  );
}
