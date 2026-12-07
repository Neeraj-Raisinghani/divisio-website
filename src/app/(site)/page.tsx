import type { Metadata } from "next";
import FAQAccordion from "@/components/FAQAccordion";
import RevealSection from "@/components/RevealSection";
import WhyChooseDivisio from "@/components/WhyChooseDivisio";
import TrustSection from "@/components/TrustSection";
import GlassCTA from "@/components/GlassCTA";
import { HeroParticles, TiltAppMock } from "@/components/home/ThreeClient";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import Reveal2 from "@/components/home/Reveal2";
import HeroWordSwap from "@/components/home/sections/HeroWordSwap";
import HeroDepth from "@/components/home/HeroDepth";
import DebtJourneyScroll from "@/components/home/sections/DebtJourneyScroll";
import PathDraw from "@/components/home/sections/PathDraw";
import BentoSnap from "@/components/home/sections/BentoSnap";
import { ProductCard, ProductCardGrid } from "@/components/ProductCard";
import MacbookScrollDemo from "@/components/macbook-scroll-demo";
import TextLoop from "@/components/TextLoop";

export const metadata: Metadata = {
  title: "Divisio | Split expenses, not friendships.",
  description:
    "Track shared expenses for trips, flatmates, and friend groups. Divisio finds the minimum payments to settle all group debts.",
  alternates: { canonical: "https://divisio.in" },
  openGraph: {
    title: "Divisio | Split expenses, not friendships.",
    description:
      "Track shared expenses for trips, flatmates, and friend groups. Settle up with the fewest transfers possible.",
    url: "https://divisio.in",
    type: "website",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "Do all group members need an account?", acceptedAnswer: { "@type": "Answer", text: "Only the person creating the group needs one. Others join via a link and can view balances without signing up. They need an account to log expenses." } },
    { "@type": "Question", name: "How does the debt simplification work?", acceptedAnswer: { "@type": "Answer", text: "Divisio models the group's debts as a directed graph, then runs a reduction algorithm to find the minimum number of payments that clear every balance. 10 people could theoretically need 45 transfers; Divisio gets it done in 9 or fewer." } },
    { "@type": "Question", name: "Does it work for international trips with different currencies?", acceptedAnswer: { "@type": "Answer", text: "Yes — multi-currency is built in. Exchange rates lock in at the moment an expense is added, so settlement amounts never drift later." } },
    { "@type": "Question", name: "Is my data private?", acceptedAnswer: { "@type": "Answer", text: "Group data is only visible to group members. We don't sell your data or show ads." } },
    { "@type": "Question", name: "What if someone disputes an expense?", acceptedAnswer: { "@type": "Answer", text: "Anyone included in that expense's split can edit it — every change is recorded in a permanent, visible history, so nothing changes silently. Balances recalculate the moment an edit is made." } },
  ],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Divisio",
  url: "https://divisio.in",
  description: "Track shared expenses and settle up with the fewest transactions possible. Built for friend groups, trips, and flatmates.",
};

const wrap: React.CSSProperties   = { maxWidth: "var(--container-width)", margin: "0 auto" };
const narrow: React.CSSProperties = { maxWidth: "var(--container-width)",  margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };
const SP = "var(--section-spacing) var(--spacing-12)" as const;

