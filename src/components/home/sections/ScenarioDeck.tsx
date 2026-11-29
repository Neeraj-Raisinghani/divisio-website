"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";

const scenarios = [
  { title: "Friend trips", body: "Goa, Manali, Thailand. Log expenses as you go, settle when you land back home. Works across hotels, activities, food, even when different people join different days.", color: "var(--color-blue-500)" },
  { title: "Flatmates", body: "Rent, electricity, groceries, the Netflix plan. Monthly balances, zero confusion. No more reconstructing who paid for what at the end of the month.", color: "var(--color-green-700)" },
  { title: "Friend groups", body: "Dinners, concerts, road trips, shared subscriptions. Everyone always knows where they stand. The group keeps moving without the money conversation slowing it down.", color: "var(--color-orange-500)" },
];

const CARD_W = 320;

export default function ScenarioDeck() {
  const reduced = useReducedMotion();
  const [order, setOrder] = useState([0, 1, 2]);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setOrder((prev) => [...prev.slice(1), prev[0]]);
    }, 1500);
    return () => clearInterval(interval);
  }, [reduced]);

  if (reduced) {
    return (
      <div style={{ position: "relative", height: 260, width: CARD_W, margin: "0 auto" }}>
        {scenarios.map((s, i) => (
          <div
            key={s.title}
            style={{
              position: "absolute",
              top: i * 10,
              left: i * 6,
              width: CARD_W,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-4)",
              boxShadow: "var(--shadow-lg)",
              padding: "var(--spacing-10)",
              zIndex: scenarios.length - i,
            }}
          >
            <CardContent s={s} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ position: "relative", height: 280, width: CARD_W, margin: "0 auto" }}>
      <AnimatePresence initial={false}>
        {order.map((idx, pos) => {
          const s = scenarios[idx];
          const isTop = pos === 0;
          return (
            <motion.div
              key={idx}
              initial={false}
              animate={
                isTop
                  ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }
                  : { x: 0, y: pos * 10, rotate: pos * 3 - 3, scale: 1 - pos * 0.04, opacity: 1 }
              }
              exit={{ x: 300, rotate: 15, opacity: 0, transition: { duration: 0.5, ease: "easeIn" } }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: CARD_W,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-4)",
                boxShadow: "var(--shadow-lg)",
                padding: "var(--spacing-10)",
                zIndex: scenarios.length - pos,
              }}
            >
              <CardContent s={s} />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function CardContent({ s }: { s: (typeof scenarios)[number] }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontSize: "var(--font-size-xs)",
          color: "var(--text-3)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: "var(--spacing-4)",
        }}
      >
        Example scenario
      </div>
      <div
        style={{
          width: 4,
          height: "var(--spacing-16)",
          borderRadius: "var(--radius-full)",
          background: s.color,
          marginBottom: "var(--spacing-6)",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      />
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--font-size-lg)",
          fontWeight: "var(--font-weight-bold)",
          letterSpacing: "-0.02em",
          marginBottom: "var(--spacing-5)",
        }}
      >
        {s.title}
      </div>
      <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.7 }}>{s.body}</p>
    </div>
  );
}
