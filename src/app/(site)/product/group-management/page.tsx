import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Group Management",
  description: "Create unlimited groups for trips, flats, and friend squads. Invite via link, full expense history, edit at any time.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/group-management" },
  openGraph: { images: ["/opengraph-image"], title: "Group Management | Divisio", description: "Unlimited groups, invite via link, full history. A group for every context.", url: "https://divisio.neerajraisinghani.com/product/group-management" },
};

export default function GroupManagementPage() {
  return (
    <ProductPageTemplate
      category="Organizing"
      title={<>Group <span style={{ color: "var(--brand)" }}>management</span>.</>}
      lead="A Goa trip, a flat, a college friend circle, a work lunch group. Each one gets its own space, its own history, and its own settlement state."
      problem={[
        "Shared expenses rarely belong to just one context. A flatmate might also be on a trip with some of the same people and in a separate work lunch group with none of them, and mixing those expenses together makes it impossible to tell what belongs where or who actually owes what in each one.",
        "A single running tally, or worse, a chat thread full of half-remembered IOUs, breaks down fast once more than one context is in play. Each group needs its own boundary: its own members, its own expense history, and its own balances that don't bleed into any other group.",
      ]}
      stepsIntro="Setting up a group takes a few seconds, and nothing about it requires every member to already have the app."
      steps={[
        { n: "1", title: "Create a group", body: "Name it for whatever it actually is, a trip, a flat, a team lunch, and it's ready immediately with no setup required.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Invite by link", body: "Share a group link. Anyone who opens it joins the group and can view balances right away, no account required to see what they owe.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Log expenses as they happen", body: "Every expense is recorded against that group alone, searchable later and never mixed with any other group's history.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Edit or manage members anytime", body: "Fix a mistaken expense, or add and remove members as the group changes, balances recalculate automatically either way.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Archive when it's done", body: "Once a trip or project wraps, archive the group. The full history stays intact and searchable, it just stops cluttering the active list.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Same person, same day, 3 separate groups",
        total: "3",
        currency: "",
        shares: [
          { name: "Flatmates", amount: "1" },
          { name: "Goa Trip 2025", amount: "1" },
          { name: "Work Lunch Club", amount: "1" },
        ],
      }}
      example={[
        <>
          The same person is a flatmate in 1 group, on a trip with 2 of those flatmates in a 2nd group, and in a
          separate work lunch group with neither in a <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3rd</span>.{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> groups,{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> separate balances, nothing bleeds into another.
        </>,
        <>
          Once the trip wraps, that <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>1</span> group
          gets archived. Its full expense history stays searchable, it just stops cluttering the active list alongside
          the other <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span>.
        </>,
      ]}
      details={[
        { title: "Unlimited groups", body: "Create as many groups as actually reflect your life, a trip, a flat, a team. There's no per-group limit." },
        { title: "Invite via link", body: "A single link adds a new member instantly. They can view the group and their balance without creating an account first." },
        { title: "Full expense history", body: "Every expense in a group stays logged, searchable, and editable. Nothing depends on anyone remembering a chat thread." },
        { title: "Edit at any time", body: "A wrong amount or a missed participant can be corrected on any expense, and balances update automatically for the whole group." },
        { title: "Member management", body: "Add or remove members as a group changes. Outstanding balances for anyone leaving are accounted for, not silently dropped." },
        { title: "Archive, don't delete", body: "Closing out a group keeps its full history in place for later reference, it just moves out of the active list." },
      ]}
      related={[
        { label: "Real-Time Balances", href: "/product/real-time-balances", description: "Every member sees the same updated balance the instant an expense is added." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "See every balance and expense for a group in one place." },
        { label: "Ghost Member Invites", href: "/product/ghost-member-invites", description: "Add someone to a split before they've created an account." },
      ]}
      faq={[
        { q: "Is there a limit to how many groups I can be part of?", a: "No. You can create or join as many groups as you need, with no per-group or total limit." },
        { q: "Does everyone in a group need a Divisio account?", a: "No. Only the person creating the group needs an account. Everyone else can join through a link and view the group, their balance, and the expense history for free." },
        { q: "What happens to a group's history after I archive it?", a: "Nothing is deleted. The full expense history and final balances stay accessible, archiving just removes it from the active group list." },
        { q: "Can I remove someone from a group who still owes money?", a: "Yes, but their outstanding balance stays on record rather than disappearing. It's visible to the group even after they're removed." },
        { q: "Can I rename a group or change who's in it later?", a: "Yes. A group's name and membership can both be changed at any time, and balances recalculate automatically when membership changes." },
      ]}
      ctaHeadline="Give every part of your life its own group."
      ctaDescription="Create a group in seconds, invite by link, and keep every context's expenses exactly where they belong."
    />
  );
}
