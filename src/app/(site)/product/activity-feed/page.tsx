import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Activity Feed",
  description: "A chronological log of everything that's happened in a group, every expense added, edited, or paid back, visible to every active member.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/activity-feed" },
  openGraph: { images: ["/opengraph-image"], title: "Activity Feed | Divisio", description: "The group's own history, in order, without needing to reconstruct it from memory.", url: "https://divisio.neerajraisinghani.com/product/activity-feed" },
};

export default function ActivityFeedPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<>Activity <span style={{ color: "var(--brand)" }}>feed</span>.</>}
      lead="Not an alert for one event, the whole timeline: every expense, every edit, every payment, every join, laid out chronologically for the group."
      problem={[
        "A notification tells you about the one thing that just happened. It doesn't tell you what happened last Tuesday, or whether that ₹2,000 payment someone mentioned actually got recorded, or whether an expense from the trip got edited after the fact. Reconstructing that picture from memory, or from a group chat scattered with unrelated messages, is exactly the kind of thing nobody actually does, so the group's shared history quietly stays nowhere.",
        "The activity feed is that history, kept automatically. Every expense logged, every edit made, every payment recorded, and every member joining writes an entry, in order, visible to the whole group. It isn't a notification you dismiss and forget, it's a permanent, scrollable record of exactly what happened to the group's shared balances and why.",
      ]}
      stepsIntro="Nothing to turn on. The feed writes itself from actions already happening in the group."
      steps={[
        { n: "1", title: "An expense gets logged", body: "The moment anyone adds an expense, an entry writes into the feed, visible to the whole group rather than only the people on either side of it.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "An edit writes its own entry", body: "Changing an expense's amount, split, or participants doesn't just update the record quietly, it logs a new feed entry too, so a changed balance is always traceable to the edit that caused it.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "A payment shows up the same way", body: "Settling a balance, fully or partially, posts to the feed exactly like a new expense does, so a quiet repayment is never invisible to the rest of the group.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "A new member joining logs too", body: "When someone joins the group, that's its own feed entry, so the group's membership history is part of the same timeline as its balances.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Scroll back as far as the group goes", body: "The feed isn't limited to recent activity, it's the group's full chronological record, from the first expense logged to whatever happened an hour ago.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Scoped to active members", body: "Only members currently active in the group see new entries land. Leaving stops new entries from appearing, while everything from before stays untouched in personal history.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner expense, logged then quietly edited",
        total: "2,400.00",
        shares: [
          { name: "Original amount logged", amount: "2,000.00" },
          { name: "Corrected to", amount: "2,400.00" },
        ],
      }}
      example={[
        <>
          A group's balance looks off compared to last week. Instead of asking around, scrolling the feed shows
          exactly what changed: Tuesday's dinner edited from <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,000</span> to{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,400</span>, and a payment Rahul recorded on Thursday.
        </>,
        <>
          Both of those <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> entries
          sit in the same chronological timeline as every one of the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span> event types, every
          expense and every join, so the group never has to reconstruct what happened from memory or a scattered chat
          thread.
        </>,
      ]}
      details={[
        { title: "Four event types, one timeline", body: "Expenses added, expenses edited, payments recorded, and members joining all write into the same chronological feed, instead of being scattered across separate screens." },
        { title: "Whole-group visibility", body: "Every active member sees the same feed, not a version filtered down to just the people involved in each individual entry." },
        { title: "A permanent record, not a dismissible alert", body: "Unlike a notification you clear and forget, the feed stays scrollable indefinitely, the group's actual history rather than a momentary ping." },
        { title: "Disputed expenses show up here too", body: "If an expense gets flagged, that shows as its own feed entry as well, so a contested charge is visible in the group's timeline instead of only on the expense itself." },
      ]}
      related={[
        { label: "Notifications & Activity Feed", href: "/product/notifications", description: "The push and email alerts for a new event; this page covers the feed those alerts write into." },
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "The detailed history embedded on a single expense, separate from the group-wide feed." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "The group's most recent activity, shown at a glance alongside its current balance." },
      ]}
      faq={[
        { q: "How is this different from Notifications?", a: "Notifications are the alert, delivered by email or in-app, telling you something just happened. The activity feed is the underlying chronological record those alerts write into: the full, scrollable history of everything a group has done, rather than only the most recent ping. The two work together, but this page is about the feed itself, not the delivery of alerts about it." },
        { q: "What shows up in the activity feed?", a: "Four kinds of events: an expense being added, an expense being edited, a payment being recorded, and a member joining the group. All four appear in the same chronological timeline." },
        { q: "Can I see the whole history, or just recent activity?", a: "The whole history. The feed isn't trimmed to a recent window, it's the group's complete chronological record from its first expense onward." },
        { q: "Is the feed visible to everyone, or just the people involved in each entry?", a: "Visible to every currently active member of the group, regardless of whether they were personally involved in a given expense or payment." },
        { q: "What happens to the feed if I leave a group?", a: "New entries stop appearing for you the moment you leave. Everything from before you left stays exactly as it was in your own history; it just doesn't keep growing after you've gone." },
        { q: "Does a disputed or flagged expense show up in the feed?", a: "Yes. A flag on an expense posts its own entry into the activity feed, so the whole group sees it's contested, rather than only whoever happens to open that specific expense." },
        { q: "Do non-group expenses appear in an activity feed?", a: "No. A non-group expense notifies its participants directly, but it isn't tied to a group-wide feed since there's no fixed group membership for it to post into." },
        { q: "Can I filter the feed down to just payments, or just one person's activity?", a: "Not currently. The feed is a single chronological timeline of everything that's happened; narrowing it to a filtered view is a reasonable future extension, not something it does today." },
      ]}
      ctaHeadline="The group's history, kept automatically."
      ctaDescription="Every expense, edit, payment, and join, in order, visible to everyone still in the group."
    />
  );
}
