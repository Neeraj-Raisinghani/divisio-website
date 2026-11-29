"use client";
import { motion } from "framer-motion";

export default function WordReveal({
  text,
  style,
  stagger = 0.09,
  duration = 0.7,
}: {
  text: string;
  style?: React.CSSProperties;
  stagger?: number;
  duration?: number;
}) {
  const words = text.split(" ");
  return (
    <span style={{ display: "inline" }}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top", paddingBottom: "0.14em", marginBottom: "-0.14em" }}
        >
          <motion.span
            style={{ display: "inline-block", ...style }}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1], delay: i * stagger }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
