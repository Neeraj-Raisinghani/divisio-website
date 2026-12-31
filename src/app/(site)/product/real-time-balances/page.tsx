import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Real-time Balances",
  description: "Add an expense and every group member sees their balance update instantly. No refresh needed.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/real-time-balances" },
  openGraph: { images: ["/opengraph-image"], title: "Real-time Balances | Divisio", description: "Live balance updates the moment an expense is added.", url: "https://divisio.neerajraisinghani.com/product/real-time-balances" },
};

export default function RealTimeBalancesPage() {
  return (
    <ProductPageTemplate
      category="Tracking"
      title={<>Real-time <span style={{ color: "var(--brand)" }}>balances</span>.</>}
      lead="The moment someone logs an expense, every member's balance updates. No refreshing, no syncing, no one working off an old screenshot."
      problem={[
        "A balance that's out of date is worse than no balance at all, because it looks authoritative. Someone checks their phone, sees a number, and plans around it, not realizing a roommate added an expense twenty minutes ago that already changed what they owe.",
        "Apps that rely on a manual refresh or a periodic sync create exactly that gap. Divisio is built so balances update the instant an expense is added, edited, or settled, for every member in the group at the same time, so there's never a version of the truth that's a few minutes stale.",
      ]}
      stepsIntro="Balances aren't recalculated on a schedule. They update the moment something changes, for every member watching at once."
      steps={[
        { n: "1", title: "An expense is added", body: "Any member logs a bill, who paid, how much, and who it's split between.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Balances recalculate immediately", body: "Divisio updates every affected member's balance the instant the expense is saved, not on the next refresh.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Every member's screen updates", body: "Whoever has the group open sees the new numbers appear live, without reloading the page or the app.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "One source of truth", body: "There's no local copy to fall out of sync. Every member is always looking at the same balance at the same moment.", color: "var(--brand)", bg: "var(--brand-dim)" },
      ]}
      exampleHeading="Live balances, Goa Trip 2025"
      receipt={{
        billLabel: "Group balances after the latest expense",
        total: "6,780.00",
        shares: [
          { name: "Meera (owed)", amount: "2,150.00" },
          { name: "Arjun (owed)", amount: "1,400.00" },
          { name: "Priya (owes)", amount: "640.00" },
          { name: "Rohan (owes)", amount: "950.00" },
          { name: "Sneha (owes)", amount: "600.00" },
          { name: "Dev (owed)", amount: "1,040.00" },
        ],
      }}
      example={[
        <>
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>6</span> people on a trip
          splitting <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹6,780</span>,
          each with a different balance, positive for whoever&apos;s owed money, negative for whoever owes. The instant
          any one of them logs a new expense, the other <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>5</span> members&apos;
          screens <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>update on their own</span>,
          nobody has to ask what changed.
        </>,
      ]}
      details={[
        { title: "Updates without a refresh", body: "Balances change live as expenses are added, there's nothing to pull down or reload to see the current numbers." },
        { title: "Same numbers for everyone", body: "Every member of a group is looking at an identical, current balance, not a cached copy from whenever they last opened the app." },
        { title: "No waiting on a sync", body: "There's no background job or delay between an expense being saved and balances reflecting it." },
        { title: "Built for groups in motion", body: "Works the same whether expenses are being added once a day or several times an hour during an active trip." },
      ]}
      related={[
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "See every balance and expense for a group in one place." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The fewest payments needed to clear every balance in a group." },
        { label: "Activity Feed", href: "/product/activity-feed", description: "A live log of every expense, edit, and payment in a group." },
      ]}
      faq={[
        { q: "Do I need to refresh the app to see an updated balance?", a: "No. Balances update on their own the instant an expense is added, edited, or settled, for every member viewing the group." },
        { q: "Can two people see different balances for the same group?", a: "No. Every member sees the same balance at the same time, there's no per-device or cached version that can drift out of sync." },
        { q: "Does this work if I'm offline when someone else adds an expense?", a: "The balance updates for members who are online at the time. Reopening the app afterward shows the current, correct balance." },
        { q: "Is there a delay between adding an expense and balances updating?", a: "No meaningful delay. Balances reflect a new expense as soon as it's saved." },
      ]}
      ctaHeadline="Stop checking a number that might already be wrong."
      ctaDescription="Add an expense and watch every balance in the group update at once, for everyone, at the same time."
    />
  );
}
