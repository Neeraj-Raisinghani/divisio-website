"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { faqItems } from "@/lib/faq-items";

export default function FAQAccordion({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const visibleItems = limit ? faqItems.slice(0, limit) : faqItems;
  return (
    <div>
      {visibleItems.map((item, i) => (
        <div key={i} style={{ borderTop: "1px solid var(--border)" }}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: "100%", textAlign: "left", background: "none", border: "none",
              cursor: "pointer", padding: "var(--spacing-8) 0",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--spacing-6)",
              fontFamily: "var(--font-body)",
            }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-base)", fontWeight: "var(--font-weight-medium)", color: "var(--text)", lineHeight: 1.4 }}>{item.q}</span>
            <motion.div
              animate={{ rotate: open === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              style={{ flexShrink: 0, display: "flex" }}
            >
              <HugeiconsIcon icon={ArrowDown01Icon} size={20} color="var(--text)" strokeWidth={2} />
            </motion.div>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ paddingBottom: "var(--spacing-8)", fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.75 }}>
                  {item.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <div style={{ borderTop: "1px solid var(--border)" }} />
    </div>
  );
}
