"use client";
import { motion } from "framer-motion";

export default function HoverLift({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      style={{ borderRadius: "var(--radius-3)", ...style }}
      whileHover={{ y: -4, boxShadow: "var(--shadow-md)" }}
      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}
