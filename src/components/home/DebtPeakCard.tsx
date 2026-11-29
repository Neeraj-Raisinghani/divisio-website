"use client";
import DebtGraph from "@/components/DebtGraph";
import SettleChatDemo from "./sections/SettleChatDemo";

/**
 * The debt-graph reduction plays once when it scrolls into view (see
 * DebtGraph's own inView + timer), so this just lays the two pieces out —
 * no scroll-pin/scrub wrapper needed.
 */
export default function DebtPeakCard() {
  return (
    <div style={{ display: "grid", gap: "var(--spacing-16)", width: "100%" }}>
      <DebtGraph />
      <SettleChatDemo />
    </div>
  );
}
