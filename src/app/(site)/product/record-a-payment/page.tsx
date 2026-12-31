import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Record a Payment",
  description: "Settle a balance fully in one tap, or record a partial payment and let Divisio recalculate exactly what's left.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/record-a-payment" },
  openGraph: { images: ["/opengraph-image"], title: "Record a Payment | Divisio", description: "Mark a balance paid in full, or record a partial payment. No wizard, no forced full settlement.", url: "https://divisio.neerajraisinghani.com/product/record-a-payment" },
};

export default function RecordAPaymentPage() {
  return (
    <ProductPageTemplate
      category="Settling"
      title={<>Record a <span style={{ color: "var(--brand)" }}>payment</span>.</>}
      lead="Settling a balance isn't all-or-nothing. Pay it in full, or chip away at it, and Divisio always knows exactly what's left."
      problem={[
        "Most expense apps treat settling up as a single, all-or-nothing action: either the whole balance clears, or nothing happens. Real repayments rarely work that way. Someone pays back half of what they owe this week and the rest next month, or settles one trip's worth of a running flatmate balance while leaving the rest open.",
        "Forcing a full settlement means people either overpay to clear the record, or just stop updating it at all, and the balance quietly drifts away from what's actually true. The fix is letting a payment be partial by default, and updating the real remaining balance the moment it's recorded.",
      ]}
      stepsIntro="One screen, two or three things to confirm, and it's done. No multi-step wizard between you and a cleared balance."
      steps={[
        { n: "1", title: "Tap settle on a balance", body: "Open any balance you owe or are owed, in a group or outside one, and tap settle. A single compact modal opens on top of what you were already looking at.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Amount defaults to the full balance", body: "The modal pre-fills the entire outstanding amount, combining group and non-group debts with that person into one number, ready to confirm as-is.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Edit it for a partial payment", body: "Change the amount to whatever actually changed hands. Divisio recalculates the remaining balance automatically, no separate adjustment needed.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Pick how it was paid", body: "Choose from whichever payment methods the other person has set up: a UPI QR code and ID with a copy button, bank details with a copy button, or mark it paid outside Divisio for cash or anything else.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Attach proof if you want to", body: "Add a screenshot of the payment as optional supporting evidence. It's never required: the record stands on its own either way.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Balance updates for everyone instantly", body: "The moment it's recorded, the new balance is visible to everyone involved, in the group history and in the person-to-person ledger.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Flatmate balance, partially settled by UPI",
        total: "4,200.00",
        shares: [
          { name: "Paid this week", amount: "2,000.00" },
          { name: "Still open", amount: "2,200.00" },
        ],
      }}
      example={[
        <>
          A flatmate owes <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,200</span> across
          rent and a few shared bills. They pay back <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,000</span> this
          week by UPI. The settle screen records exactly that, and the remaining{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,200</span> stays correctly open.
        </>,
        <>
          No wizard, no separate adjustment step. The{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,000</span> payment
          and the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,200</span> left
          open are both part of the same single number, recalculated the instant a partial payment lands.
        </>,
      ]}
      details={[
        { title: "Full or partial, your call", body: "Settle the whole amount in one tap, or record just what was actually paid. The remaining balance is always recalculated, never assumed to be zero." },
        { title: "Every payment method, one screen", body: "UPI, bank transfer, or a plain mark-as-paid for cash. The payer sees whatever the recipient has configured, with copy buttons for the details." },
        { title: "Self-reported, honestly", body: "Divisio never processes, holds, or transfers money. A payment is a record of something that already happened elsewhere, with optional proof attached." },
        { title: "Combined across group and non-group debt", body: "The default amount already nets together what you owe someone across every group and every one-off expense you share, all at once." },
      ]}
      related={[
        { label: "Settle Summary", href: "/product/settle-summary", description: "See the minimum transfers needed to clear a whole group at once." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The engine that decides who actually needs to pay whom." },
        { label: "Multi-Currency", href: "/product/multi-currency-support", description: "Balances combine cleanly even when expenses were logged in different currencies." },
      ]}
      faq={[
        { q: "Does Divisio actually move the money when I settle a balance?", a: "No. Divisio never processes, holds, or transfers money. Settling records that a payment already happened outside the app, by UPI, bank transfer, or cash, and clears the balance between the two people." },
        { q: "Can I pay back only part of what I owe?", a: "Yes. Edit the amount in the settle screen to whatever was actually paid, and Divisio recalculates the remaining balance instead of requiring the full amount to close it out." },
        { q: "What happens if I don't upload a payment screenshot?", a: "Nothing is blocked. The screenshot is always optional supporting evidence, and a payment with no screenshot is marked settled the same way, based on self-report." },
        { q: "How does the app know which payment methods to show me?", a: "It shows whichever methods the person you're paying has set up in their own account settings, such as a UPI ID and QR code or bank account details, each with a copy button next to it." },
        { q: "Does settling a balance count as verified by both people?", a: "No. Settling is self-reported by whoever records it, with optional proof attached. Divisio doesn't require a second confirmation from the other person before the balance updates." },
        { q: "What amount does the settle screen start with?", a: "The full outstanding balance with that person, combining everything owed across every group and non-group expense you share with them into one number." },
        { q: "Can I record a payment for a debt that spans multiple groups?", a: "Yes. The default amount already combines group and non-group debts with that person into one total, so one settlement can clear the full relationship at once." },
        { q: "Is recording a payment free to do?", a: "Yes. Recording a payment, like every core feature, doesn't require a paid account. Only the person creating a group needs an account at all." },
        { q: "Can I see a history of past payments?", a: "Yes. Every recorded payment stays visible in the group's history and in the friend ledger between the two people, exactly as it was entered." },
      ]}
      ctaHeadline="Settle in a couple of taps."
      ctaDescription="Mark a balance fully paid in one tap, or record a partial payment. Divisio recalculates exactly what's left, no multi-step wizard required."
    />
  );
}
