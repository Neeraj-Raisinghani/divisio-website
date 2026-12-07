"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { TelegramIcon, ScanIcon, PencilEdit02Icon, RepeatIcon, CalendarAdd02Icon } from "@hugeicons/core-free-icons";

const items = [
  {
    icon: TelegramIcon,
    title: "Text the Telegram bot",
    description: "\"Paid 600 for dinner, split with Ravi and Ash.\" That's the whole interaction, the bot parses it, confirms it, logs it. No app, no login, no buttons.",
  },
  {
    icon: ScanIcon,
    title: "Snap the receipt",
    description: "Upload a photo of the bill and Divisio pulls the amount straight off it. Faster than typing it in by hand.",
  },
  {
    icon: PencilEdit02Icon,
    title: "Add it right in app when you want control",
    description: "Manual entry for when you want to set the split method, category, and the date yourself, too.",
  },
  {
    icon: RepeatIcon,
    title: "Let your recurring expense log itself too",
    description: "Rent, subscriptions, the weekly grocery run. Set it once and Divisio logs it every cycle too.",
  },
  {
    icon: CalendarAdd02Icon,
    title: "Backfill the expense you forgot last week",
    description: "Log an expense for any past date, not just now. Nothing has to happen that exact moment, too.",
  },
];

export default function LoggingCapabilitiesSection() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const breakpoints = items.map((_, i) => i / items.length);
    const closest = breakpoints.reduce((acc, bp, i) => (Math.abs(latest - bp) < Math.abs(latest - breakpoints[acc]) ? i : acc), 0);
    setActive(closest);
  });

  return (
    <section style={{ padding: "var(--section-spacing) 0", background: "var(--bg)" }}>
      <div ref={ref} style={{ height: `${items.length * 100}vh`, position: "relative" }}>
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto var(--spacing-20)", padding: "0 var(--spacing-12)", boxSizing: "border-box" }}>
            <span
              style={{
                display: "block",
                fontSize: "var(--font-size-xs)",
                fontWeight: "var(--font-weight-semibold)",
                color: "var(--brand-strong)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "var(--spacing-10)",
              }}
            >
              Logging capabilities
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 3.4vw, 42px)",
                fontWeight: "var(--font-weight-bold)",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                color: "var(--text)",
              }}
            >
              Three ways to log, for every moment.
            </h2>
          </div>

        <div
          className="logging-caps-grid"
          style={{
            maxWidth: "var(--container-width)",
            margin: "0 auto",
            padding: "0 var(--spacing-12)",
            boxSizing: "border-box",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "var(--spacing-20)",
            alignItems: "center",
          }}
        >
          <div>
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <div
                  key={item.title}
                  style={{
                    borderTop: "1px solid var(--border)",
                    padding: "var(--spacing-14) 0",
                    opacity: isActive ? 1 : 0.4,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)", marginBottom: "var(--spacing-6)" }}>
                    <HugeiconsIcon icon={item.icon} size={18} color={isActive ? "var(--brand-strong)" : "var(--text-2)"} strokeWidth={1.8} />
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--font-size-lg)",
                        fontWeight: isActive ? "var(--font-weight-bold)" : "var(--font-weight-semibold)",
                        color: "var(--text)",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                  {isActive && (
                    <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65, paddingLeft: "calc(18px + var(--spacing-8))" }}>
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>

          <div
            style={{
              position: "relative",
              borderRadius: "var(--radius-6, 28px)",
              overflow: "hidden",
              background: "var(--text)",
              aspectRatio: "4 / 3",
              boxSizing: "border-box",
            }}
          >
            <img
              src="/divisio.png"
              alt="The Divisio dashboard, showing group balances and recent expenses"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "left center" }}
            />
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(0deg, color-mix(in srgb, var(--text) 85%, transparent) 0%, transparent 55%)",
                pointerEvents: "none",
              }}
            />
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ position: "absolute", left: "var(--spacing-16)", right: "var(--spacing-16)", bottom: "var(--spacing-16)" }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: "var(--font-size-sm)",
                  fontWeight: "var(--font-weight-semibold)",
                  color: "var(--on-brand)",
                  background: "color-mix(in srgb, var(--on-brand) 18%, transparent)",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  marginBottom: "var(--spacing-8)",
                }}
              >
                {items[active].title}
              </span>
            </motion.div>
          </div>
        </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .logging-caps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