// Recolors a raster illustration (line art on transparent PNG) to the current
// text color via a CSS mask, so it tracks the same dim->brand hover animation
// and stroke weight as the hand-drawn SVG illustrations.
function MaskIcon({ src, size = 180, width, height }: { src: string; size?: number; width?: number; height?: number }) {
  const w = width ?? size;
  const h = height ?? size;
  return (
    <div
      style={{
        width: 240,
        height: 240,
        backgroundColor: "currentColor",
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskSize: `${w}px ${h}px`,
        maskSize: `${w}px ${h}px`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

// The product's actual approved highlights, per the "Decided Feature Set" in
// PRODUCT_ROADMAP.md — some pages below are still being built (nav links, not yet live),
// which is intentional; the copy here is what's been decided, not a placeholder.
const productPages = [
  { eyebrow: "Settling", title: "Debt Simplification", description: "Fewer payments to settle any group.", href: "/product/debt-simplification", illustration: <MaskIcon src="/illustrations/debt-simplification-trimmed.png" size={210} /> },
  { eyebrow: "Splitting", title: "Flexible Splits", description: "Equal, exact, percent, or by shares.", href: "/product/flexible-splits", illustration: <MaskIcon src="/illustrations/flexible-splits-trimmed.png" size={195} /> },
  { eyebrow: "Groups", title: "Group Management", description: "Unlimited groups, each with history.", href: "/product/group-management", illustration: <MaskIcon src="/illustrations/group-management-trimmed.png" width={205} height={163} /> },
  { eyebrow: "Balances", title: "Real-time Balances", description: "Balances update the moment you log.", href: "/product/real-time-balances", illustration: <MaskIcon src="/illustrations/real-time-balances-trimmed.png" size={200} /> },
  { eyebrow: "Settling", title: "Settle Summary", description: "One screen shows exactly who pays.", href: "/product/settle-summary", illustration: <MaskIcon src="/illustrations/settle-summary-trimmed.png" width={165} height={208} /> },
  { eyebrow: "Insights", title: "AI Insights", description: "Where your group's money actually goes.", href: "/product/spending-insights", illustration: <MaskIcon src="/illustrations/ai-insights-trimmed.png" width={200} height={204} /> },
  { eyebrow: "Groups", title: "Multi-Currency", description: "Spend in any currency, settle in one.", href: "/product/multi-currency-support", illustration: <MaskIcon src="/illustrations/multi-currency-trimmed.png" size={200} /> },
  { eyebrow: "Settling", title: "Recurring Expenses", description: "Logged once, repeated automatically.", href: "/product/recurring-expenses", illustration: <MaskIcon src="/illustrations/recurring-expenses-v2-trimmed.png" size={150} /> },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Hero (word-swap, blur-in, 3D tilt mock below — chatdeck-style stacked layout) ── */}
      <section style={{ position: "relative", padding: "clamp(100px, 14vw, 160px) var(--spacing-12) clamp(80px, 10vw, 120px)", overflow: "hidden" }}>
        <HeroParticles />
        <div style={{ ...wrap, position: "relative", zIndex: 1 }}>
          <HeroDepth
            text={<div style={{ textAlign: "center" }}><HeroWordSwap /></div>}
            mock={<div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(48px, 7vw, 88px)" }}><TiltAppMock /></div>}
          />
        </div>
      </section>

      {/* ── Problem statement ── */}
      <section style={{ padding: SP, background: "var(--brand-dim)" }}>
        <div style={narrow}>
          <BlurText
            text={`Every trip ends with 200 WhatsApp messages. Half of them are just "wait who paid for the hotel?" The spreadsheet is abandoned. The reminders get awkward. Divisio fixes this in one tap.`}
            effect="blur"
            animateBy="words"
            direction="bottom"
            staggerFrom="start"
            trigger="view"
            delay={70}
            stepDuration={0.35}
            blur={8}
            distance={30}
            threshold={0.5}
            color="var(--brand-strong)"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px, 3vw, 32px)",
              fontWeight: "var(--font-weight-semibold)", lineHeight: 1.45, letterSpacing: "-0.02em",
              justifyContent: "center",
              textAlign: "center",
            }}
          />
        </div>
      </section>

      {/* ── Why choose Divisio ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={wrap}>
          <WhyChooseDivisio />
        </div>
      </section>

      {/* ── Debt simplification (scroll-scrubbed, reversible) ── */}
      <section>
        <DebtJourneyScroll />
      </section>

      {/* ── CTA after debt simplification ── */}
      <section style={{ padding: SP, background: "var(--brand)" }}>
        <div style={{ ...wrap, maxWidth: 1280, padding: "0 var(--spacing-12)" }}>
          <GlassCTA />
        </div>
      </section>

      {/* ── Bento snap (group management) ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <Reveal2>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-10)", textAlign: "center" }}>
              Built for every group.
            </h2>
          </Reveal2>
          <BentoSnap />
        </div>
      </section>

      {/* ── Breather (between the two card grids) ── */}
      <section style={{ padding: "var(--section-spacing) 0", background: "var(--brand-dim)" }}>
        <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "var(--spacing-16)" }}>
          <RevealSection>
            <TextLoop
              text="SPLIT FAIR ✦ SETTLE FAST"
              shape="wave"
              speed={70}
              curviness={26}
              fontSize={24}
              fontWeight={800}
              ribbon
              ribbonColor="#FF5E1F"
              ribbonWidth={48}
              edgeFade={0.6}
              style={{ width: "100%", height: "clamp(130px, 14vw, 190px)" }}
            />
          </RevealSection>
        </div>
      </section>

      {/* ── Macbook scroll ── */}
      <MacbookScrollDemo />

      {/* ── Product pages (direct links to each feature) ── */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <Reveal2>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-10)", textAlign: "center" }}>
              Every feature, in detail.
            </h2>
          </Reveal2>
          <ProductCardGrid>
            {productPages.map((p, i) => (
              <Reveal2 key={p.href} delay={i * 0.06} y={14}>
                <ProductCard
                  title={p.title}
                  description={p.description}
                  href={p.href}
                  illustration={p.illustration}
                />
              </Reveal2>
            ))}
          </ProductCardGrid>
        </div>
      </section>

      {/* ── How it works (path draw) ── */}
      <section style={{ padding: SP }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <PathDraw />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-20)", maxWidth: "var(--container-width)", margin: "0 auto" }}>
            <RevealSection>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", lineHeight: 1.15, textAlign: "center" }}>
                Questions
              </h2>
            </RevealSection>
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* ── Trust ── */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <RevealSection>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-20)", textAlign: "center" }}>
              Built to be trusted.
            </h2>
          </RevealSection>
          <TrustSection />
        </div>
      </section>
    </>
  );
}
