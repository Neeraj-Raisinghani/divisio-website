import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Group Dashboard",
  description: "Five stats, each one answering whether you need to act right now. Nothing on the dashboard is there just to look busy.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/group-dashboard" },
  openGraph: { images: ["/opengraph-image"], title: "Group Dashboard | Divisio", description: "Every group's top stats shown at a glance, filtered down to what's actually actionable.", url: "https://divisio.neerajraisinghani.com/product/group-dashboard" },
};

export default function GroupDashboardPage() {
  return (
    <ProductPageTemplate
      category="Balances"
      title={<>Group <span style={{ color: "var(--brand)" }}>dashboard</span>.</>}
      lead="Open any group and see exactly where it stands, nothing buried, nothing you have to go dig for."
      problem={[
        "A lot of dashboards fill the screen with every stat they can compute, top spender, category breakdown, spending trend, day-of-week patterns, because more numbers feel like more value. Most of it answers questions nobody actually has the moment they open a group.",
        "The real question, every time, is simpler: do I need to act right now? Everything on the Group Dashboard exists to answer exactly that, and nothing else is forced onto the same screen just because it was easy to compute.",
      ]}
      stepsIntro="Open a group and the dashboard answers five questions, immediately, without digging through tabs to find them."
      steps={[
        { n: "1", title: "Your current balance in this group", body: "The single highest-signal number on the whole dashboard: what you owe or are owed in this group, right now, front and center.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Total pending for the group", body: "The same question at the group level instead of just yours, so anyone can see how much is still outstanding across everyone.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "A filtered who-owes-whom list", body: "Only the relationships with a non-zero balance show up, not a full matrix of every member against every other member.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Total spent, all-time", body: "Scale and context for the group: how much has actually moved through it since it started.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Most recent activity", body: "A quick signal for a group that's gone quiet, so a stale group doesn't sit forgotten without anyone noticing.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Everything else lives in Insights instead", body: "Top spender, category breakdown, and trend percentages are genuinely useful, just not decision-driving, so they're a tab away rather than competing for space here.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A ten-person trip, filtered to who you actually owe",
        total: "2,990.00",
        shares: [
          { name: "Arjun", amount: "1,200.00" },
          { name: "Priya", amount: "850.00" },
          { name: "Dev", amount: "940.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>10</span>-person trip
          group, owing <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,990</span> in
          total, only has <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> people
          you actually owe money to. The dashboard shows just those 3 relationships, not a full matrix against all 9
          other members.
        </>,
        <>
          A quiet flat-sharing group that hasn't logged anything in{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> weeks shows its
          last activity right there, an obvious signal instead of a group that's silently gone stale.
        </>,
      ]}
      details={[
        { title: "Filtered, not a full matrix", body: "In a ten-person group, if you only owe three of the other nine, only those three relationships show up for you, nothing else." },
        { title: "Scoped to one group at a time", body: "Each group's dashboard reflects only that group's own numbers, so one busy trip doesn't crowd out a quiet flat-sharing group's view." },
        { title: "A stale-group signal, built in", body: "Most recent activity surfaces quietly, so a group that's gone dormant is obvious at a glance instead of discovered by accident." },
        { title: "Deeper analysis stays a tab away", body: "Category breakdowns, spending trends, and member-level stats live in AI Insights, so the dashboard never ends up duplicating what another tab already shows better." },
      ]}
      related={[
        { label: "Real-time Balances", href: "/product/real-time-balances", description: "Every number on the dashboard updates the instant an expense is logged." },
        { label: "Settle Summary", href: "/product/settle-summary", description: "The filtered balance list, taken further into an actual settle-up screen." },
        { label: "Group Management", href: "/product/group-management", description: "Every group gets its own dashboard, history, and member list." },
      ]}
      faq={[
        { q: "Why doesn't the Group Dashboard show every stat it could compute?", a: "Each stat earns its place by answering whether you need to act right now. Descriptive stats that don't drive a decision live in AI Insights instead, so the dashboard stays fast to read." },
        { q: "Does the who-owes-whom list show every member against every other member?", a: "No. Only relationships with a non-zero balance appear. In a large group, that's usually a small fraction of the full possible matrix." },
        { q: "How current are the numbers on the dashboard?", a: "They update the moment an expense is logged, the same real-time delivery used across balances everywhere else in Divisio." },
        { q: "Where do I see things like top spender or category breakdown?", a: "In AI Insights, not the Dashboard. They're genuinely useful but descriptive rather than decision-driving, so they're kept on a separate tab." },
        { q: "What does most recent activity actually tell me?", a: "Roughly how long it's been since anything happened in the group, a quick way to spot one that's gone quiet without anyone noticing." },
        { q: "Does total spent include expenses that have already been settled?", a: "Yes. It's an all-time figure covering everything ever logged in the group, settled or not, for scale and context." },
        { q: "Can I see this dashboard for a non-group expense?", a: "No, the Group Dashboard is specific to groups. Non-group expenses still show up in your overall balance and in AI Insights, just not on a per-group dashboard." },
        { q: "Is the dashboard the same for every member of a group?", a: "The shared stats, like total spent and the who-owes-whom list, are the same for everyone. Your current balance is personalized to whoever's viewing it." },
        { q: "Is viewing the Group Dashboard free for everyone in the group?", a: "Yes. Only the person creating the group needs an account; every other member joins by link and sees the dashboard for free." },
      ]}
      ctaHeadline="See where a group actually stands."
      ctaDescription="Five numbers, each one answering whether something needs your attention right now."
    />
  );
}
