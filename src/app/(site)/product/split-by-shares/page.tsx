import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Split By Shares",
  description: "Split a bill by weighted shares per person, like 2 shares vs 1, instead of working out percentages by hand.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/split-by-shares" },
  openGraph: { images: ["/opengraph-image"], title: "Split By Shares | Divisio", description: "Assign units, not percentages. Divisio converts the ratio and runs the math.", url: "https://divisio.neerajraisinghani.com/product/split-by-shares" },
};

export default function SplitByShares() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Split by <span style={{ color: "var(--brand)" }}>shares</span>.</>}
      lead="Some arrangements are easier to describe in units than in percentages. Assign shares instead, and Divisio works out the rest."
      problem={[
        "A couple with a kid splitting a family grocery bill might agree the two adults count double what the kid's portion does, two shares each against one. A roommate with a bigger room might take two shares of a shared cost against one share each for everyone else. Thinking in those terms is natural; converting \"2 shares vs 1\" into a percentage before it can be split is an extra piece of arithmetic nobody should have to do by hand.",
        "It's a different mental model from percentage split, which already assumes the group has worked out a ratio that sums to 100%. Shares let the group describe the relationship between people directly, in whole units, and leave the percentage math to the app.",
      ]}
      stepsIntro="Assign a share count to each person. Divisio converts the ratio and applies it to the bill."
      steps={[
        { n: "1", title: "Add the expense and pick split by shares", body: "Enter the total bill, then switch the split type from equal to shares before assigning who's included.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Assign a share count to each person", body: "Give each participant a number of shares, 1, 2, or any whole number that reflects how the group has agreed to weight the bill.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Divisio converts shares into percentages", body: "The total share count across everyone becomes the denominator, and each person's shares divided by that total becomes their effective percentage of the bill.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Amounts are calculated at full precision", body: "Each person's rupee share comes from their converted percentage applied to the actual bill total, with no early rounding.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Balances update the moment it saves", body: "Everyone in the split sees the same calculated amounts immediately, without anyone converting share counts into rupees by hand.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Reuse the same share counts on the next bill", body: "The same weighting, two shares against one, can be applied again next month without re-deriving a percentage from it each time.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Family groceries, 2 shares each for two adults, 1 for the kid",
        total: "2,500.00",
        shares: [
          { name: "Meera (2 shares)", amount: "1,000.00" },
          { name: "Partner (2 shares)", amount: "1,000.00" },
          { name: "Kid (1 share)", amount: "500.00" },
        ],
      }}
      example={[
        <>
          The two adults are each assigned{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2 shares</span>, and the kid&apos;s
          portion is <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>1 share</span>. That&apos;s 5
          shares total, so each share is worth one fifth of the bill.
        </>,
        <>
          ₹2,500 split across{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>5 shares</span> comes to ₹500 per share,
          giving the adults{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,000 each</span> and the kid ₹500,
          with no percentage math done by hand.
        </>,
      ]}
      details={[
        { title: "Whole-number shares", body: "Assign any whole number of shares per person, not limited to a simple 2:1 ratio. A group of five can mix 3, 2, 1, 1, 1 if that reflects the arrangement." },
        { title: "Automatic percentage conversion", body: "Shares are converted into the equivalent percentage of the bill behind the scenes, so the underlying validation and math stay identical to a percentage split." },
        { title: "Full-precision amounts", body: "Rupee shares are calculated from the converted ratio against the exact bill total, not rounded off before the split is applied." },
        { title: "Visible edit history", body: "Change anyone's share count or the bill total later; the split recalculates, and the original numbers stay on record for the group." },
      ]}
      related={[
        { label: "Percentage Split", href: "/product/percentage-split", description: "Set an explicit ratio that already sums to 100%, instead of whole-number shares." },
        { label: "Exact Amounts", href: "/product/exact-amounts", description: "Set exactly what each person owes, when there's no clean ratio to express as shares." },
        { label: "Equal Split", href: "/product/equal-split", description: "Divide a bill evenly when every person's share should count the same." },
      ]}
      faq={[
        { q: "What's the difference between split by shares and percentage split?", a: "Percentage split works in a ratio that already sums to 100%. Split by shares works in whole units, like 2 shares vs 1, and Divisio converts that ratio into the equivalent percentages." },
        { q: "Can shares be any whole number?", a: "Yes. Assign whatever share count reflects the arrangement, 1, 2, 3, or higher, for as many participants as the bill involves." },
        { q: "What happens if I assign shares and the total doesn't divide evenly?", a: "Each person's rupee amount is calculated at full fractional precision from their converted percentage, so nothing gets rounded away even if the bill doesn't divide cleanly by the total share count." },
        { q: "Can I switch a split type after creating the expense?", a: "Yes. Editing an expense lets you change the split type, amount, or participants at any time, and the full edit history stays visible." },
        { q: "Does everyone need a Divisio account to be part of a shares split?", a: "No. Only the person creating the group needs an account. Everyone else joins through a link and sees their calculated share for free." },
        { q: "Can split by shares handle a bill in a different currency?", a: "Yes. The exchange rate locks in at the moment the expense is added, so each person's share doesn't drift with the rate later." },
        { q: "Can I log a shares split for a date in the past?", a: "Yes. An expense can be backdated the same way it's entered for right now." },
        { q: "Can share counts be reused across different bills?", a: "Yes. The same weighting, for example 2 shares against 1, can be assigned again on a future expense without re-deriving a percentage from it each time." },
        { q: "Does a shares split still feed into debt simplification?", a: "Yes. Every split type, shares included, feeds the same debt-simplification engine, which nets balances across the group and suggests the fewest payments needed to settle up." },
      ]}
      ctaHeadline="Think in shares, not percentages."
      ctaDescription="Assign whole-number shares to each person, and let Divisio convert the ratio and run the math against any bill."
    />
  );
}
