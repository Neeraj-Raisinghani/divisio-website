import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Adjustment Split",
  description: "Start from an equal split, then nudge individual amounts up or down by a fixed adjustment. No need to retype everyone's exact share.",
  alternates: { canonical: "https://divisio.in/product/adjustment-split" },
  openGraph: { title: "Adjustment Split | Divisio", description: "Most of a bill is equal. Adjustment split handles the one or two people who aren't, without redoing the whole split.", url: "https://divisio.in/product/adjustment-split" },
};

export default function AdjustmentSplitPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Adjustment <span style={{ color: "var(--brand)" }}>split</span>.</>}
      lead="Most of the bill is equal. One or two people had a bit more or less. Nudge their share, don't rebuild the whole split."
      problem={[
        "An equal split is right most of the time, until one person orders a second drink or skips dessert. The usual fix in most expense apps is switching the whole bill to exact amounts, which means working out every single person's total from scratch, even the ones whose share didn't change at all.",
        "That's a lot of arithmetic for a small correction. What's actually needed is a way to say \"everyone pays the even share, except Arjun who owes ₹150 more and Priya who owes ₹100 less,\" and have the rest of the bill absorb that difference automatically, without anyone re-deriving numbers that were already correct.",
      ]}
      body={[
        "Adjustment split keeps the equal split as the starting point and layers a fixed rupee adjustment on top of specific people's shares. Add or subtract an amount for whoever was over or under, and Divisio spreads the difference back across everyone else so the total still matches the bill exactly.",
      ]}
      stepsIntro="Start from equal, touch only the shares that actually need changing, and let the rest adjust itself."
      steps={[
        { n: "1", title: "Add the expense as usual", body: "Enter the total and who it's for, same as any other split. Adjustment split is a variation you switch into, not a separate flow to learn.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Switch to adjustment", body: "Pick adjustment split instead of equal. Everyone starts on the same even share as a baseline, nothing changes yet.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Nudge the shares that differ", body: "Add a plus or minus amount next to whoever paid more or less than the even share. Only touch the people who actually differ; everyone else stays untouched.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "The rest absorbs the difference", body: "Divisio spreads whatever was added or subtracted back across the remaining participants, keeping the total locked to the actual bill.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Review before saving", body: "Every person's final share is shown next to their adjustment, so the effect is visible before the expense is confirmed, not after.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Balances update for everyone", body: "Once saved, every participant sees the adjusted share instantly, same as any other split type.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner for 4, Arjun had extra drinks, Priya skipped dessert",
        total: "4,000.00",
        shares: [
          { name: "You", amount: "1,000.00" },
          { name: "Arjun", amount: "1,150.00" },
          { name: "Priya", amount: "900.00" },
          { name: "Dev", amount: "950.00" },
        ],
      }}
      example={[
        <>
          The even share on <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,000</span> across
          four people is <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,000</span> each.
          Arjun gets a <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>+₹150</span> adjustment
          for his extra round, and Priya gets a <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>-₹100</span> adjustment
          for skipping dessert.
        </>,
        <>
          That net <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>+₹50</span> is spread back
          across you and Dev, so the bill still lands on exactly{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,000</span>, without anyone typing
          four separate totals from scratch.
        </>,
      ]}
      details={[
        { title: "Equal split as the baseline", body: "Every adjustment starts from the even share, so a bill with only one exception never requires touching the people who don't have one." },
        { title: "Adjust up or down", body: "Add a positive adjustment for someone who owes more, or a negative one for someone who owes less. Both work the same way, from the same control." },
        { title: "The remainder is never dropped", body: "Whatever an adjustment adds or removes is redistributed across the rest of the group, so the total always ties back to the actual bill." },
        { title: "Switch split types without starting over", body: "Change an expense from equal to adjustment, or back again, and Divisio recalculates from the current participant list instead of asking for everything to be re-entered." },
      ]}
      comparison={[
        { label: "Fix one person's share", manual: "Recalculate everyone's total from scratch on paper", divisio: "Nudge just the one share, rest adjusts automatically" },
        { label: "Keeping the total accurate", manual: "Easy to mistype a total that no longer matches the bill", divisio: "Locked to the actual bill amount, can't drift" },
        { label: "Reviewing before sending", manual: "No single view of who owes what until it's all re-typed", divisio: "Every adjusted share shown side by side before saving" },
      ]}
      related={[
        { label: "Equal Split", href: "/product/equal-split", description: "The even baseline that adjustment split starts from." },
        { label: "Exact Amounts", href: "/product/exact-amounts", description: "Set every person's total directly instead of nudging from even." },
        { label: "Percentage Split", href: "/product/percentage-split", description: "Split by share of the bill rather than a fixed rupee amount." },
      ]}
      limitations={[
        "Adjustment split works from a fixed rupee amount, not a percentage. For splitting by share of the bill instead of a flat amount, percentage split fits better.",
        "It's meant for small corrections on an otherwise even bill. A bill where every single person's amount differs is usually faster to enter with exact amounts directly.",
      ]}
      faq={[
        { q: "How is adjustment split different from exact amounts?", a: "Exact amounts means typing every person's full total individually. Adjustment split keeps the even share as the default and only asks for the difference on the people who aren't paying the standard amount." },
        { q: "How is it different from percentage split?", a: "Percentage split divides the bill by share, useful when contributions scale with the total. Adjustment split works in a fixed rupee amount added or subtracted from the even share, useful when one or two people simply paid a bit more or less." },
        { q: "Can I add a negative adjustment?", a: "Yes. A negative adjustment lowers someone's share below the even split, and the difference is redistributed across everyone else, same as a positive adjustment." },
        { q: "What happens to the amount an adjustment removes from someone's share?", a: "It's spread across the remaining participants who don't have an adjustment of their own, so the bill's total never changes, only how it's divided." },
        { q: "Can I adjust more than one person's share on the same bill?", a: "Yes. Any number of participants can have their own adjustment on the same expense, and the remaining people absorb the net difference together." },
        { q: "Can I switch an existing equal split to an adjustment split later?", a: "Yes. Editing an expense lets you change the split type at any time, and the full edit history stays visible to the whole group." },
        { q: "Is adjustment split free to use?", a: "Yes. Every split type is available without a paid account; only the person creating the group needs to sign up at all." },
        { q: "Does adjustment split support different currencies?", a: "Yes. It works the same as every other split type on a multi-currency expense, with the exchange rate locked in at the moment the expense is added." },
      ]}
      ctaHeadline="Fix the one share that's different."
      ctaDescription="Start from equal, adjust the shares that actually changed, and let Divisio handle the rest of the bill."
    />
  );
}
