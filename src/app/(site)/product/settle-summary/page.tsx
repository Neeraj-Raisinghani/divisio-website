import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Settle Summary",
  description: "One screen showing exactly who pays whom to clear all group debts. Share directly to WhatsApp in one tap.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/settle-summary" },
  openGraph: { images: ["/opengraph-image"], title: "Settle Summary | Divisio", description: "One screen. Everyone knows exactly what to do. Share to WhatsApp instantly.", url: "https://divisio.neerajraisinghani.com/product/settle-summary" },
};

export default function SettleSummaryPage() {
  return (
    <ProductPageTemplate
      category="Settling up"
      title={<>Settle <span style={{ color: "var(--brand)" }}>summary</span>.</>}
      lead="One screen showing the minimum transfers needed to clear every debt in a group. No ambiguity, no math, no one wondering if they've covered their share."
      problem={[
        "A group with six people and a month of shared expenses doesn't actually need twenty separate payments to clear up. Most of those debts cancel each other out, A owes B who owes C who owes A, and nobody needs to touch money more than once if the group works out the net picture first.",
        "The trouble is that working out the net picture by hand is exactly the kind of math nobody wants to do at the end of a trip. People default to paying back whoever they remember owing, in whatever order feels natural, which usually means more transfers than necessary and at least one person left chasing a payment that should've already happened.",
      ]}
      stepsIntro="The group's balances feed straight into one summary screen. Nobody has to ask who owes what, it's already worked out."
      steps={[
        { n: "1", title: "Expenses get logged as usual", body: "Every bill added to the group updates each member's running balance in real time, no extra step required.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Divisio nets the balances", body: "The same debt-simplification engine behind every group collapses the web of individual debts into the fewest transfers that clear them all.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Open the settle summary", body: "One screen lists exactly who pays whom and how much, filtered to only the relationships that actually carry a balance.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Share it to the group", body: "Send the summary straight to the group's WhatsApp thread, or copy a link, so everyone sees the same numbers without opening the app.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Mark transfers as paid", body: "Once a transfer happens outside the app, mark it settled and the summary updates for everyone immediately.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A six-person Goa trip, nine debts netted into three transfers",
        total: "2,950.00",
        shares: [
          { name: "Arjun pays Meera", amount: "1,400.00" },
          { name: "Rohan pays Priya", amount: "950.00" },
          { name: "Dev pays Sneha", amount: "600.00" },
        ],
      }}
      example={[
        <>
          A six-person Goa trip logs a month of shared expenses totalling{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹27,900</span>. Paid
          individually, that could mean a dozen or more separate transfers between different pairs of people.
        </>,
        <>
          Divisio&apos;s settle summary nets all of it down to{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>three transfers</span>:
          Arjun pays Meera <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,400</span>,
          Rohan pays Priya <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹950</span>,
          and Dev pays Sneha <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹600</span>. Once those three happen, the whole
          group is at ₹0.
        </>,
      ]}
      details={[
        { title: "Minimum transfers, always", body: "The summary is built on the same debt-simplification engine that runs across the whole group, so it's always the fewest payments needed rather than a plain list of raw debts." },
        { title: "Only the balances that matter", body: "The screen shows only the relationships with a non-zero amount. In a ten-person group, nobody has to scan through nine rows to find the one that applies to them." },
        { title: "Share to WhatsApp in one tap", body: "Send the summary straight into the group's existing chat thread instead of describing it from memory or screenshotting a spreadsheet." },
        { title: "Copy a link instead", body: "Prefer not to use WhatsApp, copy a link to the summary and send it however the group already communicates." },
      ]}
      related={[
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The engine that works out the minimum payments behind every summary." },
        { label: "Payment Reminders", href: "/product/payment-reminders", description: "A nudge for whoever hasn't settled their part of the summary yet." },
        { label: "Export & Reports", href: "/product/export-reports", description: "Take the group's whole financial picture out as one spreadsheet." },
      ]}
      faq={[
        { q: "Does the settle summary update automatically?", a: "Yes. Every new expense or payment recalculates the summary instantly, so it never shows stale numbers." },
        { q: "Does everyone in the group need to open Divisio to see the summary?", a: "No. The summary can be shared as a WhatsApp message or a link, so anyone in the group thread sees the same numbers without opening the app." },
        { q: "What happens once a listed transfer is paid?", a: "Mark it settled from the summary or the group's balance screen, and it's removed from the list for everyone the moment it's recorded." },
        { q: "Why does the summary only show three transfers when more people owe money?", a: "Divisio nets the whole group's debts first, so the summary shows the minimum number of payments needed to clear every balance, not every individual debt that exists on paper." },
        { q: "Can I turn off the simplified summary and see raw balances instead?", a: "Yes. Each group has a debt-simplification toggle, switching it off shows the raw, un-simplified amounts between members instead of the minimum-transfer recommendation." },
        { q: "Does the settle summary work for groups with people who haven't joined Divisio yet?", a: "Yes. Anyone added to an expense is included in the summary immediately, account or no account yet." },
      ]}
      ctaHeadline="Stop counting who owes who."
      ctaDescription="Let Divisio net the group's balances and hand everyone one screen that says exactly what to do next."
    />
  );
}
