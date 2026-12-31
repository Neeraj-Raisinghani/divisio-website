import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Percentage Split",
  description: "Split a bill by percentage per person, and let Divisio reject anything that doesn't add up to 100%.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/percentage-split" },
  openGraph: { images: ["/opengraph-image"], title: "Percentage Split | Divisio", description: "Set a ratio once, and the app recalculates it against any bill total.", url: "https://divisio.neerajraisinghani.com/product/percentage-split" },
};

export default function PercentageSplitPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Percentage <span style={{ color: "var(--brand)" }}>split</span>.</>}
      lead="Some arrangements are built on a ratio, not a headcount. Set each person's percentage once, and Divisio applies it to the bill."
      problem={[
        "A lot of recurring costs aren't split evenly on purpose. A couple paying rent in proportion to income, roommates who agreed one person covers a larger share of the internet bill, or a family dinner where parents cover more of the total than the kids, all of these are a ratio, not a headcount split. Forcing them through an equal split means recalculating the real arrangement by hand every single time the bill changes.",
        "The usual workaround is a side calculation, work out each person's rupee amount from the agreed percentage, then enter it as if it were an exact-amount split. That's an extra step that has to be redone from scratch every time the total changes, and it's easy to get wrong under the exact same bill a group already argues about rounding on.",
      ]}
      stepsIntro="Set a percentage for each person once. Divisio runs the math against any total and checks the ratio adds up to 100%."
      steps={[
        { n: "1", title: "Add the expense and pick percentage split", body: "Enter the total bill, then switch the split type from equal to percentage before assigning who's included.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Assign each person's percentage", body: "Enter a percentage for every participant, whatever ratio the group has already agreed on.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Divisio checks it adds up to 100%", body: "The running total of every entered percentage is shown as you go, so a ratio that doesn't add up is obvious before it's saved.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Amounts are calculated automatically", body: "Each person's rupee share is worked out from their percentage of the actual bill total, at full fractional precision, not rounded off early.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Balances update the moment it saves", body: "Everyone in the split sees the same calculated amounts immediately, with no separate step to convert a ratio into rupees themselves.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Reuse the same ratio on the next bill", body: "The same percentage arrangement can be applied to the next month's rent or bill without re-deriving it, since it's set per expense, not locked to one total.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Rent, split by income share",
        total: "60,000.00",
        shares: [
          { name: "Kabir (60%)", amount: "36,000.00" },
          { name: "Priya (40%)", amount: "24,000.00" },
        ],
      }}
      example={[
        <>
          A couple agreed rent of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹60,000</span> gets
          split <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>60/40</span>, roughly
          matching their incomes. Instead of recalculating{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹36,000</span> and{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹24,000</span> by hand
          every month, the percentage is set once.
        </>,
        <>
          If rent goes up to <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹65,000</span> next
          year, the same{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>60/40 ratio</span> applies
          automatically, no re-deriving the rupee figures from scratch.
        </>,
      ]}
      details={[
        { title: "Any ratio, any group size", body: "Two people on an income-weighted rent split or five roommates on an uneven utilities arrangement work the same way." },
        { title: "Hard validation at 100%", body: "A percentage split that doesn't add up to exactly 100% can't be saved. The error shows how far off the ratio is." },
        { title: "Full-precision amounts", body: "Rupee shares are calculated from the exact percentage against the exact bill total, not rounded off before the split is applied." },
        { title: "Visible edit history", body: "Change anyone's percentage or the bill total later; the split recalculates, and the original numbers stay on record for the group." },
      ]}
      related={[
        { label: "Exact Amounts", href: "/product/exact-amounts", description: "Set exactly what each person owes, when there's no clean ratio to apply." },
        { label: "Split By Shares", href: "/product/split-by-shares", description: "Weight a split by units instead of a percentage, when the ratio is easier to express as 2 shares vs 1." },
        { label: "Equal Split", href: "/product/equal-split", description: "Divide a bill evenly when there's no reason to weight it differently." },
      ]}
      faq={[
        { q: "What happens if the percentages I enter don't add up to 100%?", a: "The expense can't be saved. An error shows how far off the total is from 100% so it can be corrected before anything is recorded." },
        { q: "Can percentages have decimals?", a: "Yes. A split can use figures like 33.33% across three people, and the resulting rupee amounts are still calculated at full fractional precision." },
        { q: "Does the ratio have to be re-entered every time the bill changes?", a: "No. The percentage is set per expense, so the same ratio can be reused on the next bill by entering it again, but it's never locked to one specific total." },
        { q: "Can I switch a split type after creating the expense?", a: "Yes. Editing an expense lets you change the split type, amount, or participants at any time, and the full edit history stays visible." },
        { q: "Does everyone need a Divisio account to be part of a percentage split?", a: "No. Only the person creating the group needs an account. Everyone else joins through a link and sees their calculated share for free." },
        { q: "Can percentage split handle a bill in a different currency?", a: "Yes. The exchange rate locks in at the moment the expense is added, so each person's share doesn't drift with the rate later." },
        { q: "Can I log a percentage split for a date in the past?", a: "Yes. An expense can be backdated the same way it's entered for right now." },
        { q: "How is percentage split different from split by shares?", a: "Percentage split works in ratios that already sum to 100%, like 60/40. Split by shares works in weighted units, like 2 shares vs 1, which Divisio converts into the equivalent percentages for you." },
        { q: "Does a percentage split still feed into debt simplification?", a: "Yes. Every split type, percentage included, feeds the same debt-simplification engine, which nets balances across the group and suggests the fewest payments needed to settle up." },
      ]}
      ctaHeadline="Set the ratio once."
      ctaDescription="Enter each person's percentage, and let Divisio check it adds up and run the math against any bill total."
    />
  );
}
