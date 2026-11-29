"use client";
import GradientASCII from "@/components/GradientASCII";

// Literal hex (WebGL shaders don't read CSS vars): --brand / --color-orange-500
// plus the hero's cream background and a light neutral for mid-tones.
const BRAND = "#FF5E1F";
const CREAM = "#FFFAF3";
const NEUTRAL = "#D8D8D8";

/**
 * Full-bleed ASCII gradient background for the hero. Decorative only
 * (aria-hidden, pointer-events none) — never competes with headline/CTA
 * readability or click targets.
 */
export default function HeroParticles() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute", inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        // Fade the effect out behind the fixed, transparent navbar (~96px)
        // so the brand-orange logo/CTA there keep contrast against cream.
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0, black 140px)",
        maskImage: "linear-gradient(to bottom, transparent 0, black 140px)",
      }}
    >
      <GradientASCII
        colors={[NEUTRAL, BRAND]}
        shape="horizon"
        characters=" .:-=+*#%@"
        cellSize={13}
        density={0.95}
        glyphOpacity={0.95}
        gradientOpacity={0.85}
        glow={0.45}
        flicker={0.15}
        softness={0.75}
        scale={1.35}
        flow={0.4}
        speed={0.5}
        grain={0.04}
        lightMode
        mouseInteraction
        scrambleRadius={0.12}
        clickEffect="wave"
        intro
      />
    </div>
  );
}
