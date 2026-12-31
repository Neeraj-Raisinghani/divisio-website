import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Exact Amounts",
  description: "Set exactly what each person owes on a bill, down to the paise, instead of an even share or a percentage.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/exact-amounts" },
  openGraph: { images: ["/opengraph-image"], title: "Exact Amounts | Divisio", description: "Type the number each person actually owes. Divisio checks it adds up before it saves.", url: "https://divisio.neerajraisinghani.com/product/exact-amounts" },
};

export default function ExactAmountsPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Exact <span style={{ color: "var(--brand)" }}>amounts</span>.</>}
      lead="Some bills don't divide cleanly by headcount or by percentage. Type what each person actually owes, and Divisio makes sure it adds up."
      problem={[
        "Equal split assumes everyone owes the same amount, and percentage split assumes the group agreed on a ratio. Neither fits a bill where one person already paid cash for part of it, where a refund landed unevenly, or where a parent is covering a flat amount of a family dinner and the rest gets split among the kids. In those cases the only honest input is the actual number each person owes.",
        "Doing this by hand means someone typing numbers into a notes app, adding them up, and hoping the total matches the receipt. Off by a few rupees and the group either argues about where it went or quietly absorbs it. Divisio keeps that arithmetic in the open instead of trusting it to a side calculation nobody else can check.",
      ]}
      stepsIntro="Enter a number for each person. Divisio checks the total before it lets the expense save."
      steps={[
        { n: "1", title: "Add the expense and pick exact amounts", body: "Enter the total bill, then switch the split type from equal to exact amounts before assigning who's involved.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Type what each person owes", body: "Enter a specific figure for every participant, down to the paise. No formula, no ratio, just the number each person is actually on the hook for.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Divisio checks the total as you go", body: "The running sum of every entered amount is shown next to the bill total, so it's obvious at a glance whether the numbers match before saving anything.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Mismatches are rejected, not saved", body: "If the amounts don't sum to the total, the expense can't be recorded. An error points out the gap so it gets fixed before it enters anyone's balance.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Balances update once it checks out", body: "The moment the numbers add up and the expense saves, every participant's balance reflects the exact figures entered, visible to the whole group immediately.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Edit it later if the numbers change", body: "Adjust any person's amount after the fact; the same total check runs again, and the prior numbers stay on record alongside the edit.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Shared cab, paid partly in cash",
        total: "900.00",
        shares: [
          { name: "Dev", amount: "450.00" },
          { name: "Arjun", amount: "300.00" },
          { name: "Priya", amount: "150.00" },
        ],
      }}
      example={[
        <>
          Arjun already handed over <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹100 in cash</span> toward
          the cab before it was logged, and Priya&apos;s stop was shorter than everyone else&apos;s. An even{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span>-way split would
          ignore both of those facts. Instead, each person&apos;s{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>exact amount</span> is entered directly.
        </>,
        <>
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹450</span> +{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹300</span> +{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹150</span> comes to exactly{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹900</span>. If it hadn&apos;t,
          Divisio would have blocked the save until the numbers matched the bill.
        </>,
      ]}
      details={[
        { title: "Any group size", body: "Works whether it's two people splitting a cab fare or a dozen splitting a group dinner with uneven orders already settled in cash." },
        { title: "Hard total validation", body: "An exact-amount split that doesn't sum to the bill total can't be saved. The error shows exactly how far off the numbers are." },
        { title: "Backfill past expenses", body: "Log a bill from last week with the same exact-amount entry used for one from an hour ago." },
        { title: "Visible edit history", body: "Every change to an amount stays on the expense, old and new figures, for the whole group to see." },
      ]}
      related={[
        { label: "Equal Split", href: "/product/equal-split", description: "Divide a bill evenly when there's no reason to weight it differently." },
        { label: "Percentage Split", href: "/product/percentage-split", description: "Set a ratio instead of a fixed figure, for bills that scale with income or rent share." },
        { label: "Split By Shares", href: "/product/split-by-shares", description: "Weight a split by units instead of typing every figure by hand." },
      ]}
      faq={[
        { q: "What happens if the amounts I enter don't add up to the bill total?", a: "The expense can't be saved. An error shows the gap between the entered amounts and the bill total so it can be corrected before anything is recorded." },
        { q: "Can I leave one person's amount blank and let Divisio calculate it?", a: "No. Exact amounts means every participant's figure is entered directly. For a split where the app does the math, equal, percentage, or shares fits better." },
        { q: "Can I switch a split type after creating the expense?", a: "Yes. Editing an expense lets you change the split type, amount, or participants at any time, and the full edit history stays visible." },
        { q: "Does everyone need a Divisio account to be part of an exact-amount split?", a: "No. Only the person creating the group needs an account. Everyone else can join through a link and see their exact share for free." },
        { q: "Can exact amounts handle a bill in a different currency?", a: "Yes. Divisio supports multi-currency expenses, and the exchange rate locks in at the moment the expense is added." },
        { q: "Can I log an exact-amount split for a date in the past?", a: "Yes. An expense can be backdated the same way it's entered for right now." },
        { q: "Is there a limit to how many decimal places I can enter?", a: "No. Amounts are kept and checked at full paise-level precision, so a total like ₹900.00 across three people checks out exactly." },
        { q: "What if I accidentally round an amount and the total is off by a few paise?", a: "The validation treats that the same as any other mismatch. The error shows the exact difference, which is usually easy to trace to a rounded entry." },
        { q: "Does an exact-amount split still feed into debt simplification?", a: "Yes. Every split type, exact amounts included, feeds the same debt-simplification engine, which nets balances across the group and suggests the fewest payments needed to settle up." },
      ]}
      ctaHeadline="Type the number, not a guess."
      ctaDescription="Enter exactly what each person owes, and let Divisio confirm it against the bill before it ever touches a balance."
    />
  );
}
