import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Multi-Currency",
  description: "Log an expense in any currency. The exchange rate locks in at entry and never drifts, even if market rates move later.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/multi-currency-support" },
  openGraph: { images: ["/opengraph-image"], title: "Multi-Currency | Divisio", description: "Spend in any currency, settle in one, with a rate that's locked the moment the expense is entered.", url: "https://divisio.neerajraisinghani.com/product/multi-currency-support" },
};

export default function MultiCurrencyPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<>Multi-currency <span style={{ color: "var(--brand)" }}>support</span>.</>}
      lead="Spend in whatever currency the bill actually arrived in. Divisio converts and nets it all into one number per group."
      problem={[
        "A trip across three countries means expenses land in three different currencies, and most apps either force everyone to convert manually or apply today's exchange rate to a payment made weeks ago, silently inflating or shrinking what's actually owed. Nobody notices until the final settle-up looks wrong and nobody can explain why.",
        "The fix is to lock the rate the moment an expense is entered, not the moment it's settled, and to convert every expense individually before adding them together. Summing raw foreign amounts and applying one blanket rate at the end quietly creates or destroys value depending on which way rates moved in between, and that's exactly the mistake worth avoiding.",
      ]}
      stepsIntro="Every expense keeps its own locked rate. The group's balance always nets correctly, no matter how many currencies fed into it."
      steps={[
        { n: "1", title: "Log the expense in its real currency", body: "Enter the amount exactly as it was paid, dollars, euros, whatever currency the bill was actually in. No manual conversion needed first.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "The rate locks in at that moment", body: "Divisio fetches the current exchange rate automatically and locks it to that specific expense permanently, so it never drifts later even if market rates move.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Override it if you exchanged differently", body: "Paid cash at a worse rate than the market gave that day? Override the locked rate manually to match what actually happened.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Everything nets in one settlement currency", body: "Each group has its own settlement currency. Every expense converts into it individually, at its own locked rate, before anything is summed.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Balances show in your own currency too", body: "The final amount you owe or are owed is shown converted into your personal home currency, using a fresh rate at the moment you view it.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Settle in whichever currency makes sense", body: "The actual payment happens outside the app, UPI, cash, or a transfer, shown in both currencies so nobody has to do the math themselves.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Two expenses, two different rates",
        total: "2,705.00",
        shares: [
          { name: "Expense 1: $10 at rate 90", amount: "900.00" },
          { name: "Expense 2: $19 at rate 95", amount: "1,805.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>$10</span> expense
          entered at a rate of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>90</span>,
          and a <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>$19</span> expense
          entered at a rate of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>95</span>,
          convert and <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>sum individually</span> to{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,705</span>.
        </>,
        <>
          That&apos;s not the same as adding{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>$10 and $19</span>{" "}
          to get <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>$29</span> and
          applying one later settlement-day rate, which would silently create or destroy value depending on how
          rates moved in between.
        </>,
      ]}
      details={[
        { title: "Locked rate per expense", body: "Each expense keeps the exchange rate it was entered at, permanently. Market rates moving later never change what's already on record." },
        { title: "Per-group settlement currency", body: "Every group has one internal currency the debt-simplification engine always nets in, so the math never mixes currencies." },
        { title: "Converted individually, then summed", body: "Each expense is converted at its own rate first, then added together, never the other way around. This is the one step most apps get wrong." },
        { title: "Shown in your own currency", body: "Your final balance is converted into your personal home currency at a live rate when you view it, display-only, never affecting the underlying math." },
      ]}
      related={[
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The fewest payments needed to settle a group, regardless of currency." },
        { label: "Group Management", href: "/product/group-management", description: "Every group keeps its own settlement currency and member history." },
        { label: "Equal Split", href: "/product/equal-split", description: "Split a bill equally, down to the smallest unit of whatever currency it's in." },
      ]}
      faq={[
        { q: "What happens to the exchange rate if it changes after I log an expense?", a: "Nothing. The rate locks in permanently at the moment the expense is entered, so a later market move never changes what was already recorded." },
        { q: "Can I use a different exchange rate than the one Divisio fetches automatically?", a: "Yes. A manual override is available, useful for when cash was actually exchanged at a different real-world rate than the market rate that day." },
        { q: "How does a group with expenses in three different currencies settle up?", a: "Each group has its own settlement currency. Every expense, regardless of what it was logged in, converts into that one currency individually before the debt-simplification engine nets anything." },
        { q: "Is the total calculated by adding the original amounts and converting once at the end?", a: "No. Each expense is converted individually at its own locked rate first, then the already-converted amounts are summed. Converting the sum of raw amounts at one later rate would silently create or destroy value." },
        { q: "What currency do I see my final balance in?", a: "Your own home currency, converted from the group's settlement currency using a live rate at the moment you view it. That display conversion never changes the underlying settlement math." },
        { q: "Can I set a default home currency for myself?", a: "Yes, in your account settings. It's used to normalize your dashboard and insight numbers even when individual expenses were logged in other currencies." },
        { q: "Is multi-currency support free to use?", a: "Yes. Only the group's creator needs an account to set it up; every other member joins by link and uses it for free." },
        { q: "Can I see the effective exchange rate across multiple expenses at once?", a: "Yes. It's shown as a weighted average, total converted amount divided by total original amount, alongside the current live rate for comparison, purely informational, never used in the actual settlement math." },
        { q: "Does multi-currency work for a non-group expense too?", a: "Yes. A non-group expense locks its rate the same way a group expense does; it just isn't netted against a group's settlement currency since there's no fixed group membership involved." },
      ]}
      ctaHeadline="Spend in any currency."
      ctaDescription="Divisio locks the rate the moment you log it, so the number never quietly shifts later."
    />
  );
}
