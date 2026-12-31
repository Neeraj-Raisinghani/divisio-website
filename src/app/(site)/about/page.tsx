import type { Metadata } from "next";
import SpecularButton from "@/components/SpecularButton";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import GsapReveal from "@/components/about/GsapReveal";
import DotGrid from "@/components/reactbits/DotGrid";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import HeroPanels from "@/components/about/HeroPanels";
import GlassCTA from "@/components/GlassCTA";
import ProductGalleryScroll from "@/components/about/ProductGalleryScroll";
import QuoteCard from "@/components/about/QuoteCard";
import UseCasesTabs from "@/components/about/UseCasesTabs";

export const metadata: Metadata = {
  title: "About",
  description: "Divisio was built to end the awkward money conversation after every trip. One graph algorithm, minimum transfers, no spreadsheet needed.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/about" },
  openGraph: { images: ["/opengraph-image"], title: "About | Divisio", description: "Built to end the awkward money conversation after every trip.", url: "https://divisio.neerajraisinghani.com/about" },
};

const wrap: React.CSSProperties = { maxWidth: "var(--container-width)", margin: "0 auto", padding: "0 var(--spacing-12)", boxSizing: "content-box" };
const SP = "var(--section-spacing) var(--spacing-12)" as const;

const microFeatures = [
  {
    title: "Free, no catch",
    text: "Every feature is available to every group. We don't gate debt simplification behind a paywall.",
    path: "M12 2 L12 22 M4 7 L20 7 M4 17 L20 17",
  },
  {
    title: "Private by default",
    text: "Group data is visible to group members only. We don't sell data or show ads.",
    path: "M12 2 L4 6 V12 C4 17 7.5 21 12 22 C16.5 21 20 17 20 12 V6 Z",
  },
  {
    title: "Any currency, one settlement",
    text: "Spend in whatever currency the trip uses. Rates lock in the moment an expense is logged.",
    path: "M12 2 C6.5 2 2 6.5 2 12 C2 17.5 6.5 22 12 22 C17.5 22 22 17.5 22 12 C22 6.5 17.5 2 12 2 Z M2 12 H22 M12 2 C14.5 4.7 16 8.2 16 12 C16 15.8 14.5 19.3 12 22 C9.5 19.3 8 15.8 8 12 C8 8.2 9.5 4.7 12 2 Z",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero — three vertical pillar panels upper-right, intro line above
          the stacked headline, caption tucked under the panels. Palette and
          type are Divisio's own. */}
      <section style={{ position: "relative", background: "var(--bg)", paddingTop: "clamp(120px, 11vw, 160px)", paddingBottom: "var(--spacing-24)", overflow: "hidden" }}>
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            WebkitMaskImage: "radial-gradient(ellipse 75% 85% at 50% 40%, black, transparent)",
            maskImage: "radial-gradient(ellipse 75% 85% at 50% 40%, black, transparent)",
          }}
        >
          <DotGrid
            dotSize={3}
            gap={26}
            baseColor="#F3D9C8"
            activeColor="#FF5E1F"
            proximity={130}
            shockRadius={220}
            shockStrength={3}
            returnDuration={1.2}
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 var(--spacing-16)", position: "relative", zIndex: 1 }}>
          <div style={{ position: "relative", minHeight: "clamp(520px, 62vw, 640px)" }}>
            {/* Panels — upper right, flush toward the edge */}
            <div style={{ position: "absolute", top: 0, right: 0, width: "58%", height: "68%" }}>
              <HeroPanels />
            </div>

            {/* Intro — top left, above the headline */}
            <BlurText
              text="Our whole product comes down to one habit: track what's spent, and trust the number it hands back."
              effect="blur"
              animateBy="words"
              direction="bottom"
              staggerFrom="start"
              trigger="load"
              delay={15}
              stepDuration={0.25}
              blur={5}
              distance={10}
              threshold={0.4}
              color="var(--text-2)"
              style={{
                position: "absolute",
                top: "26%",
                left: 0,
                width: "100%",
                maxWidth: 240,
                fontSize: 14,
                lineHeight: 1.7,
                letterSpacing: "0.005em",
              }}
            />

            {/* Headline — stacked, bottom left */}
            <div style={{ position: "absolute", left: 0, bottom: 0 }}>
              <SplitText
                tag="h1"
                text="ABOUT"
                effect="rise"
                splitType="chars"
                staggerFrom="start"
                trigger="load"
                delay={0.15}
                duration={0.8}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(56px, 7.2vw, 108px)",
                  fontWeight: "var(--font-weight-bold)",
                  letterSpacing: "-0.035em",
                  lineHeight: 1.04,
                  color: "var(--text)",
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-12)" }}>
                <span aria-hidden="true" style={{ width: 56, height: 1, background: "var(--border)", flexShrink: 0 }} />
                <SplitText
                  tag="span"
                  text="DIVISIO"
                  effect="rise"
                  splitType="chars"
                  staggerFrom="start"
                  trigger="load"
                  delay={0.3}
                  duration={0.8}
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(56px, 7.2vw, 108px)",
                    fontWeight: "var(--font-weight-bold)",
                    letterSpacing: "-0.035em",
                    lineHeight: 1.04,
                    color: "var(--brand)",
                  }}
                />
              </div>
            </div>

            {/* CTAs — right side, level with the headline */}
            <div style={{ position: "absolute", right: 0, bottom: 0, display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: "var(--spacing-10)" }}>
              <SpecularButton
                href="https://app.divisio.neerajraisinghani.com"
                size="lg"
                radius={8}
                tint="#FF5E1F"
                tintOpacity={1}
                textColor="#FFFAF3"
                lineColor="#FFFAF3"
                baseColor="#FF5E1F"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get started
              </SpecularButton>
              <SpecularButton
                href="/product"
                size="lg"
                radius={8}
                tint="#2A2A28"
                tintOpacity={0.06}
                textColor="#2A2A28"
                lineColor="#2A2A28"
                baseColor="#FFFAF3"
                style={{ border: "1px solid var(--border)" }}
              >
                See how it works
              </SpecularButton>
            </div>

            {/* Caption — tucked under the panels, bottom right */}
            <div
              style={{
                position: "absolute",
                right: 0,
                top: "calc(68% + 18px)",
                maxWidth: 240,
                display: "flex",
                gap: "var(--spacing-8)",
              }}
            >
              <span aria-hidden="true" style={{ width: 2, flexShrink: 0, background: "var(--brand)", borderRadius: "var(--radius-full)" }} />
              <p style={{ fontSize: 14, lineHeight: 1.7, letterSpacing: "0.005em", color: "var(--text-2)", textAlign: "left" }}>
                For every group we&apos;ve built one calculation: the fewest payments it takes to settle up.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stat header — eyebrow, two-line headline and three numbers up top,
          then one full-bleed dark card: the real debt graph, overlaid with
          the one claim this page keeps coming back to, and the three
          commitments directly beneath it. */}
      <section style={{ padding: SP, background: "#F2EBDD" }}>
        <div style={wrap}>
          <GsapReveal y={16}>
            <div className="stat-header-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.4fr) minmax(0, 0.6fr)", gap: "var(--spacing-20)", alignItems: "end", marginBottom: "var(--spacing-20)" }}>
              <div className="stat-header-numbers" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-16)", paddingTop: "var(--spacing-8)" }}>
                {[
                  { value: "Link", label: "Way to join a group, no account" },
                  { value: "Never", label: "Blocked from leaving a group, ever" },
                  { value: "Chat", label: "Way to log an expense, no app open" },
                ].map((s) => (
                  <div key={s.label} style={{ textAlign: "center" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(22px, 3.4vw, 40px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", color: "var(--text)", lineHeight: 1, whiteSpace: "nowrap" }}>
                      {s.value}
                    </div>
                    <div
                      style={{
                        fontSize: "clamp(9px, 2.2vw, 12px)",
                        color: "var(--text-2)",
                        marginTop: "var(--spacing-6)",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: "right" }}>
                <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.08, color: "var(--text)", marginBottom: "var(--spacing-10)" }}>
                  One tap,
                  <br />
                  zero spreadsheets.
                </h2>
                <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.7, maxWidth: "85%", marginLeft: "auto" }}>
                  Log what was spent. Divisio works out who owes whom, down to the fewest transfers it can manage, and shows up the moment anything changes.
                </p>
              </div>
            </div>
          </GsapReveal>

          <GsapReveal y={20} duration={0.7}>
            <div
              style={{
                position: "relative",
                borderRadius: "var(--radius-4)",
                overflow: "hidden",
                background: "var(--text)",
                aspectRatio: "16 / 9",
                display: "flex",
                alignItems: "stretch",
              }}
            >
              <img
                src="/divisio.png"
                alt="The Divisio dashboard, showing group balances and recent expenses"
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "left center" }}
              />
              <div
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(100deg, transparent 35%, color-mix(in srgb, var(--text) 55%, transparent) 60%, var(--text) 85%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  right: "var(--spacing-20)",
                  bottom: "var(--spacing-20)",
                  maxWidth: 480,
                  textAlign: "right",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: "var(--font-weight-semibold)",
                    color: "var(--on-brand)",
                    background: "color-mix(in srgb, var(--on-brand) 18%, transparent)",
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    marginBottom: "var(--spacing-12)",
                  }}
                >
                  Debt simplification
                </span>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.03em", lineHeight: 1.08, color: "var(--on-brand)", marginBottom: "var(--spacing-10)" }}>
                  One graph,
                  <br />
                  fewest transfers.
                </h3>
                <p style={{ fontSize: "var(--font-size-base)", color: "color-mix(in srgb, var(--on-brand) 80%, transparent)", lineHeight: 1.7, maxWidth: "clamp(240px, 34vw, 480px)", marginLeft: "auto" }}>
                  Add what everyone spent. Divisio reduces the tangle to the fewest transfers it takes to settle.
                </p>
              </div>
            </div>
          </GsapReveal>

          <div className="micro-features-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-16)", marginTop: "var(--spacing-20)" }}>
            {microFeatures.map((f) => (
              <GsapReveal key={f.title} y={14} duration={0.6} className="micro-feature-reveal">
                <SpotlightCard
                  theme="light"
                  spotlightColor="#FF5E1F"
                  intensity={0.5}
                  spotlightSize={260}
                  proximity={120}
                  borderGlow={0.5}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    gap: "var(--spacing-8)",
                    height: "100%",
                    padding: "var(--spacing-16)",
                    borderRadius: "var(--radius-4)",
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "var(--radius-2)",
                      background: "var(--brand-dim)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--brand-strong)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d={f.path} />
                    </svg>
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--font-size-lg)", fontWeight: "var(--font-weight-semibold)", color: "var(--text)" }}>
                    {f.title}
                  </div>
                  <p style={{ fontSize: "var(--font-size-sm)", color: "var(--text-2)", lineHeight: 1.65 }}>{f.text}</p>
                </SpotlightCard>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — same GlassCTA band used on the homepage, About-specific copy */}
      <section style={{ padding: SP, background: "var(--brand)" }}>
        <div style={{ ...wrap, maxWidth: 1280, padding: "0 var(--spacing-12)" }}>
          <GlassCTA
            headline="See it run on your own numbers."
            description="No setup call, no sample data. Add your first expense and watch the settle-up number update in front of you."
            secondaryLabel="See the product"
            secondaryHref="/product"
          />
        </div>
      </section>

      {/* Product — a horizontal gallery driven by vertical scroll: the whole
          fold (heading, cards, and labels) pins together, and scrolling
          down swipes the wheel of cards right. */}
      <section style={{ background: "var(--bg)" }}>
        <ProductGalleryScroll />
      </section>

      {/* Quote — a single stated belief, not a customer testimonial */}
      <section style={{ padding: SP, borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "#F2EBDD" }}>
        <div style={wrap}>
          <GsapReveal>
            <QuoteCard />
          </GsapReveal>
        </div>
      </section>

      {/* Use cases — tabbed, chat-mock layout, different treatment from the
          homepage's bento grid (BentoSnap) */}
      <section style={{ padding: SP }}>
        <div style={wrap}>
          <GsapReveal>
            <div style={{ textAlign: "center", maxWidth: 640, margin: "0 auto var(--spacing-24)" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(28px, 3.4vw, 42px)", fontWeight: "var(--font-weight-bold)", letterSpacing: "-0.025em", lineHeight: 1.15, color: "var(--text)", marginBottom: "var(--spacing-10)" }}>
                Built for every way friends split money.
              </h2>
              <p style={{ fontSize: "var(--font-size-base)", color: "var(--text-2)", lineHeight: 1.7 }}>
                A trip, a flat, or a friend group that eats out every week. The scenarios look different, but it&apos;s one live balance either way, settled down to the fewest transfers possible.
              </p>
            </div>
            <UseCasesTabs limit={6} />
          </GsapReveal>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .stat-header-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .micro-features-grid { grid-template-columns: 1fr !important; }
          .stat-header-numbers { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
