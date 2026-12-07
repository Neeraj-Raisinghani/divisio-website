"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const STATS = [
  { value: 6, suffix: "", label: "ways people actually split" },
  { value: 45, prefix: "≤", suffix: "→9", label: "transfers to settle 10 people" },
  { value: 0, suffix: "", label: "spreadsheets required" },
];

export default function UseCasesStats() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const counters = gsap.utils.toArray<HTMLElement>(".ucs-count");
      counters.forEach((el) => {
        const target = Number(el.dataset.value);
        const counter = { val: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            gsap.to(counter, {
              val: target,
              duration: 1.1,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = Math.round(counter.val).toString();
              },
            });
          },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="ucs-row">
      {STATS.map((s) => (
        <div key={s.label} className="ucs-item">
          <div className="ucs-value" style={{ fontFamily: MONO }}>
            {s.prefix}
            <span className="ucs-count" data-value={s.value}>
              0
            </span>
            {s.suffix}
          </div>
          <div className="ucs-label">{s.label}</div>
        </div>
      ))}

      <style>{`
        .ucs-row {
          display: flex;
          justify-content: center;
          gap: var(--spacing-24);
          flex-wrap: wrap;
        }
        .ucs-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          min-width: 140px;
        }
        .ucs-value {
          font-size: clamp(28px, 3.4vw, 40px);
          font-weight: var(--font-weight-bold);
          color: var(--brand);
          letter-spacing: -0.01em;
        }
        .ucs-label {
          margin-top: var(--spacing-4);
          font-size: var(--font-size-sm);
          color: var(--text-2);
        }
      `}</style>
    </div>
  );
}
