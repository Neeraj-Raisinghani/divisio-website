"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SpecularButton from "@/components/SpecularButton";

const CREAM = "#FFFAF3";
const BRAND = "#FF5E1F";

const SWAP_WORDS = ["friendships", "roommates", "trips", "groups", "flatmates", "squads"];
const SWAP_INTERVAL_MS = 1500;
const STATIC_WORDS = ["Split", "expenses,", "not", "your"];

export default function HeroWordSwap() {
  const shouldReduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [introDone, setIntroDone] = useState(!!shouldReduceMotion);

  // Mark intro finished after the stagger sequence completes, then start the word-swap cycle.
  useEffect(() => {
    if (shouldReduceMotion) {
      setIntroDone(true);
      return;
    }
    const introMs = STATIC_WORDS.length * 80 + 700; // stagger + per-word duration, under 1.5s
    const timer = setTimeout(() => setIntroDone(true), introMs);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!introDone) return;
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % SWAP_WORDS.length);
    }, SWAP_INTERVAL_MS);
    return () => clearInterval(id);
  }, [introDone]);

  const currentWord = SWAP_WORDS[wordIndex];

  const wordVariants = useMemo(
    () => ({
      initial: shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, y: 14, filter: "blur(4px)" },
      animate: shouldReduceMotion
        ? { opacity: 1 }
        : { opacity: 1, y: 0, filter: "blur(0px)" },
      exit: shouldReduceMotion
        ? { opacity: 0 }
        : { opacity: 0, y: -14, filter: "blur(4px)" },
    }),
    [shouldReduceMotion]
  );

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        padding: "var(--spacing-24) var(--spacing-16)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: "var(--container-width)",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: "var(--font-weight-bold)",
            fontSize: "clamp(44px, 5.8vw, 72px)",
            lineHeight: 1.04,
            letterSpacing: "-0.035em",
            color: "var(--text)",
            margin: 0,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "0 16px",
          }}
        >
          {STATIC_WORDS.map((word, i) => (
            <motion.span
              key={word}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, filter: "blur(8px)" }
              }
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.6,
                delay: shouldReduceMotion ? 0 : i * 0.08,
                ease: "easeOut",
              }}
              style={{ display: "inline-block" }}
            >
              {word}
            </motion.span>
          ))}

          {/* Forced break: "Split expenses, not" is always line 1, the swap
              word is always line 2 — otherwise the swap word's varying
              length (e.g. "trips" vs "friendships") made the line count
              flip between 1 and 2 depending on which word was showing. */}
          <span aria-hidden="true" style={{ flexBasis: "100%", width: 0 }} />

          <motion.span
            layout
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, filter: "blur(8px)" }
            }
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : STATIC_WORDS.length * 0.08,
              ease: "easeOut",
              layout: shouldReduceMotion
                ? { duration: 0 }
                : { type: "spring", bounce: 0, duration: 0.35 },
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--brand)",
              overflow: "hidden",
            }}
          >
            <AnimatePresence mode={shouldReduceMotion ? "wait" : "popLayout"} initial={false}>
              <motion.span
                key={currentWord}
                variants={wordVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 0.35,
                  ease: "easeOut",
                }}
                style={{ display: "inline-block", whiteSpace: "nowrap" }}
              >
                {currentWord}
              </motion.span>
            </AnimatePresence>
          </motion.span>
          <span>.</span>
        </h1>

        <motion.p
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.9,
            ease: "easeOut",
          }}
          style={{
            color: "var(--text)",
            fontSize: "var(--font-size-md)",
            lineHeight: 1.6,
            maxWidth: "var(--container-width)",
            marginTop: "var(--spacing-10)",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          Track shared costs for trips, flats, and friend groups.
          <br />
          No spreadsheets, no awkward reminders. Just one link everyone can use.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            delay: shouldReduceMotion ? 0 : 1.1,
            ease: "easeOut",
          }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "var(--spacing-8)",
            marginTop: "var(--spacing-10)",
          }}
        >
          <SpecularButton
            href="https://app.divisio.neerajraisinghani.com"
            size="lg"
            radius={8}
            tint={BRAND}
            tintOpacity={1}
            textColor={CREAM}
            lineColor={CREAM}
            baseColor={BRAND}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get started
          </SpecularButton>
          <SpecularButton
            href="/product"
            size="lg"
            radius={8}
            tint="#2A2A28"
            tintOpacity={0.06}
            textColor="#2A2A28"
            lineColor="#2A2A28"
            baseColor={CREAM}
            style={{ border: "1px solid var(--border)" }}
          >
            See how it works
          </SpecularButton>
        </motion.div>
      </div>
    </section>
  );
}
