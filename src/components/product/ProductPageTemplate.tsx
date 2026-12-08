"use client";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { wrap, heroSection } from "@/lib/styles";
import AppScreenshot from "@/components/AppScreenshot";
import GlassCTA from "@/components/GlassCTA";
import HeroDepth from "@/components/home/HeroDepth";
import Button from "@/components/Button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserGroup02Icon,
  Calculator01Icon,
  Calendar03Icon,
  HistoryIcon,
  CheckmarkCircle02Icon,
  MoneyBag02Icon,
  PercentSquareIcon,
  ReceiptIcon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";

const relatedVisuals = [
  { icon: MoneyBag02Icon, bg: "var(--brand)" },
  { icon: PercentSquareIcon, bg: "var(--color-green-700)" },
  { icon: ReceiptIcon, bg: "#2A2A28" },
];

const detailIcons = [UserGroup02Icon, Calculator01Icon, Calendar03Icon, HistoryIcon];
const detailColors = [
  { color: "var(--brand)", bg: "var(--brand-dim)" },
  { color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
  { color: "var(--color-green-700)", bg: "var(--color-green-100)" },
  { color: "var(--brand)", bg: "var(--brand-dim)" },
];

function CountUp({ value, prefix = "", duration = 2400 }: { value: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(() => formatLike(value, 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = parseFloat(value.replace(/,/g, ""));
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(formatLike(value, target * eased));
            if (progress < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{prefix}{display}</span>;
}

function formatLike(target: string, current: number): string {
  const decimals = target.includes(".") ? target.split(".")[1].length : 0;
  return current.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

const sectionPad: React.CSSProperties = { padding: "var(--section-spacing) var(--spacing-12)" };
const sectionPadTop: React.CSSProperties = { borderTop: "1px solid var(--border)" };
const h2Style: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(22px, 3vw, 36px)",
  fontWeight: "var(--font-weight-bold)",
  letterSpacing: "-0.025em",
  marginBottom: "var(--spacing-20)",
  textAlign: "center",
};
const pStyle: React.CSSProperties = { fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75 };

export type ProductStep = { n: string; title: string; body: string; color: string; bg: string };
export type ProductDetail = { title: string; body: string };
export type ProductFaqItem = { q: string; a: string };
export type ProductStat = { value: string; label: string };
export type ProductUseCase = { title: string; body: string };
export type ComparisonRow = { label: string; manual: string; divisio: string };
export type RelatedLink = { label: string; href: string; description?: string };
export type ReceiptShare = { name: string; amount: string };
export type ExampleReceipt = { billLabel: string; total: string; currency?: string; shares: ReceiptShare[] };

export type ProductPageTemplateProps = {
  category: string;
  title: ReactNode;
  lead: string;

  // 3. Why this matters
  problemHeading?: string;
  problem?: string[];

  // 4. Solution overview
  body?: string[];

  // 5. How it works
  stepsHeading?: string;
  stepsIntro?: string;
  steps?: ProductStep[];

  // 6. Worked example
  exampleHeading?: string;
  example?: ReactNode[];
  receipt?: ExampleReceipt;

  // 7. What's included
  detailsHeading?: string;
  details?: ProductDetail[];

  // 8. Validation / safeguards
  validationHeading?: string;
  validation?: string[];

  // 9. Edge cases handled
  edgeCasesHeading?: string;
  edgeCases?: ProductDetail[];

  // 10. Comparison
  comparisonHeading?: string;
  comparison?: ComparisonRow[];

  // 11. Who it's for
  useCasesHeading?: string;
  useCases?: ProductUseCase[];

  // 12. Related features
  relatedHeading?: string;
  related?: RelatedLink[];

  // 13. Limitations, honestly stated
  limitationsHeading?: string;
  limitations?: string[];

  // 14. Data & privacy note
  privacyNote?: ReactNode;

  // 15. FAQ
  faqHeading?: string;
  faq?: ProductFaqItem[];

  // 16. Stats strip
  stats?: ProductStat[];

  // 18. Final CTA
  ctaHeadline?: string;
  ctaDescription?: string;
};

export default function ProductPageTemplate({
  category,
  title,
  lead,
  problemHeading = "Why this matters",
  problem = [],
  body = [],
  stepsHeading = "How it works",
  stepsIntro,
  steps = [],
  exampleHeading = "A worked example",
  example = [],
  receipt,
  detailsHeading = "What's included",
  details = [],
  validationHeading = "Built-in safeguards",
  validation = [],
  edgeCasesHeading = "Edge cases we've thought through",
  edgeCases = [],
  comparisonHeading = "Doing this without Divisio",
  comparison = [],
  useCasesHeading = "Who this is for",
  useCases = [],
  relatedHeading = "Related features",
  related = [],
  limitationsHeading = "What this doesn't do",
  limitations = [],
  privacyNote,
  faqHeading = "Frequently asked questions",
  faq = [],
  stats = [],
  ctaHeadline,
  ctaDescription,
}: ProductPageTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  return (
    <>
      <HeroDepth
        text={
          <>
            {/* 1. Hero */}
            <section style={heroSection}>
              <div style={{ ...wrap, textAlign: "center" }}>
                <h1
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(34px, 5vw, 58px)",
                    fontWeight: "var(--font-weight-bold)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.06,
                    maxWidth: 560,
                    margin: "0 auto",
                  }}
                >
                  {title}
                </h1>
                <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 480, margin: "var(--spacing-10) auto 0", lineHeight: 1.65 }}>
                  {lead}
                </p>
              </div>
            </section>
          </>
        }
        mock={
          <>
            {/* 2. Hero image */}
            <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
              <div style={{ ...wrap, maxWidth: 880, margin: "0 auto" }}>
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 9",
                    overflow: "hidden",
                    borderRadius: "var(--radius-4)",
                    border: "1px solid var(--border)",
                    background: "var(--surface)",
                    boxShadow: "var(--shadow-md)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ width: "100%" }}>
                    <AppScreenshot />
                  </div>
                </div>
              </div>
            </section>
          </>
        }
      />

      {/* 3. Why this matters */}
      {problem.length > 0 && (
        <section style={{ ...sectionPad, background: "var(--surface-tan)" }}>
          <style>{`@media (max-width: 768px) { .pp-problem-grid { grid-template-columns: 1fr !important; } }`}</style>
          <div style={wrap}>
            <div className="pp-problem-grid" style={{ display: "grid", gridTemplateColumns: "4fr 6fr", gap: "var(--spacing-12)" }}>
              <div>
                <h2 style={{ ...h2Style, textAlign: "left", marginBottom: 0 }}>
                  {problemHeading.split(" ").slice(0, -1).join(" ")}{" "}
                  <span style={{ position: "relative", display: "inline-block" }}>
                    {problemHeading.split(" ").slice(-1)}
                    <svg width="100%" height="18" viewBox="0 0 60 18" preserveAspectRatio="none" fill="none" style={{ position: "absolute", left: 0, bottom: -18, overflow: "visible" }} aria-hidden="true">
                      <path
                        d="M2 11C10 4 18 4 26 11C34 18 42 18 50 9C53 6 55 5 58 7"
                        stroke="var(--brand)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </span>
                </h2>
                <div
                  aria-hidden="true"
                  style={{
                    marginTop: "var(--spacing-12)",
                    width: 100,
                    height: 100,
                    background: "var(--brand)",
                    WebkitMaskImage: "url(/doodles/coin.png)",
                    maskImage: "url(/doodles/coin.png)",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                  }}
                />
              </div>
              <div>
                {problem.map((paragraph, i) => (
                  <p key={i} style={{ ...pStyle, marginBottom: i < problem.length - 1 ? "var(--spacing-6)" : 0 }}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Worked example */}
      {(receipt || example.length > 0) && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--brand-dim)" }}>
          <div style={{ ...wrap, textAlign: "center" }}>
            <h2 style={h2Style}>{exampleHeading}</h2>

            {receipt && (
              <div style={{ margin: "0 auto var(--spacing-16)" }}>
                <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)" }}>{receipt.billLabel}</div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(44px, 7vw, 72px)",
                    fontWeight: "var(--font-weight-bold)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                    margin: "var(--spacing-3) 0 var(--spacing-16)",
                    color: "var(--brand)",
                  }}
                >
                  <CountUp value={receipt.total} prefix={receipt.currency || "₹"} />
                </div>

                <div
                  className="pp-shares"
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${receipt.shares.length}, 1fr)`,
                    borderTop: "1px solid var(--border)",
                  }}
                >
                  <style>{`
                    @media (max-width: 640px) { .pp-shares { grid-template-columns: 1fr !important; } }
                    .pp-share-cell + .pp-share-cell { border-left: 1px solid var(--border); }
                    @media (max-width: 640px) { .pp-share-cell + .pp-share-cell { border-left: none; border-top: 1px solid var(--border); } }
                  `}</style>
                  {receipt.shares.map((s) => (
                    <div key={s.name} className="pp-share-cell" style={{ padding: "var(--spacing-10) var(--spacing-5)" }}>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "var(--font-size-2xl)",
                          fontWeight: "var(--font-weight-semibold)",
                          letterSpacing: "-0.02em",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        <CountUp value={s.amount} prefix={receipt.currency || "₹"} />
                      </div>
                      <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-3)", marginTop: "var(--spacing-2)" }}>{s.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {example.map((paragraph, i) => (
              <p key={i} style={{ ...pStyle, margin: `0 0 ${i < example.length - 1 ? "var(--spacing-5)" : "0"}`, textAlign: "center" }}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {/* 18. Final CTA */}
      <section style={{ padding: "var(--section-spacing) var(--spacing-12)", background: "var(--brand)" }}>
        <div style={{ ...wrap, maxWidth: 1280, padding: "0 var(--spacing-12)" }}>
          <GlassCTA
            headline={ctaHeadline}
            description={ctaDescription}
            secondaryHref="#how-it-works"
          />
        </div>
      </section>

      {/* 7. What's included */}
      {details.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <style>{`
            .pp-spec-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--spacing-6); }
            @media (max-width: 640px) { .pp-spec-grid { grid-template-columns: 1fr; } }
            .pp-spec-card {
              transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
            }
            .pp-spec-card:hover {
              transform: translateY(-4px);
              box-shadow: var(--shadow-md);
              border-color: var(--brand);
            }
          `}</style>
          <div style={wrap}>
            <h2 style={{ ...h2Style, marginBottom: "var(--spacing-16)" }}>{detailsHeading}</h2>
            <div className="pp-spec-grid">
              {details.map((d, i) => (
                <div
                  key={d.title}
                  className="pp-spec-card"
                  style={{
                    padding: "var(--spacing-8)",
                    borderRadius: "var(--radius-4)",
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: "var(--radius-3)",
                      background: detailColors[i % detailColors.length].bg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "var(--spacing-5)",
                    }}
                  >
                    <HugeiconsIcon icon={detailIcons[i % detailIcons.length]} size={22} color={detailColors[i % detailColors.length].color} strokeWidth={2} />
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: "var(--font-weight-bold)",
                      fontSize: "clamp(19px, 2.2vw, 23px)",
                      letterSpacing: "-0.02em",
                      marginBottom: "var(--spacing-2)",
                    }}
                  >
                    {d.title}
                  </div>
                  <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>
                    {d.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Solution overview */}
      {body.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto" }}>
            {body.map((paragraph, i) => (
              <p key={i} style={{ ...pStyle, marginBottom: i < body.length - 1 ? "var(--spacing-6)" : 0 }}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {/* 5. How it works */}
      {steps.length > 0 && (
        <section id="how-it-works" style={{ ...sectionPad, ...sectionPadTop, background: "transparent" }}>
          <style>{`
            .pp-how-cell:hover .pp-how-bar { background: var(--brand); height: 28px; }
            @media (max-width: 768px) {
              .pp-how-grid { grid-template-columns: 1fr !important; }
              .pp-how-sticky { position: static !important; top: auto !important; margin-bottom: var(--spacing-10); }
            }
          `}</style>
          <div style={wrap}>
            <div className="pp-how-grid" style={{ display: "grid", gridTemplateColumns: "4fr 6fr", gap: "var(--spacing-12)", alignItems: "start" }}>
              <div className="pp-how-sticky" style={{ position: "sticky", top: 140 }}>
                <h2 style={{ ...h2Style, textAlign: "left", marginBottom: "var(--spacing-5)" }}>{stepsHeading}</h2>
                {stepsIntro && (
                  <p style={{ ...pStyle, color: "var(--text-2)", maxWidth: 420, marginBottom: "var(--spacing-8)" }}>{stepsIntro}</p>
                )}
                <Button href="https://app.divisio.neerajraisinghani.com" size="md" hierarchy="primary" shape="rounded">
                  Get started
                </Button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)" }}>
                {steps.map((s) => (
                  <div
                    key={s.n}
                    className="pp-how-cell"
                    style={{ position: "relative", padding: "var(--spacing-8) var(--spacing-10)", border: "1px solid var(--border)", borderRadius: "var(--radius-3)" }}
                  >
                    <span
                      className="pp-how-bar"
                      style={{ position: "absolute", left: 0, top: "var(--spacing-8)", width: 3, height: 20, borderRadius: "var(--radius-full)", background: "var(--border)", transition: "background 0.2s, height 0.2s" }}
                    />
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-sm)", fontWeight: "var(--font-weight-bold)", color: s.color, marginBottom: "var(--spacing-3)" }}>
                      {s.n.padStart(2, "0")}
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.01em", marginBottom: "var(--spacing-3)" }}>
                      {s.title}
                    </div>
                    <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.75 }}>{s.body}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. Built-in safeguards */}
      {validation.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto" }}>
            <h2 style={h2Style}>{validationHeading}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)" }}>
              {validation.map((v, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "var(--spacing-4)" }}>
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={20}
                    color="var(--color-green-700)"
                    strokeWidth={2}
                    style={{ flexShrink: 0, marginTop: 2 }}
                  />
                  <p style={{ ...pStyle, margin: 0 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. Edge cases handled */}
      {edgeCases.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--brand-dim)" }}>
          <div style={wrap}>
            <h2 style={h2Style}>{edgeCasesHeading}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)", maxWidth: 680, margin: "0 auto" }}>
              {edgeCases.map((e) => (
                <div key={e.title} style={{ paddingBottom: "var(--spacing-6)", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ fontWeight: "var(--font-weight-semibold)", marginBottom: "var(--spacing-2)" }}>{e.title}</div>
                  <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{e.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Comparison */}
      {comparison.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto" }}>
            <h2 style={h2Style}>{comparisonHeading}</h2>
            <div style={{ border: "1px solid var(--border)", borderRadius: "var(--radius-3)", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--font-size-sm)" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "var(--spacing-4) var(--spacing-5)", background: "var(--brand)", color: "var(--on-brand, #fff)", border: "1px solid var(--brand)" }}> </th>
                    <th style={{ textAlign: "left", padding: "var(--spacing-4) var(--spacing-5)", background: "var(--brand)", color: "var(--on-brand, #fff)", border: "1px solid var(--brand)" }}>Manually</th>
                    <th style={{ textAlign: "left", padding: "var(--spacing-4) var(--spacing-5)", background: "var(--brand)", color: "var(--on-brand, #fff)", border: "1px solid var(--brand)" }}>With Divisio</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <td style={{ padding: "var(--spacing-4) var(--spacing-5)", border: "1px solid var(--border)", fontWeight: "var(--font-weight-medium)" }}>{row.label}</td>
                      <td style={{ padding: "var(--spacing-4) var(--spacing-5)", border: "1px solid var(--border)", color: "var(--text-2)" }}>{row.manual}</td>
                      <td style={{ padding: "var(--spacing-4) var(--spacing-5)", border: "1px solid var(--border)", color: "var(--text-2)" }}>{row.divisio}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* 11. Who this is for */}
      {useCases.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "transparent" }}>
          <div style={wrap}>
            <h2 style={h2Style}>{useCasesHeading}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-8)" }} className="pp-three-col">
              {useCases.map((u) => (
                <div key={u.title} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-semibold)", marginBottom: "var(--spacing-3)" }}>{u.title}</div>
                  <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{u.body}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. Related features */}
      {related.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--brand-dim)" }}>
          <style>{`
            .pp-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; background: var(--brand-dim); }
            @media (max-width: 768px) { .pp-related-grid { grid-template-columns: 1fr; } }
            .pp-related-learn { transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease; }
            .pp-related-learn:hover { background: #FF5E1F; border-color: #FF5E1F; color: #fff !important; }
            .pp-related-img-cell { overflow: hidden; }
            .pp-related-img-cell svg { transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
            .pp-related-img-cell:hover svg { transform: scale(1.12); }
            .pp-related-text-cell { transition: background 0.2s ease; }
            .pp-related-text-cell:hover { background: var(--surface-tan); }
            @media (prefers-reduced-motion: reduce) {
              .pp-related-img-cell svg { transition: none !important; transform: none !important; }
            }
          `}</style>
          <div style={{ ...wrap, textAlign: "center" }}>
            <h2 style={{ ...h2Style, marginBottom: "var(--spacing-14)" }}>{relatedHeading}</h2>
          </div>
          <div className="pp-related-grid" style={wrap}>
            {related.flatMap((r, i) => {
              const visual = relatedVisuals[i % relatedVisuals.length];
              const imageCell = (
                <div key={`${r.href}-img`} className="pp-related-img-cell" style={{ aspectRatio: "4 / 3", background: visual.bg, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--radius-4)" }}>
                  <HugeiconsIcon icon={visual.icon} size={72} color="#fff" strokeWidth={1.5} />
                </div>
              );
              const textCell = (
                <div key={`${r.href}-text`} className="pp-related-text-cell" style={{ aspectRatio: "4 / 3", background: "var(--bg)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "var(--spacing-8)", borderRadius: "var(--radius-4)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: "var(--font-weight-bold)", fontSize: "var(--font-size-xl)", letterSpacing: "-0.015em", marginBottom: "var(--spacing-4)" }}>
                    {r.label}
                  </div>
                  {r.description && (
                    <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65, marginBottom: "var(--spacing-6)", maxWidth: 260 }}>{r.description}</div>
                  )}
                  <Link
                    href={r.href}
                    className="pp-related-learn"
                    style={{
                      display: "inline-block",
                      padding: "var(--spacing-3) var(--spacing-6)",
                      border: "1px solid var(--text)",
                      borderRadius: "var(--radius-2)",
                      fontSize: "var(--font-size-xs)",
                      fontWeight: "var(--font-weight-medium)",
                      letterSpacing: "0.08em",
                      color: "var(--text)",
                    }}
                  >
                    LEARN MORE
                  </Link>
                </div>
              );
              return [imageCell, textCell];
            })}
          </div>
        </section>
      )}

      {/* 13. What this doesn't do */}
      {limitations.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto" }}>
            <h2 style={h2Style}>{limitationsHeading}</h2>
            <ul style={{ paddingLeft: "var(--spacing-6)", margin: 0 }}>
              {limitations.map((l, i) => (
                <li key={i} style={{ ...pStyle, marginBottom: "var(--spacing-3)" }}>{l}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 14. Data & privacy note */}
      {privacyNote && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "transparent" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
            <p style={{ ...pStyle, fontSize: "var(--font-size-sm)", color: "var(--text-3)" }}>{privacyNote}</p>
          </div>
        </section>
      )}

      {/* 15. FAQ */}
      {faq.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--brand-dim)" }}>
          <div style={{ ...wrap, maxWidth: 680, margin: "0 auto" }}>
            <h2 style={{ ...h2Style, marginBottom: "var(--spacing-10)" }}>{faqHeading}</h2>
            <div style={{ borderTop: "1px solid var(--border)" }}>
              {faq.map((f, i) => (
                <div key={f.q} style={{ borderBottom: "1px solid var(--border)" }}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{
                      width: "100%", textAlign: "left", background: "none", border: "none",
                      cursor: "pointer", padding: "var(--spacing-8) 0",
                      display: "flex", justifyContent: "space-between", alignItems: "center", gap: "var(--spacing-6)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-base)", fontWeight: "var(--font-weight-medium)", color: "var(--text)", lineHeight: 1.4 }}>{f.q}</span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ flexShrink: 0, display: "flex" }}
                    >
                      <HugeiconsIcon icon={ArrowDown01Icon} size={20} color="var(--text)" strokeWidth={2} />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: "hidden" }}
                      >
                        <div style={{ paddingBottom: "var(--spacing-8)", fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.75 }}>
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 16. Stats strip */}
      {stats.length > 0 && (
        <section style={{ ...sectionPad, ...sectionPadTop, background: "var(--surface-tan)" }}>
          <div style={{ ...wrap, display: "grid", gridTemplateColumns: `repeat(${stats.length}, 1fr)`, gap: "var(--spacing-8)" }} className="pp-three-col">
            {stats.map((s) => (
              <div key={s.label} style={{ textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-3xl)", fontWeight: "var(--font-weight-bold)", color: "var(--brand)", letterSpacing: "-0.03em" }}>{s.value}</div>
                <div style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", marginTop: "var(--spacing-2)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <style>{`@media (max-width: 768px) { .pp-two-col { grid-template-columns: 1fr !important; } }`}</style>
    </>
  );
}
