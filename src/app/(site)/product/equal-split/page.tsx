import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Equal Split",
  description: "Split a bill equally, down to the paise. No remainder dumped onto whoever added the expense.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/equal-split" },
  openGraph: { images: ["/opengraph-image"], title: "Equal Split | Divisio", description: "Every share shown at full fractional precision. No rounding tricks.", url: "https://divisio.neerajraisinghani.com/product/equal-split" },
};

export default function EqualSplitPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Equal <span style={{ color: "var(--brand)" }}>split</span>.</>}
      lead="Everyone pays the same amount. It's the default for most expenses, and the one most apps get subtly wrong."
      problem={[
        "Most expense apps round an uneven bill and hand the odd paise to whoever happened to add the expense, quietly making that person pay slightly more every time. It's rarely a lot of money on any single bill, but a flatmate group splitting rent and groceries for a year logs dozens of these, and if each one rounds the same way, one person ends up subsidizing the household without anyone deciding that on purpose.",
        "It also means two people looking at the same bill can see slightly different numbers, depending on who added the expense and which way the app happened to round. The fix isn't a bigger feature, it's just not cutting the corner in the first place: keep the exact fraction for every person, every time, and only round in the display, never in what's actually stored.",
      ]}
      stepsIntro="No setup, no formulas to get right. Add the bill, and Divisio handles the rest, from the first rupee to the last settle-up."
      steps={[
        { n: "1", title: "Add the expense", body: "Enter the total and who it's for. No categories to configure and no split type to set up in advance, Divisio defaults to equal the moment more than one person is on the bill.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Pick who's in", body: "Choose anyone already in the group, or add someone new on the spot by name, phone, or email; they're included in the split the instant they're tagged, account or no account yet.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Divide at full precision", body: "The total is divided evenly across every participant down to the smallest currency unit, so nothing gets rounded away and nobody quietly pays a little more than everyone else.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Balances update instantly", body: "The moment the expense is saved, everyone in the split sees the same updated numbers, no refreshing, no waiting for someone else to confirm what they owe.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Edit it later if needed", body: "Change the amount or who's included at any time; the split recalculates automatically, and the original numbers stay on record alongside the edit, visible to the whole group.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Settle up whenever", body: "Mark a payment as done once it's happened outside the app, UPI, cash, or a bank transfer, and the balance clears for everyone the moment it's recorded.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner, split 3 ways",
        total: "1,000.00",
        shares: [
          { name: "Meera", amount: "333.33" },
          { name: "Arjun", amount: "333.33" },
          { name: "Priya", amount: "333.34" },
        ],
      }}
      example={[
        <>
          ₹1,000 doesn&apos;t <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>divide evenly</span> by
          three. Divisio keeps the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>exact fraction</span>{" "}
          for each person instead of rounding everyone down to{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹333</span> and losing a
          paise, or rounding one person up and calling it fair.
        </>,
        <>
          Whoever gets the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>extra paise</span>{" "}
          rotates with the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>math</span>, not
          with who happened to add the expense.
        </>,
      ]}
      details={[
        { title: "Any group size", body: "Works the same whether it's two people splitting a cab or twenty splitting rent. No special setup, no per-person limit." },
        { title: "Full-precision math", body: "No remainder gets dumped on whoever added the expense; every share is exact. Rounding only ever happens in the display, never in what's stored." },
        { title: "Backfill past expenses", body: "Log a bill from last week the same way you'd log one from an hour ago. Useful for catching up after a trip or a busy month." },
        { title: "Visible edit history", body: "Every change stays on the expense, old and new amount, for the whole group. Nothing about a past edit is ever hidden or quietly removed." },
      ]}
      related={[
        { label: "Exact Amounts", href: "/product/exact-amounts", description: "Set exactly what each person owes, not an even share." },
        { label: "Percentage Split", href: "/product/percentage-split", description: "Split by share, not headcount, when contributions differ." },
        { label: "Itemized Split", href: "/product/itemized-split", description: "Pay only for what you actually ordered off the bill." },
      ]}
      faq={[
        { q: "What happens to the leftover paise?", a: "There isn't one. Each person's share is shown and stored at full fractional precision, so the total always adds up exactly." },
        { q: "Can I switch a split type after creating the expense?", a: "Yes. Editing an expense lets you change the split type, amount, or participants at any time; the full edit history stays visible." },
        { q: "Does everyone need to install Divisio to split a bill equally?", a: "No. Only the person creating the group needs an account. Everyone else can join through a link, see their share of the split, and view balances for free." },
        { q: "Can I change an equal split after it's already been saved?", a: "Yes. Changing the total or who's included re-runs the equal split across the same group and updates every share automatically; the original amount stays on record alongside the edit." },
        { q: "Can equal split handle bills in different currencies?", a: "Yes. Divisio supports multi-currency expenses, and the exchange rate locks in at the moment the expense is added, so settlement amounts don't drift later." },
        { q: "Can I log an equal split for a date in the past?", a: "Yes. An expense can be backdated the same way it's entered for right now, which is useful for catching up after a trip or a busy month." },
        { q: "Is equal split free to use?", a: "Yes. Only the group's creator needs an account to set it up; every other member joins by link and uses the split for free." },
        { q: "Can I split a bill equally with someone who doesn't have a Divisio account yet?", a: "Yes. Add them to the expense by name, phone, or email; their share is recorded immediately and they're emailed an invite to create an account. Nothing about the split waits on them signing up." },
        { q: "Does equal split reduce how many payments are needed to settle up?", a: "Yes. Equal split feeds into the same debt-simplification engine as every other split type, which nets everyone's balances and suggests the fewest payments needed to clear the group instead of everyone paying everyone back individually." },
      ]}
      ctaHeadline="Never round down again."
      ctaDescription="Every paise goes somewhere. Add a bill, split it equally, and let Divisio keep the exact fraction for everyone."
    />
  );
}
