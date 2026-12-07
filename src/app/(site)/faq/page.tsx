import type { Metadata } from "next";
import { wrap, heroSection } from "@/lib/styles";
import FAQAccordion from "@/components/FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ — Divisio",
  description: "Answers to common questions about how Divisio works.",
};

export default function FAQPage() {
  return (
    <>
      <section style={heroSection}>
        <div style={{ ...wrap, textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(34px, 5vw, 58px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.06, marginBottom: "var(--spacing-10)" }}>
            Questions.
          </h1>
          <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: 440, lineHeight: 1.7, margin: "0 auto" }}>
            Everything you&apos;d want to know before you start splitting.
          </p>
        </div>
      </section>

      <section style={{ padding: "0 var(--spacing-12) var(--section-spacing)" }}>
        <div style={wrap}>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <FAQAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
