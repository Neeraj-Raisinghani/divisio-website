import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Flexible Splits",
  description: "Split expenses equally, by exact amount, percentage, shares, or line item. Divisio handles every real-world split scenario without workarounds.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/flexible-splits" },
  openGraph: { images: ["/opengraph-image"], title: "Flexible Splits | Divisio", description: "Equal, exact, percentage, shares, adjustment, or itemized. Every scenario covered.", url: "https://divisio.neerajraisinghani.com/product/flexible-splits" },
};

export default function FlexibleSplitsPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Flexible <span style={{ color: "var(--brand)" }}>splits</span>.</>}
      lead="Groups don't always split evenly. Divisio supports six split types, covering every real-world scenario without workarounds or awkward rounding."
      problem={[
        "A dinner where everyone ordered the same thing splits cleanly down the middle. Almost no other bill does. Someone had the biryani and someone had the thali, one person's covering a bigger share of the rent, one friend fronted the deposit and wants it back exactly, not approximately.",
        "An app that only does equal splitting forces every one of those situations into a shape it doesn't fit, usually by having someone do the real math outside the app and then type in a number that no longer matches what the app computed. Divisio instead treats the split type as a setting on the expense itself, so the math stays in one place no matter which kind of bill it is.",
      ]}
      stepsIntro="The split type is a setting on the expense, not a different app or a separate flow to learn."
      steps={[
        { n: "1", title: "Add the expense", body: "Enter the total and who it's for, the same first step for every kind of bill.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Pick the split type", body: "Switch from the equal default to exact amounts, percentage, shares, adjustment, or itemized, whichever matches how the bill actually breaks down.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Divisio runs the math", body: "Whatever numbers are entered, ratios, percentages, or line items, Divisio converts them into exact amounts owed and checks that they add up.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Change it later if needed", body: "Switch the split type on an existing expense at any time, the amounts recalculate and the original version stays visible in the edit history.", color: "var(--brand)", bg: "var(--brand-dim)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Same dinner, four different split methods at once",
        total: "4,000.00",
        shares: [
          { name: "Kabir (equal)", amount: "1,000.00" },
          { name: "Arjun (adjustment, +₹150)", amount: "1,150.00" },
          { name: "Priya (exact amount)", amount: "900.00" },
          { name: "Dev (percentage, 24%)", amount: "950.00" },
        ],
      }}
      example={[
        <>
          A group dinner of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,000</span> is
          mostly equal at <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,000</span> each,
          except one friend who skipped the biryani, another covering the whole deposit upfront, and a fourth who
          agreed to a fixed <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>24%</span> share
          instead. The same expense screen handles equal, adjustment, exact amount, and percentage all on one bill.
        </>,
        <>
          Switching a split type on an existing <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,000</span> expense recalculates
          all <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span> amounts instantly, and the original
          version stays visible in the edit history, nothing silently overwritten.
        </>,
      ]}
      details={[
        { title: "Equal split", body: "Everyone pays the same amount, divided at full fractional precision so no paise gets rounded away. The default for most expenses." },
        { title: "Exact amounts", body: "Type what each person actually owes. Useful when nothing about the bill is proportional and the numbers are already known." },
        { title: "Percentage split", body: "Set a ratio once as a percentage, and Divisio applies it against any bill total. Useful when contribution levels differ consistently, like rent." },
        { title: "Split by shares", body: "Assign units instead of percentages, 2:1:1 for example, and Divisio converts the ratio into amounts. Easier to describe than a percentage for some arrangements." },
        { title: "Adjustment split", body: "Start from an equal split and nudge the one or two people whose share is actually a bit more or less, without rebuilding the whole split." },
        { title: "Itemized split", body: "Assign each line on the receipt to whoever ordered it, including scanning the bill to pull in the items automatically, and let the totals work themselves out." },
      ]}
      relatedHeading="Every split type, in detail"
      related={[
        { label: "Equal Split", href: "/product/equal-split", description: "Full fractional precision, no remainder dumped on whoever added the bill." },
        { label: "Exact Amounts", href: "/product/exact-amounts", description: "Type the number each person actually owes." },
        { label: "Percentage Split", href: "/product/percentage-split", description: "Set a ratio once, apply it to any total." },
        { label: "Split By Shares", href: "/product/split-by-shares", description: "Assign units, Divisio converts the ratio." },
        { label: "Adjustment Split", href: "/product/adjustment-split", description: "Nudge the one or two people who aren't equal." },
        { label: "Itemized Split", href: "/product/itemized-split", description: "Split by what each person actually ordered." },
      ]}
      faq={[
        { q: "Which split type does Divisio use by default?", a: "Equal split, the moment more than one person is on an expense. Any other split type is a switch away." },
        { q: "Can I change the split type after an expense is already saved?", a: "Yes. Editing an expense lets you change the split type at any time, the amounts recalculate and the original version stays on record alongside the edit." },
        { q: "Does Divisio check that the numbers actually add up?", a: "Yes. Exact amounts, percentages, and shares are all validated against the bill total before the expense saves, so a split can't silently fall short or run over." },
        { q: "Can different expenses in the same group use different split types?", a: "Yes. The split type is set per expense, a group can mix equal dinners, percentage rent, and itemized grocery runs without any conflict." },
        { q: "Is there a split type for most of the bill being equal except one or two people?", a: "Yes, adjustment split. It starts from an equal split and lets a couple of people's shares be nudged up or down without rebuilding the whole thing." },
        { q: "Can I split a bill by what each person actually ordered?", a: "Yes, itemized split. Assign each line item to whoever had it, or scan the receipt and let bill parsing pull the items in automatically." },
      ]}
      ctaHeadline="One app, every kind of split."
      ctaDescription="Equal, exact, percentage, shares, adjustment, or itemized, add the bill and pick whichever one fits."
    />
  );
}
