import type { Metadata } from "next";
import FAQAccordion from "@/components/FAQAccordion";
import RevealSection from "@/components/RevealSection";
import WhyChooseDivisio from "@/components/WhyChooseDivisio";
import TrustSection from "@/components/TrustSection";
import FounderNote from "@/components/FounderNote";
import GlassCTA from "@/components/GlassCTA";
import { HeroParticles, TiltAppMock, DebtGraph3D } from "@/components/home/ThreeClient";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import Reveal2 from "@/components/home/Reveal2";
import HeroWordSwap from "@/components/home/sections/HeroWordSwap";
import HeroDepth from "@/components/home/HeroDepth";
import DebtJourneyScroll from "@/components/home/sections/DebtJourneyScroll";
import LiveActivityFeed from "@/components/home/sections/LiveActivityFeed";
import GhostCursorDemo from "@/components/home/sections/GhostCursorDemo";
import ResultsGrid from "@/components/home/sections/ResultsGrid";
import PathDraw from "@/components/home/sections/PathDraw";
import SpotlightCards from "@/components/home/sections/SpotlightCards";
import BentoSnap from "@/components/home/sections/BentoSnap";
import { ArrowCard, ArrowCardGrid } from "@/components/ArrowCard";
import TextLoop from "@/components/TextLoop";
import MagicBento, { type MagicBentoItem } from "@/components/MagicBento";
import { HugeiconsIcon } from "@hugeicons/react";
import { RupeeIcon, PercentCircleIcon, ChartLineIcon, UserGroupIcon, WhatsappIcon, Link04Icon } from "@hugeicons/core-free-icons";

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

const iconStyle = { color: "var(--brand)" } as const;

