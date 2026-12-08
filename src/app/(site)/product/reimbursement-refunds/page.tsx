import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Reimbursements & Refunds",
  description: "A merchant refund or an overcharge correction isn't a new expense and isn't a settle-up. Log it against the original bill instead.",
  alternates: { canonical: "https://divisio.in/product/reimbursement-refunds" },
  openGraph: { title: "Reimbursements & Refunds | Divisio", description: "Reverse part of a logged expense without touching the record of what actually happened.", url: "https://divisio.in/product/reimbursement-refunds" },
};

export default function ReimbursementRefundsPage() {
  return (
    <ProductPageTemplate
      category="Expenses"
      title={<>Reimbursements <span style={{ color: "var(--brand)" }}>& refunds</span>.</>}
      lead="A refund isn't a new expense, and it isn't someone paying someone back. It's the original bill, corrected."
      problem={[
        "Money sometimes comes back after an expense is already logged and split: a merchant refunds an overcharge, a hotel credits one night back, an airline reverses a cancellation fee. None of that is a new shared cost, and treating it like one means adding a second expense that has nothing to do with the group's actual spending, just to cancel part of the first.",
        "It's also not a settle-up between friends, because no one in the group paid anyone else back; the money came from outside the group entirely. Most apps have no third option, so people either leave the original expense wrong, log an awkward negative expense, or just handle it outside the app and let the group's numbers quietly stop matching reality.",
      ]}
      body={[
        "A reimbursement or refund is logged against the expense it corrects, not as a standalone entry. It reduces the original bill's total and recalculates every participant's share from the new amount, so the group's balances reflect what the group actually ended up paying.",
      ]}
      stepsIntro="Find the original expense, log what came back, and every share recalculates from the corrected total."
      steps={[
        { n: "1", title: "Open the original expense", body: "Find the bill the refund applies to, exactly as it was logged and split the first time.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Log the refund amount", body: "Enter how much came back, whether it's the full amount or a partial correction like one night off a hotel stay.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "The expense total is reduced", body: "The refund is recorded against the original bill, not as a second expense competing with it in the group's history.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Every share recalculates", body: "Each participant's portion is recomputed from the new, lower total, using the same split type the expense already had.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Both numbers stay on record", body: "The original amount and the refund both stay visible on the expense's history, so nobody has to guess what changed or why.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Balances update for the group", body: "Everyone in the split sees the corrected balance immediately, without a separate settle-up step for money that never left the group.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Hotel stay, split 3 ways, one night refunded",
        total: "4,500.00",
        shares: [
          { name: "You", amount: "1,500.00" },
          { name: "Arjun", amount: "1,500.00" },
          { name: "Priya", amount: "1,500.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3-night stay</span> was
          originally logged at <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹6,000</span>, split
          evenly three ways. The hotel refunds{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,500</span> for one night it
          couldn&apos;t honor.
        </>,
        <>
          That refund is logged against the same expense, bringing the total down to{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,500</span>, and every person&apos;s
          share recalculates to <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,500</span> instead
          of someone having to chase two friends for a refund that came from the hotel, not from them.
        </>,
      ]}
      details={[
        { title: "Tied to the original expense", body: "A refund is logged against the bill it corrects, never as a free-floating entry that has to be mentally matched back to the right expense later." },
        { title: "Full or partial", body: "Reverse the entire expense or just part of it, like one night off a multi-night stay, the same way a payment can be full or partial." },
        { title: "Recalculates every share", body: "Whatever split type the original expense used, equal, exact, percentage, or itemized, every participant's share is recomputed from the corrected total automatically." },
        { title: "Nothing about the original is hidden", body: "The original amount and the refund both stay visible on the expense's history, exactly as they happened, for everyone in the split." },
      ]}
      comparison={[
        { label: "A merchant refund arrives", manual: "Log a second expense or a negative entry to cancel part of the first", divisio: "Log the refund against the original bill directly" },
        { label: "Keeping the group's numbers accurate", manual: "Balances quietly drift from what actually happened", divisio: "Every share recalculates from the corrected total" },
        { label: "Tracking why a number changed", manual: "No link between the refund and the bill it corrects", divisio: "Both amounts stay on the same expense's history" },
      ]}
      related={[
        { label: "Record a Payment", href: "/product/record-a-payment", description: "A settle-up between people in the group, not money from outside it." },
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "Every change to an expense, refunds included, stays visible and permanent." },
        { label: "Equal Split", href: "/product/equal-split", description: "The split type a refunded expense recalculates against, if that's how it was logged." },
      ]}
      limitations={[
        "A reimbursement or refund only applies to an expense that's already been logged. There's no standalone \"refund\" entry disconnected from a specific bill.",
        "It doesn't move money. Like every balance in Divisio, the refund is a record of something that happened elsewhere, with the group's numbers updated to match.",
      ]}
      faq={[
        { q: "How is a refund different from settling up?", a: "Settling up is a payment between people already in the group. A refund comes from outside the group, like a merchant or a hotel, and corrects the original bill rather than clearing a balance between friends." },
        { q: "Can I refund only part of an expense?", a: "Yes. A refund can reduce an expense by any amount, partial or full, and every participant's share recalculates from whatever the new total is." },
        { q: "Does the original expense amount disappear once it's refunded?", a: "No. The original amount stays visible on the expense's history alongside the refund, so it's always clear what was logged first and what was corrected afterward." },
        { q: "Can a refund apply to a bill that's already been split and partly settled?", a: "Yes. The remaining balance recalculates from the corrected total, and anything already settled is left as it was, since that payment already happened." },
        { q: "What split types can a refund apply to?", a: "Any of them. Whatever split type the original expense used, equal, exact, percentage, itemized, or adjustment, every share recomputes from the new total using the same method." },
        { q: "Does Divisio process the actual refund from the merchant?", a: "No. Divisio never processes, holds, or transfers money. Logging a refund records that the money came back elsewhere and updates the group's numbers to match." },
        { q: "Is logging a refund free to do?", a: "Yes. It's part of the core expense-editing flow, available without a paid account, same as every other core feature." },
        { q: "Can I see who logged a refund and when?", a: "Yes. Like every edit to an expense, the refund stays on the expense's permanent, visible history, who logged it and when, for the whole group to see." },
      ]}
      ctaHeadline="Correct the bill, not the group."
      ctaDescription="Log a refund against the expense it belongs to, and let every share recalculate from what the group actually ended up paying."
    />
  );
}
