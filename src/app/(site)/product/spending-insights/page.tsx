import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Spending Insights",
  description: "Category breakdowns, spending trends, and who spends most on what, computed directly from the ledger for every group and every friend.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/spending-insights" },
  openGraph: { images: ["/opengraph-image"], title: "Spending Insights | Divisio", description: "The breakdown behind the balance: categories, trends, and top spenders, all computed exactly.", url: "https://divisio.neerajraisinghani.com/product/spending-insights" },
};

export default function SpendingInsightsPage() {
  return (
    <ProductPageTemplate
      category="Insights"
      title={<>Spending <span style={{ color: "var(--brand)" }}>insights</span>.</>}
      lead="A balance says who owes whom. It doesn't say where the money actually went. Spending insights fills in that other half."
      problem={[
        "A group's balance screen answers one question well: who pays whom to get to zero. It doesn't answer the questions that actually explain a month, like whether groceries or takeout ate the bigger share this time, whether this month cost more than last month, or which person on the trip quietly outspent everyone else. Getting those answers by hand means scrolling a list of expenses and adding things up in your head, so most people just never bother, and the pattern stays invisible even though every number needed to see it is already sitting in the ledger.",
        "Spending insights takes the same expense data that's already being logged and turns it into category breakdowns, spend-over-time trends, and per-person totals, recalculated the moment a new expense is added. Every figure is computed directly from the ledger, the same way a spreadsheet formula would. Nothing here is a guess or an estimate, and nothing requires exporting anything to see it.",
      ]}
      stepsIntro="Nothing to configure. The breakdown builds itself from expenses already being logged, at both the group level and the personal level."
      steps={[
        { n: "1", title: "Log expenses with a category", body: "Every expense gets a category, auto-suggested from the title with a manual override always available, so the breakdown exists from the first expense without extra data entry.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Category totals recompute automatically", body: "Food & Drink, Groceries, Travel, Accommodation, and the rest of the category list update the moment a new expense lands, no manual recalculation or refresh needed.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "See spend over time", body: "A month-over-month trend shows whether this period cost more or less than the last one, so an unusually expensive month doesn't go unnoticed until the balance is already large.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "See who spends on what", body: "Top spender, biggest single expense, and average expense size are all broken out per group, so it's clear who's driving the total, beyond who currently owes what.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Personal totals roll up across groups", body: "The same breakdown exists at the personal level too, aggregating every group and every non-group expense into one picture of where your own money goes.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Check it inside the Insights tab", body: "The breakdown lives inside the existing group and account dashboards, not a separate analytics screen to learn or a spreadsheet to export first.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A trip group's spend this month, by category",
        total: "18,600.00",
        shares: [
          { name: "Food & Drink (takeout)", amount: "7,400.00" },
          { name: "Groceries", amount: "4,200.00" },
          { name: "Travel & Transport", amount: "7,000.00" },
        ],
      }}
      example={[
        <>
          A trip group's <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹18,600</span> balance
          screen only says who owes whom. The Insights tab shows that{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹7,400</span> in takeout quietly
          outpaced the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,200</span> spent
          on groceries this month, and that one person's spend was double everyone else's average.
        </>,
        <>
          None of it was configured. Every one of those category figures, from the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹7,000</span> in travel
          to the rest of the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹18,600</span> total,
          was already sitting in the expenses already logged, recomputed the moment each one landed.
        </>,
      ]}
      details={[
        { title: "Category breakdown", body: "Every expense is tagged against a short, deliberately simple category list, auto-suggested from the title and overridable by hand, so the breakdown stays meaningful without forcing a choice between dozens of near-duplicate options." },
        { title: "Spend-over-time trend", body: "A month-over-month percentage shows whether spending is climbing or easing off, computed directly from logged expenses rather than estimated after the fact." },
        { title: "Per-person totals", body: "Top spender, biggest single expense, and average expense size are broken out for each group, separate from the who-owes-whom balance list." },
        { title: "Day-of-week and currency breakdowns", body: "For groups that log across multiple days or currencies, the same breakdown splits by day of week and by currency, so a multi-currency trip's spending is still legible." },
      ]}
      related={[
        { label: "AI Insights", href: "/product/ai-insights", description: "A plain-language digest written on top of these same computed numbers." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "The decision-driving numbers for one group, kept separate from the analytical ones here." },
        { label: "Export & Reports", href: "/product/export-reports", description: "Take the same category and trend data out as a full workbook." },
      ]}
      faq={[
        { q: "Is this the same as AI Insights?", a: "No. Spending insights is the underlying breakdown itself, category totals, spend-over-time trends, and per-person totals, computed directly from the ledger. AI Insights is a separate, optional natural-language digest written on top of these same numbers on a weekly or monthly cadence." },
        { q: "Does the category breakdown need to be set up manually?", a: "No. Every expense gets a category auto-suggested from its title the moment it's added, with a manual override always available if the suggestion is wrong." },
        { q: "What categories exist?", a: "A short, deliberately simple list: Food & Drink, Groceries, Travel & Transport, Accommodation, Utilities, Entertainment, Shopping, Household & Maintenance, Health, Subscriptions, Gifts, and Other." },
        { q: "Do personal insights include expenses outside a formal group?", a: "Yes. A one-off shared expense with a friend, logged without creating a group, still feeds into the personal-level breakdown the same way a group expense does." },
        { q: "Why isn't the category breakdown on the main group dashboard?", a: "The dashboard is kept to decision-driving numbers, like the current balance and total outstanding. Descriptive numbers, like category breakdowns and spending trends, live in the Insights tab instead, so the two don't duplicate the same surface area." },
        { q: "Can I see spending broken down by currency?", a: "Yes. For a group that logs expenses in more than one currency, the breakdown separates totals by currency alongside the category and day-of-week views." },
        { q: "Does this cost anything to use?", a: "No. The breakdown is computed directly from the ledger as part of the core product; it isn't a paid or premium tier." },
        { q: "Can I export the breakdown instead of just viewing it?", a: "Yes. The same category totals and trend data feed into Export & Reports, so the breakdown can leave the app as a full workbook when that's more useful." },
      ]}
      ctaHeadline="See where it actually went."
      ctaDescription="Category breakdowns, trends, and top spenders, computed from the ledger you're already keeping."
    />
  );
}
