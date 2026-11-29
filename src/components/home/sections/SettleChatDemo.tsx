"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const REPLY = "Rohan owes Priya ₹450. That's the only transfer needed to settle the group.";
const words = REPLY.split(" ");

export default function SettleChatDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();

  const [stage, setStage] = useState<"idle" | "question" | "typing" | "reply">("idle");

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setStage("reply");
      return;
    }
    setStage("question");
    const t1 = setTimeout(() => setStage("typing"), 500);
    const t2 = setTimeout(() => setStage("reply"), 500 + 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [inView, reduced]);

  const showQuestion = reduced || stage === "question" || stage === "typing" || stage === "reply";
  const showTyping = !reduced && stage === "typing";
  const showReply = stage === "reply";

  return (
    <div
      ref={ref}
      style={{
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-3)",
        boxShadow: "var(--shadow-md)",
        padding: "var(--spacing-6)",
        maxWidth: 420,
        width: "100%",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          fontSize: "var(--font-size-xs)",
          color: "var(--text-3)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
          marginBottom: "var(--spacing-6)",
          fontWeight: "var(--font-weight-medium)",
        }}
      >
        See how it settles
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
        {showQuestion && (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              alignSelf: "flex-end",
              maxWidth: "80%",
              background: "var(--brand)",
              color: "var(--on-brand)",
              borderRadius: "var(--radius-3)",
              padding: "var(--spacing-3) var(--spacing-5)",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.5,
            }}
          >
            Who owes who after the Goa Trip 2025?
          </motion.div>
        )}

        {showTyping && (
          <div
            style={{
              alignSelf: "flex-start",
              background: "var(--surface-2)",
              borderRadius: "var(--radius-3)",
              padding: "var(--spacing-4) var(--spacing-5)",
              display: "flex",
              gap: "var(--spacing-2)",
              alignItems: "center",
            }}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--text-3)",
                  display: "inline-block",
                  animation: "settleBounce 0.9s ease-in-out infinite",
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        )}

        {showReply && (
          <div
            style={{
              alignSelf: "flex-start",
              maxWidth: "90%",
              background: "var(--surface-2)",
              color: "var(--text)",
              borderRadius: "var(--radius-3)",
              padding: "var(--spacing-3) var(--spacing-5)",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.6,
            }}
          >
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: reduced ? 0 : i * 0.12 }}
                style={{ display: "inline-block", marginRight: "0.3em" }}
              >
                {w}
              </motion.span>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes settleBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
      `}</style>
    </div>
  );
}
