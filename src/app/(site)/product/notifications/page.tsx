import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Notifications & Activity Feed",
  description: "Get notified both ways, when an expense is added and when it's paid back, visible to the whole group as a live activity feed.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/notifications" },
  openGraph: { images: ["/opengraph-image"], title: "Notifications & Activity Feed | Divisio", description: "A shared activity feed and two-way notifications, so a balance change is never silent.", url: "https://divisio.neerajraisinghani.com/product/notifications" },
};

export default function NotificationsPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<><span style={{ color: "var(--brand)" }}>Notifications</span>.</>}
      lead="Every expense logged and every payment made shows up for the whole group, not only the two people involved."
      problem={[
        "A group chat only tells you about a new expense if someone remembers to type it out, and a payment made outside the app often goes completely unmentioned. Balances quietly drift out of sync with what people actually believe they owe, and there's no shared record either person can point back to later.",
        "Keeping everyone honestly up to date shouldn't depend on someone typing a message. The moment an expense is logged or a payment is recorded, it should show up for the whole group automatically, the same lightweight acknowledgment a WhatsApp group gives for free.",
      ]}
      stepsIntro="Two notification triggers, one shared feed. Nobody has to ask what happened while they weren't looking."
      steps={[
        { n: "1", title: "An expense gets logged", body: "The moment anyone adds an expense, whoever's in the split is notified, no need for a group message announcing it separately.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "It posts to the activity feed", body: "The same event writes into the group's shared activity feed, visible to every active member rather than only the two people on either side of it.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "A payment happens the same way", body: "Settling a balance notifies people too, the same acknowledgment loop as logging an expense, so a quiet repayment isn't invisible either.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Delivered where you'll see it", body: "Notifications arrive by email and inside an in-app panel, so you don't need the tab open the moment something happens to find out later.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "The feed stays scoped to active members", body: "Only members currently active in the group see new entries, keeping the feed relevant to whoever's actually still part of it.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Leaving stops new notifications", body: "The moment someone exits a group, new notifications for it stop immediately, while everything from before they left stays untouched in their history.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner split, settled a week later",
        total: "1,800.00",
        shares: [
          { name: "Expense logged, notification sent", amount: "1,800.00" },
          { name: "Repayment settled, notification sent", amount: "1,800.00" },
        ],
      }}
      example={[
        <>
          A friend settles their <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,800</span> share
          of last week's dinner outside the app, a bank transfer, nothing typed. The moment it's recorded in Divisio,
          all <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> directions,
          logged and repaid, show in the activity feed and the whole group gets notified.
        </>,
        <>
          Nobody has to send a message announcing it happened. The same acknowledgment fires both times, once
          when the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,800</span> expense
          was logged and again when all <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,800</span> of
          it was repaid, delivered by email and an in-app panel either way.
        </>,
      ]}
      details={[
        { title: "Two-way notifications", body: "Notified when an expense is added, and notified again when a repayment happens. Neither direction is quieter than the other." },
        { title: "A shared activity feed", body: "Every expense and payment posts to the whole group's feed, visible to every active member, not a private pair-to-pair message." },
        { title: "Email plus in-app panel", body: "Delivered both ways, so something doesn't get missed just because a browser tab wasn't open when it happened." },
        { title: "Scoped to active members", body: "Someone who's exited a group stops receiving its notifications immediately, while their history before leaving stays exactly as it was." },
      ]}
      related={[
        { label: "Real-time Balances", href: "/product/real-time-balances", description: "Balances update the instant an expense is logged, for everyone in the group." },
        { label: "Record a Payment", href: "/product/record-a-payment", description: "Settle a balance fully or partially, and the group sees it happen." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "A group's most recent activity, shown at a glance." },
      ]}
      faq={[
        { q: "Do I get notified when someone pays me back, or only when a new expense is added?", a: "Both. Notifications fire both ways, when a new expense is logged and when a repayment is recorded, so neither direction goes unnoticed." },
        { q: "Can the whole group see when someone settles a debt?", a: "Yes. Settling posts to the group's shared activity feed, visible to every active member, even if only two people were involved in that specific payment." },
        { q: "How are notifications delivered?", a: "By email and through an in-app notification panel, so something doesn't depend on a browser tab being open at the exact moment it happens." },
        { q: "What happens to notifications if I leave a group?", a: "They stop immediately for that group. Everything from before you left stays exactly as it was in your history, it just doesn't keep notifying you afterward." },
        { q: "Is the activity feed private between two people, or visible to everyone?", a: "Visible to the whole group's currently active members, not restricted pair to pair. That's what makes it work as a shared, social check on the group's balances." },
        { q: "Do non-group expenses show up in notifications too?", a: "Yes. A non-group expense notifies its participants the same way a group expense does, it just isn't tied to a group-wide activity feed since there's no fixed group membership to show it to." },
        { q: "Will I get notified about a recurring expense every time it fires?", a: "Yes. Each occurrence logs and notifies the same way a one-off expense would, so a recurring charge never silently reappears unnoticed." },
        { q: "Can I turn off notifications entirely?", a: "The feed and email notifications are part of how the group stays in sync, but reminder-specific nudges, like a settle-up reminder, can be turned off individually." },
        { q: "Does an edited expense trigger a new notification?", a: "Yes. Every edit posts into that expense's own visible history and the group's activity feed, so a balance change from an edit is never silent either." },
      ]}
      ctaHeadline="Stop asking what happened."
      ctaDescription="Every expense and every payment shows up for the group automatically, no one has to announce it."
    />
  );
}
