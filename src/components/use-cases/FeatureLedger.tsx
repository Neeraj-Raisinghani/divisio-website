"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Item = {
  no: string;
  label: string;
  title: string;
  description: string;
};

// Each line item is a real, finalized product decision (see PRODUCT_ROADMAP.md),
// not a marketing placeholder — grounds the "receipt" metaphor in things the
// product actually does beyond basic splitting.
const ITEMS: Item[] = [
  {
    no: "01",
    label: "No account needed",
    title: "Split with someone brand-new to this",
    description:
      "Add them by email when you log the expense. Their balance starts right away, and one link lets them claim it right away. Nobody installs.",
  },
  {
    no: "02",
    label: "Itemized bills",
    title: "Assign each item, not just the total",
    description:
      "Pizza for two, a burger for one, drinks for the table. Tax and tip split proportionally to what each person actually ordered that night.",
  },
  {
    no: "03",
    label: "No forced settle-up",
    title: "One running balance. Settle any time",
    description:
      "Pay in full, pay part, or let it ride. The number stays accurate and visible between you and that person for as long as it takes to pay.",
  },
  {
    no: "04",
    label: "Multi-currency",
    title: "Spend abroad, settle in one currency",
    description:
      "Every expense locks its exchange rate the moment it's logged, so a settlement months later never drifts from what was actually spent here.",
  },
  {
    no: "05",
    label: "Full export",
    title: "Hand off a spreadsheet, not a screen",
    description:
      "Download a full workbook: group balances, the friend ledger, an overall summary. Built for whoever's organizing the group trip of twelve.",
  },
  {
    no: "06",
    label: "Switching over",
    title: "Bring your Splitwise history across.",
    description:
      "Export your groups, friends, and past expenses from Splitwise and import them directly. Nothing to re-enter, nothing to start over again.",
  },
];

export default function FeatureLedger() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cells = gsap.utils.toArray<HTMLElement>(".fl-cell");
      gsap.set(cells, { opacity: 0, y: 14 });
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 78%",
        once: true,
        onEnter: () => gsap.to(cells, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.06 }),
      });
    },
    { scope: sectionRef }
  );

  return (
    <div ref={sectionRef} className="fl-ledger">
      <div className="fl-grid">
        {ITEMS.map((item) => (
          <div key={item.no} className="fl-cell">
            <span className="fl-no">{item.no}</span>
            <h3 className="fl-title">{item.title}</h3>
            <span className="fl-rule" />
            <p className="fl-desc">{item.description}</p>
            <span className="fl-label">{item.label}</span>
          </div>
        ))}
      </div>

      <style>{`
        .fl-ledger {
          width: 100%;
        }
        .fl-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--border);
          border-left: 1px solid var(--border);
        }
        .fl-cell {
          position: relative;
          padding: var(--spacing-20);
          border-right: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          transition: background 0.2s ease;
        }
        .fl-cell:hover {
          background: var(--brand-dim);
        }
        .fl-no {
          display: block;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 32px;
          font-weight: var(--font-weight-bold);
          color: var(--brand);
          line-height: 1;
          margin-bottom: var(--spacing-12);
        }
        .fl-title {
          font-family: var(--font-display);
          font-size: clamp(17px, 1.6vw, 19px);
          font-weight: var(--font-weight-bold);
          letter-spacing: -0.015em;
          line-height: 1.3;
          color: var(--text);
        }
        .fl-rule {
          display: block;
          height: 0;
          border-top: 1px dashed var(--border);
          margin: var(--spacing-12) 0;
        }
        .fl-desc {
          font-size: var(--font-size-sm);
          color: var(--text-2);
          line-height: 1.6;
          flex: 1;
        }
        .fl-label {
          margin-top: var(--spacing-14);
          font-size: var(--font-size-xs);
          font-weight: var(--font-weight-semibold);
          color: var(--brand);
        }
        @media (max-width: 860px) {
          .fl-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .fl-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
