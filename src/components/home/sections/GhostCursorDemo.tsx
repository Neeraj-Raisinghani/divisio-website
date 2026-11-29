"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";

const NEW_GROUP_NAME = "Goa Trip 2025";
const LOOP_MS = 6000;

export default function GhostCursorDemo() {
  const reduceMotion = useReducedMotion();
  const cursorControls = useAnimationControls();
  const buttonControls = useAnimationControls();
  const modalControls = useAnimationControls();
  const chipControls = useAnimationControls();
  const [typedText, setTypedText] = useState(reduceMotion ? NEW_GROUP_NAME : "");
  const [showChip, setShowChip] = useState(!!reduceMotion);
  const [showModal, setShowModal] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (reduceMotion) {
      setShowChip(true);
      setTypedText(NEW_GROUP_NAME);
      return () => {
        mountedRef.current = false;
      };
    }

    const typeText = async () => {
      const chars = NEW_GROUP_NAME.split("");
      for (let i = 0; i < chars.length; i++) {
        if (!mountedRef.current) return;
        await new Promise((r) => setTimeout(r, 800 / chars.length));
        setTypedText(NEW_GROUP_NAME.slice(0, i + 1));
      }
    };

    const runSequence = async () => {
      // reset
      setShowModal(false);
      setShowChip(false);
      setTypedText("");
      cursorControls.set({ x: 20, y: 20, opacity: 1 });
      chipControls.set({ opacity: 0, scale: 0.8 });

      // move cursor to + New Group button
      await cursorControls.start({
        x: 180,
        y: 10,
        transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
      });
      if (!mountedRef.current) return;

      // press effect
      await buttonControls.start({
        scale: 0.95,
        transition: { duration: 0.15 },
      });
      buttonControls.start({ scale: 1, transition: { duration: 0.15 } });

      // modal appears
      setShowModal(true);
      await modalControls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3, ease: "easeOut" },
      });
      if (!mountedRef.current) return;

      // type
      await typeText();
      if (!mountedRef.current) return;

      await new Promise((r) => setTimeout(r, 200));

      // modal fades out
      await modalControls.start({
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.3, ease: "easeIn" },
      });
      if (!mountedRef.current) return;
      setShowModal(false);

      // chip fades in
      setShowChip(true);
      await chipControls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
      });

      // hold, then move cursor away
      await new Promise((r) => setTimeout(r, 800));
      await cursorControls.start({ opacity: 0, transition: { duration: 0.3 } });
    };

    const loop = () => {
      runSequence().finally(() => {
        timeoutRef.current = setTimeout(loop, LOOP_MS);
      });
    };
    loop();

    return () => {
      mountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  return (
    <div
      style={{
        position: "relative",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-3)",
        padding: "var(--spacing-6)",
        minHeight: 240,
        maxWidth: 420,
        width: "100%",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "flex",
          gap: "var(--spacing-3)",
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            padding: "var(--spacing-3) var(--spacing-4)",
            borderRadius: "var(--radius-full)",
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            fontSize: "var(--font-size-sm)",
            color: "var(--text)",
          }}
        >
          Flatmates
        </div>
        <div
          style={{
            padding: "var(--spacing-3) var(--spacing-4)",
            borderRadius: "var(--radius-full)",
            background: "var(--surface-2)",
            border: "1px solid var(--border)",
            fontSize: "var(--font-size-sm)",
            color: "var(--text)",
          }}
        >
          Weekend Trip
        </div>
        {showChip && (
          <motion.div
            animate={chipControls}
            initial={reduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            style={{
              padding: "var(--spacing-3) var(--spacing-4)",
              borderRadius: "var(--radius-full)",
              background: "var(--brand-light)",
              border: "1px solid var(--brand-border)",
              fontSize: "var(--font-size-sm)",
              color: "var(--brand)",
              fontWeight: "var(--font-weight-medium)",
            }}
          >
            {NEW_GROUP_NAME}
          </motion.div>
        )}
      </div>

      <motion.button
        type="button"
        animate={buttonControls}
        style={{
          position: "absolute",
          top: "var(--spacing-6)",
          right: "var(--spacing-6)",
          padding: "var(--spacing-2) var(--spacing-4)",
          borderRadius: "var(--radius-2)",
          background: "var(--brand)",
          color: "var(--on-brand)",
          border: "none",
          fontSize: "var(--font-size-xs)",
          fontWeight: "var(--font-weight-semibold)",
          cursor: "default",
        }}
      >
        + New Group
      </motion.button>

      {showModal && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={modalControls}
          style={{
            position: "absolute",
            top: 56,
            right: "var(--spacing-6)",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-2)",
            boxShadow: "var(--shadow-lg)",
            padding: "var(--spacing-4)",
            width: 180,
          }}
        >
          <div
            style={{
              fontSize: "var(--font-size-xs)",
              color: "var(--text-3)",
              marginBottom: "var(--spacing-2)",
            }}
          >
            Group name
          </div>
          <div
            style={{
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-1)",
              padding: "var(--spacing-2) var(--spacing-3)",
              fontSize: "var(--font-size-sm)",
              color: "var(--text)",
              minHeight: 20,
            }}
          >
            {typedText}
            <span style={{ opacity: 0.4 }}>|</span>
          </div>
        </motion.div>
      )}

      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          animate={cursorControls}
          initial={{ x: 20, y: 20, opacity: 1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 16,
            height: 16,
            borderRadius: "var(--radius-full)",
            background: "var(--brand)",
            border: "2px solid var(--on-brand)",
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.25))",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}