const bentoItems: MagicBentoItem[] = [
  {
    title: "Debt simplification",
    description: "A graph reduction algorithm cuts up to 45 possible transfers down to 9 or fewer, the fewest payments needed to settle a group.",
    icon: <HugeiconsIcon icon={RupeeIcon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/debt-simplification",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    title: "Group management",
    description: "Unlimited groups for every trip, flat, and friend squad, each with its own members, history, and balances.",
    icon: <HugeiconsIcon icon={UserGroupIcon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/group-management",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    title: "Flexible splits",
    description: "Equal, exact amounts, percentages, or shares: every real-world split, handled without workarounds.",
    icon: <HugeiconsIcon icon={PercentCircleIcon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/flexible-splits",
  },
  {
    title: "Real-time balances",
    description: "Add an expense and every member's balance updates instantly, on every device.",
    icon: <HugeiconsIcon icon={ChartLineIcon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/real-time-balances",
  },
  {
    title: "Settle summary",
    description: "One screen shows exactly who pays whom, with a direct share to WhatsApp.",
    icon: <HugeiconsIcon icon={WhatsappIcon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/settle-summary",
  },
  {
    title: "Invite via link",
    description: "Only the group creator needs an account. Everyone else joins with a link.",
    icon: <HugeiconsIcon icon={Link04Icon} size={18} strokeWidth={1.8} style={iconStyle} />,
    href: "/product/group-management",
  },
];

// The main features from each nav category (src/components/Navbar.tsx productCategories) —
// same hrefs/labels/icons as the nav, since these are the pages planned to be built next.
const productPages = [
  { title: "Equal Split", description: "Split a bill evenly across everyone in one tap.", href: "/product/equal-split" },
  { title: "Itemized Split", description: "Assign each item on the receipt to the person who ordered it.", href: "/product/itemized-split" },
  { title: "Group Management", description: "Unlimited groups for every trip, flat, and friend circle.", href: "/product/group-management" },
  { title: "Real-time Balances", description: "Every balance updates instantly for everyone in the group.", href: "/product/real-time-balances" },
  { title: "Debt Simplification", description: "Cuts up to 45 transfers down to 9 or fewer to settle a group.", href: "/product/debt-simplification" },
  { title: "Settle Summary", description: "One screen shows exactly who pays whom.", href: "/product/settle-summary" },
  { title: "Spending Insights", description: "See where the group's money actually goes.", href: "/product/spending-insights" },
  { title: "Recurring Expenses", description: "Rent and subscriptions logged once, repeated automatically.", href: "/product/recurring-expenses" },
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
              style={{ width: "100%", height: "clamp(90px, 10vw, 140px)" }}
            />
          </RevealSection>
        </div>
      </section>

      {/* ── Product pages (direct links to each feature) ── */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <Reveal2>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-10)", textAlign: "center" }}>
              Every feature, in detail.
            </h2>
          </Reveal2>
          <ArrowCardGrid>
            {productPages.map((p, i) => (
              <Reveal2 key={p.href} delay={i * 0.06} y={14}>
                <ArrowCard title={p.title} description={p.description} href={p.href} />
              </Reveal2>
            ))}
          </ArrowCardGrid>
        </div>
      </section>

      {/* ── Results proof strip ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={wrap}>
          <ResultsGrid layout="row" />
        </div>
      </section>

      {/* ── Debt graph, in 3D ── */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <RevealSection>
            <div style={{ textAlign: "center", marginBottom: "var(--spacing-10)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-8)" }}>
                Settled, in three payments.
              </h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", maxWidth: "var(--container-width)", margin: "0 auto" }}>
                The same 10-person, 45-transfer example, reduced to the fewest payments possible.
              </p>
            </div>
          </RevealSection>
          <RevealSection delay={0.1}>
            <DebtGraph3D />
          </RevealSection>
        </div>
      </section>

      {/* ── Problem ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={narrow}>
          <RevealSection>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-8)", lineHeight: 1.15 }}>
                The real competitor isn&apos;t another app.
              </h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75 }}>
                It&apos;s the WhatsApp thread nobody adds up. The shared note that goes stale. The &ldquo;I&apos;ll pay you back&rdquo; nobody tracks. Most groups don&apos;t fail at splitting bills because the math is hard — they fail because logging the expense in the first place felt like more effort than just letting it slide.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Solution ── */}
      <section style={{ padding: SP, background: "var(--brand-dim)" }}>
        <div style={narrow}>
          <RevealSection>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-8)", lineHeight: 1.15 }}>
                So we made logging faster than forgetting.
              </h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.75 }}>
                Text a bot in plain language, or snap a photo of the receipt — the expense is logged before you&apos;ve put your phone away. Everyone in the group sees the balance update live. And when it&apos;s time to settle, Divisio tells you the fewest payments needed to clear it, every time.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── How it works (path draw) ── */}
      <section style={{ padding: SP }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <PathDraw />
        </div>
      </section>

      {/* ── Mid-page glass CTA ── */}
      <section style={{ padding: SP, background: "var(--brand)" }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <GlassCTA />
        </div>
      </section>

      {/* ── Product demo: ghost cursor + live activity + results ── */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={{ ...wrap, padding: "0 var(--spacing-12)" }}>
          <Reveal2>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-20)", textAlign: "center" }}>
              See it in motion.
            </h2>
          </Reveal2>
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 5vw, 64px)", marginBottom: "var(--spacing-20)", maxWidth: "var(--container-width)", margin: "0 auto var(--spacing-20)" }}>
            <Reveal2><GhostCursorDemo /></Reveal2>
            <Reveal2 delay={0.15}><LiveActivityFeed /></Reveal2>
          </div>
          <Reveal2 delay={0.1}>
            <ResultsGrid />
          </Reveal2>
        </div>
      </section>

      {/* ── Spotlight feature cards ── */}
      <section>
        <SpotlightCards />
      </section>

      {/* ── Magic bento (full product overview) ── */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <Reveal2>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(26px, 3vw, 38px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", marginBottom: "var(--spacing-20)", textAlign: "center" }}>
              Everything you need, in one app.
            </h2>
          </Reveal2>
          <MagicBento
            items={bentoItems}
            columns={4}
            rowHeight={190}
            gap={16}
            radius={20}
            theme="dark"
            glowColor="#FF5E1F"
            enableBorderGlow
            enableSpotlight
            spotlightRadius={280}
          />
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

      {/* ── Founder note ── */}
      <section style={{ padding: SP, background: "var(--brand-dim)" }}>
        <div style={wrap}>
          <RevealSection>
            <FounderNote />
          </RevealSection>
        </div>
      </section>
    </>
  );
}
