"use client";
import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export default function MacbookScrollDemo() {
  return (
    <div className="w-full overflow-hidden" style={{ background: "var(--color-orange-500, #F0A050)" }}>
      <MacbookScroll
        title={
          <span>
            Every balance, settled. <br /> In the fewest payments possible.
          </span>
        }
        src="/divisio-macbook.webp"
        showGradient={false}
      />
    </div>
  );
}
