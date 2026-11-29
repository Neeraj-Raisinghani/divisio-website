"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Item = { id: number; initial: string; color: string; text: string };

const LINES: { initial: string; color: string; text: string }[] = [
  { initial: "P", color: "var(--color-blue-500)", text: "Priya added ₹1,200 for Hotel" },
  { initial: "R", color: "var(--color-green-500)", text: "Rohan settled ₹450 with You" },
  { initial: "A", color: "var(--color-orange-500)", text: "Arjun added ₹300 for Dinner" },
  { initial: "S", color: "var(--color-purple-500)", text: "Sneha added ₹800 for Cab" },
  { initial: "Y", color: "var(--color-red-500)", text: "You added ₹250 for Snacks" },
  { initial: "A", color: "var(--color-orange-500)", text: "Arjun settled ₹600 with Priya" },
  { initial: "P", color: "var(--color-blue-500)", text: "Priya added ₹950 for Groceries" },
  { initial: "R", color: "var(--color-green-500)", text: "Rohan added ₹1,500 for Scooter rental" },
];

const VISIBLE = 4;
const TARGET_TOTAL = 12400;

function useCountUp(target: number, skip: boolean) {
  const [value, setValue] = useState(skip ? target : 0);
  useEffect(() => {
    if (skip) return;
    let raf: number;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setValue(Math.round(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, skip]);
  return value;
}

export default function LiveActivityFeed() {
  const reduceMotion = useReducedMotion();
  const [items, setItems] = useState<Item[]>(() =>
    LINES.slice(0, VISIBLE).map((l, i) => ({ id: i, ...l }))
  );
  const counterRef = useRef(VISIBLE);
  const total = useCountUp(TARGET_TOTAL, !!reduceMotion);

  useEffect(() => {
    if (reduceMotion) return;
    const interval = setInterval(() => {
      const next = LINES[counterRef.current % LINES.length];
      const id = counterRef.current;
      counterRef.current += 1;
      setItems((prev) => {
        const updated = [{ id, ...next }, ...prev];
        return updated.slice(0, VISIBLE);
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <div
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-4)",
        boxShadow: "var(--shadow-xl)",
        padding: "var(--spacing-8)",
        maxWidth: 320,
        width: "100%",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          fontSize: "var(--font-size-sm)",
          fontWeight: "var(--font-weight-semibold)",
          color: "var(--text)",
          marginBottom: "var(--spacing-4)",
        }}
      >
        Live in your group
      </div>

      <div style={{ minHeight: VISIBLE * 52, position: "relative" }}>
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-3)",
                padding: "var(--spacing-3) var(--spacing-4)",
                borderRadius: "var(--radius-2)",
                background: "var(--surface-2)",
                fontSize: "var(--font-size-sm)",
                color: "var(--text)",
                marginBottom: "var(--spacing-2)",
              }}
            >
              <div
                style={{
                  width: 24,
                  height: 24,
                  flexShrink: 0,
                  borderRadius: "var(--radius-full)",
                  background: item.color,
                  color: "var(--on-brand)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "var(--font-size-xs)",
                  fontWeight: "var(--font-weight-semibold)",
                }}
              >
                {item.initial}
              </div>
              <span>{item.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div
        style={{
          marginTop: "var(--spacing-4)",
          padding: "var(--spacing-4)",
          borderRadius: "var(--radius-2)",
          background: "var(--brand-light)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "var(--font-size-xl)",
            fontWeight: "var(--font-weight-bold)",
            color: "var(--brand)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          ₹{total.toLocaleString("en-IN")} tracked this week
        </div>
        <div
          style={{
            fontSize: "var(--font-size-xs)",
            color: "var(--text-3)",
            marginTop: "var(--spacing-1)",
          }}
        >
          Example activity
        </div>
      </div>
    </div>
  );
}
