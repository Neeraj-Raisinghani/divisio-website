import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Expense Edit History",
  description: "Every change to an expense stays on the record, permanently. Nothing about a past edit is ever hidden or quietly removed.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/expense-edit-history" },
  openGraph: { images: ["/opengraph-image"], title: "Expense Edit History | Divisio", description: "A full, append-only history on every expense, visible to the whole group.", url: "https://divisio.neerajraisinghani.com/product/expense-edit-history" },
};

export default function ExpenseEditHistoryPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Expense edit <span style={{ color: "var(--brand)" }}>history</span>.</>}
      lead="Every change stays on the record. Nobody has to wonder what an amount used to be, or who changed it."
      problem={[
        "Most expense apps let anyone edit a shared cost, and most of them quietly overwrite the old number the moment someone does. That works fine until two people remember a different amount, and there's nothing left to check who's right, or whether the change was even reasonable in the first place.",
        "The fix isn't locking expenses down so nobody can fix a typo. It's keeping every version instead of throwing the old one away: the current amount, the amount before that, who changed it, and when, right on the expense itself, visible to everyone it affects.",
      ]}
      stepsIntro="Nothing about an edit happens off to the side. It shows up on the expense, in order, for everyone who was part of it."
      steps={[
        { n: "1", title: "An expense gets logged", body: "Whoever adds it becomes the first entry in that expense's history: the original amount, the split, and the date it was entered.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Anyone in the split can edit it", body: "Anyone included in that expense's split can fix a wrong amount or adjust who's in it, whether or not they added it.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "The old value is never erased", body: "An edit adds a new entry on top, old value next to the new one. The expense's history only ever grows, never gets rewritten.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Balances recalculate instantly", body: "The moment an edit is saved, every affected balance updates for the whole group, no separate step to reconcile it later.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "The whole group sees it inline", body: "History sits directly on the expense itself, not buried in a separate activity log somewhere else in the app.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Someone who left loses edit rights", body: "If a participant exits the group, they can no longer touch that expense going forward; everything they changed before stays exactly as recorded.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner expense, checked against its own edit history",
        total: "2,200.00",
        shares: [
          { name: "Kabir logged it at ₹1,800", amount: "1,800.00" },
          { name: "Meera corrected it to ₹2,200", amount: "2,200.00" },
        ],
      }}
      example={[
        <>
          Kabir logs dinner at <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,800</span>. Meera notices a
          missed item and corrects it to <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,200</span>. The
          old figure stays visible right next to the new one, nothing quietly overwritten.
        </>,
        <>
          Kabir, who isn't in the split anymore, checks the expense's history and sees exactly who turned{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,800</span> into{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,200</span>, and when,
          without a separate activity log to go dig through.
        </>,
      ]}
      details={[
        { title: "Append-only, always", body: "A past history entry can never be edited or deleted, only added to. That's what makes the record actually trustworthy." },
        { title: "Old value next to new", body: "An edit shows both numbers side by side rather than only the final one. No guessing what changed." },
        { title: "Scoped to participants", body: "Edit rights belong to anyone in that expense's split, neither the whole group nor only the original adder." },
        { title: "No separate log to check", body: "History lives right on the expense. Opening it is the only step, not a detour through a different screen." },
      ]}
      related={[
        { label: "Bills & Receipts", href: "/product/bills-receipts", description: "Attach the proof right on the expense, visible to everyone in the split." },
        { label: "Real-time Balances", href: "/product/real-time-balances", description: "Every edit here updates balances for the whole group instantly." },
        { label: "Equal Split", href: "/product/equal-split", description: "The same edit history applies no matter how the bill was divided." },
      ]}
      faq={[
        { q: "Can an old entry in the history be deleted?", a: "No. The history is append-only; a past entry can never be edited or removed, only added to by a new entry on top of it." },
        { q: "Who's allowed to edit an expense after it's logged?", a: "Anyone who was included in that expense's split, not only the person who originally added it." },
        { q: "What happens if someone leaves the group after editing an expense?", a: "Everything they changed before they left stays exactly as recorded. They just can't make any further edits to it going forward." },
        { q: "Does editing an expense notify anyone?", a: "Yes. Everyone in the split gets notified when an expense is edited, and the change also shows up directly on the expense itself, so nobody has to go dig for it separately." },
        { q: "Is the edit history visible to the whole group or just the people in the split?", a: "It's visible to everyone included in that expense's split, inline on the expense itself." },
        { q: "Can I see exactly what an amount used to be before an edit?", a: "Yes. Each history entry shows the old value next to the new one, rather than only the final number." },
        { q: "Does changing the split type count as an edit too?", a: "Yes. Changing the amount, the participants, or the split type all get recorded the same way, as a new entry in that expense's history." },
        { q: "Is there a limit to how many times an expense can be edited?", a: "No. An expense can be corrected as many times as needed; every correction just adds another entry to the history." },
        { q: "Does this work the same for non-group expenses?", a: "Yes. A non-group expense gets the same append-only history as one logged inside a group." },
      ]}
      ctaHeadline="Nothing changes silently."
      ctaDescription="Every edit stays on the record, old value and new, visible to everyone it affects."
    />
  );
}
