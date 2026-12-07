"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import SpecularButton from "@/components/SpecularButton";
import Grainient from "@/components/reactbits/Grainient";
import { HugeiconsIcon } from "@hugeicons/react";
import { FlashIcon } from "@hugeicons/core-free-icons";

// Literal hex, not CSS vars — SpecularButton's WebGL probe reads fillStyle
// off a detached canvas with no DOM cascade. Keep in sync with --bg / --text.
const CREAM = "#FFFAF3";
const INK = "#2A2A28";

export default function ProductHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const textY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, -56]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], shouldReduceMotion ? [1, 1] : [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [0, 60]);

  return (
    <section ref={sectionRef} style={{ padding: "76px 1vw 1vh" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          borderRadius: "var(--radius-6, 28px)",
          overflow: "hidden",
          background: "var(--brand)",
          minHeight: "calc(100vh - 76px - 1vh)",
          padding: "var(--spacing-16) var(--spacing-12)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          boxSizing: "border-box",
        }}
      >
        <motion.div style={{ position: "absolute", inset: -40, y: bgY, zIndex: 0 }}>
          <Grainient
            colors={["#B23A0E", "#FF5E1F", "#FF7A38", "#FF9A5C"]}
            angle={55}
            flow={0.7}
            silk={0.3}
            grainAmount={0.06}
            style={{ position: "absolute", inset: 0 }}
          />
        </motion.div>

        <motion.div style={{ position: "relative", zIndex: 1, maxWidth: 880, margin: "0 auto", y: textY, opacity: textOpacity }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "var(--spacing-6)",
              fontSize: "var(--font-size-sm)",
              fontWeight: "var(--font-weight-semibold)",
              color: "var(--on-brand)",
              background: "color-mix(in srgb, var(--on-brand) 16%, transparent)",
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              marginBottom: "var(--spacing-16)",
            }}
          >
            <HugeiconsIcon icon={FlashIcon} size={16} color="var(--on-brand)" strokeWidth={2} />
            Product
          </span>

          <SplitText
            tag="h1"
            text="Everything Divisio does."
            effect="rise"
            splitType="words"
            staggerFrom="start"
            trigger="load"
            delay={0.1}
            duration={0.7}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(40px, 6vw, 76px)",
              fontWeight: "var(--font-weight-bold)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "var(--on-brand)",
              marginBottom: "var(--spacing-16)",
            }}
          />

          <BlurText
            text="No roles. No approvals. No budgets to configure. Just the fewest transfers it takes to settle up, updated the moment anyone logs an expense."
            effect="blur"
            animateBy="words"
            direction="bottom"
            staggerFrom="start"
            trigger="load"
            delay={25}
            stepDuration={0.3}
            blur={6}
            distance={16}
            color="color-mix(in srgb, var(--on-brand) 85%, transparent)"
            style={{ fontSize: "var(--font-size-lg)", lineHeight: 1.6, justifyContent: "center", marginBottom: "var(--spacing-20)" }}
          />

          <div style={{ display: "flex", justifyContent: "center", gap: "var(--spacing-8)", flexWrap: "wrap" }}>
            <SpecularButton
              href="https://app.divisio.neerajraisinghani.com"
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
              Get started free
            </SpecularButton>

            <SpecularButton
              href="#capabilities"
              size="lg"
              radius={8}
              tint={CREAM}
              tintOpacity={0.06}
              textColor={CREAM}
              lineColor={CREAM}
              baseColor="#FF5E1F"
              style={{ border: "1px solid color-mix(in srgb, var(--bg) 45%, transparent)" }}
            >
              See how it works
            </SpecularButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
