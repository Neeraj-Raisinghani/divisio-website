import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Expense Comments",
  description: "A comment thread on every expense, for asking what it was for, flagging a mistake, or raising a dispute before anyone edits anything.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/expense-comments" },
  openGraph: { images: ["/opengraph-image"], title: "Expense Comments | Divisio", description: "A place to ask or flag something on an expense, without it turning into a separate conversation elsewhere.", url: "https://divisio.neerajraisinghani.com/product/expense-comments" },
};

export default function ExpenseCommentsPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<>Expense <span style={{ color: "var(--brand)" }}>comments</span>.</>}
      lead="A question about what a charge was for shouldn't need its own group chat message that nobody can find again later."
      problem={[
        "Something about an expense is unclear often enough to matter: what the ₹1,200 \"Misc\" entry actually covered, whether a person was supposed to be included in a split, or whether a claimed payment ever actually arrived. Today that question gets asked in a group chat, days or weeks after the expense was logged, disconnected from the entry it's actually about, and the answer, if it comes, lives there too, not next to the number it explains.",
        "Expense comments puts that conversation where the expense already is. Anyone included in an expense's split can leave a comment on it, clarifying what it was for, questioning an amount, or flagging a payment that never arrived. It's a lightweight thread, not an approval workflow, there's no one who has to sign off before anything is resolved.",
      ]}
      stepsIntro="No separate thread to find, no app to switch to. The comment lives on the expense it's about."
      steps={[
        { n: "1", title: "Open the expense", body: "Any expense's detail view shows its full history, who added it, every edit, and now a comment thread, all in the same place instead of scattered across a chat.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Leave a comment", body: "Anyone included in that expense's split can add a comment, asking what a charge covered, questioning whether they were meant to be in the split, or just noting context for later.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Everyone in the split sees it", body: "A comment is visible to everyone included in that expense, so the clarification doesn't stay between two people while others keep wondering.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Flag it as disputed if needed", body: "If a comment is actually a disagreement, a mistaken amount, a wrongly included person, a repayment that never arrived, it can be marked as a flag, which adds a visible disputed marker without changing any numbers.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "The flag posts to the activity feed too", body: "A disputed expense doesn't just sit quietly on its own page, it also shows up in the group's shared activity feed, so the whole group knows it's contested rather than silently assuming it's correct.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Resolve it however makes sense", body: "A participant still active in the group can edit the expense directly to fix it, or the group can agree informally and adjust elsewhere. Nothing requires approval or an admin to step in.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: '"Misc" entry, split three ways, now in question',
        total: "1,200.00",
        shares: [
          { name: "Kabir", amount: "400.00" },
          { name: "Arjun", amount: "400.00" },
          { name: "Priya", amount: "400.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,200</span> "Misc" entry,
          split <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> ways at{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹400</span> each, confuses Priya.
          Instead of a side message in a group chat, a comment on the expense itself asks what it covered, and the answer
          lands right next to the number it explains.
        </>,
        <>
          If one of those <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> people's
          claimed <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹400</span> repayment
          never actually arrives, the same thread lets it be flagged, which adds a visible marker and an activity feed
          entry, no admin approval needed to resolve it.
        </>,
      ]}
      details={[
        { title: "Open to every participant", body: "Commenting isn't limited to whoever added the expense. Anyone included in its split can leave a comment, the same group that can see the expense in the first place." },
        { title: "A flag, not a dispute workflow", body: "Marking a comment as a flag adds a visible marker and an activity feed entry. It doesn't lock anything, require approval, or hand the decision to an admin." },
        { title: "Lives with the expense's own history", body: "Comments sit alongside the expense's full edit history, who added it and every subsequent change, so the context and the record are in one place." },
        { title: "Doesn't require an edit to use", body: "A comment can just be a clarification, nothing about the expense needs to be wrong for someone to leave one explaining what it was for." },
      ]}
      related={[
        { label: "Notifications & Activity Feed", href: "/product/notifications", description: "Where a flagged expense also shows up, visible to the whole group." },
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "The permanent record a comment thread sits alongside." },
        { label: "Record a Payment", href: "/product/record-a-payment", description: "The other place a dispute shows up, when a claimed repayment never arrived." },
      ]}
      faq={[
        { q: "Who can comment on an expense?", a: "Anyone included in that expense's split, regardless of who added it, but not the whole group by default if they weren't part of that specific expense." },
        { q: "Does Divisio get involved in resolving a dispute?", a: "No. Flagging an expense is a visibility tool, not a mediation process. Resolution happens socially, a corrected expense gets added, or the group agrees informally, with no approval workflow or admin arbitration." },
        { q: "What's the difference between a comment and a flag?", a: "A comment is just a clarification or a question. A flag is a comment marked as a dispute, which adds a visible marker on the expense and an entry in the group's activity feed so the whole group knows it's contested." },
        { q: "Does flagging an expense change its amount or split?", a: "No. Flagging only adds visibility. The numbers stay exactly as they were until someone with edit rights changes them directly." },
        { q: "Can I flag a payment as well as an expense?", a: "Yes. The same mechanism covers a disputed \"Record a Payment\" claim, so someone who never actually received a claimed repayment can flag it the same way." },
        { q: "Does a comment show up anywhere besides the expense itself?", a: "A regular comment stays on the expense. A flagged comment also posts to the group's shared activity feed, so it's visible even to members who aren't actively looking at that expense." },
        { q: "Can someone who left the group still comment on an expense they were part of?", a: "No. Leaving a group stops new actions on its expenses, consistent with how editing rights work after someone exits; everything from before they left stays untouched in the history." },
        { q: "Is there a limit to how many comments an expense can have?", a: "No. A thread can hold as many comments as the conversation needs, all of them staying attached to that expense permanently." },
      ]}
      ctaHeadline="Ask on the expense, not in a side chat."
      ctaDescription="Clarify, question, or flag a charge right where it lives, visible to everyone it actually involves."
    />
  );
}
