import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Non-group Expenses",
  description: "Split a one-off cost with anyone, no group needed. Move it into a group later if it turns out to belong to one.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/non-group-expenses" },
  openGraph: { images: ["/opengraph-image"], title: "Non-group Expenses | Divisio", description: "A shared expense between people, without a group container.", url: "https://divisio.neerajraisinghani.com/product/non-group-expenses" },
};

export default function NonGroupExpensesPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<>Non-group <span style={{ color: "var(--brand)" }}>expenses</span>.</>}
      lead="A quick dinner, a one-off gift, a cab shared with someone you'll probably never split with again. Log it, split it, done."
      problem={[
        "Most apps force every expense through a group, even a single dinner split with a coworker you'll never log another bill with. Setting up a group for a cost that happens once means naming it, adding people to it, and leaving it sitting there afterward as dead weight in everyone's group list.",
        "A one-off split shouldn't need a permanent container built around it. The expense itself already has everything it needs, an amount, a split method, and a list of people, and that should be enough to log it and move on.",
      ]}
      stepsIntro="Split with anyone, any number of people, without creating a group first. If it turns out the expense belongs somewhere, move it into a group later without losing anything."
      steps={[
        { n: "1", title: "Log the expense without a group", body: "Pick non-group instead of choosing a group, enter the amount, and tag whoever it's shared with, the same way you would inside any group.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Add anyone, account or not", body: "Include an existing friend, or add someone new by name, phone, or email; the same ghost-member and email-invite flow applies whether or not a group exists.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Split it however it actually happened", body: "Equal, exact amounts, percent, or itemized, the full set of split methods works exactly the same without a group wrapped around it.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Balances show up where they belong", body: "Each person's share appears in your overall balance and in the friend ledger between you, right alongside anything you owe inside actual groups.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Move it into a group if it needs one", body: "Decide afterward that it really belongs to a trip or a flat, move it into an existing group or a brand-new one, and every participant is auto-added if they aren't already a member.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "The old entry stays as a breadcrumb", body: "The original non-group listing isn't deleted, it's marked Moved to [Group Name] with a link, so the history is never lost even though the live balance now lives in the group.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Cab split, no group created for it",
        total: "280.00",
        shares: [
          { name: "Dev", amount: "140.00" },
          { name: "Coworker", amount: "140.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹280</span> cab shared
          once with a coworker, <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹140</span> each,
          gets logged without creating a group for it. Amount, split, done, no leftover container sitting in anyone's
          group list afterward.
        </>,
        <>
          If that same <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹280</span> expense,
          split <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> ways,
          later turns out to belong to a work trip, it can simply move into a group, auto-adding anyone involved.
        </>,
      ]}
      details={[
        { title: "Full split methods, no group required", body: "Equal, exact, percent, and itemized splits all work the same whether or not the expense is inside a group." },
        { title: "Never auto-simplified", body: "A non-group expense can involve a different set of people every time, so there's no stable membership to simplify across. Raw amounts always show, exactly as entered." },
        { title: "Batch-move multiple expenses at once", body: "Multi-select several non-group expenses you added and move them together into one group; the destination gets everyone across all of them, rather than one expense's people alone." },
        { title: "Counted in your insights either way", body: "Non-group expenses feed into personal and friend-level insights alongside everything logged inside a group, so nothing you've split falls outside the picture." },
      ]}
      related={[
        { label: "Ghost-member Invites", href: "/product/ghost-member-invites", description: "Add someone to a split before they've even signed up." },
        { label: "Group Management", href: "/product/group-management", description: "Move a one-off expense into a real group whenever it needs one." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "See why group expenses simplify and non-group ones don't." },
      ]}
      faq={[
        { q: "Do I need to create a group just to split a one-off cost?", a: "No. Non-group expenses split with any number of people the same way group expenses do, without creating anything permanent first." },
        { q: "Can a non-group expense include more than two people?", a: "Yes. Any number of participants can be added, using the exact same tagging and split mechanics as a group expense." },
        { q: "Does debt simplification apply to non-group expenses?", a: "No, on purpose. Simplification needs a stable set of members across many expenses to be meaningful, and a non-group expense can involve a different mix of people each time, so raw amounts always show instead." },
        { q: "Can I move a non-group expense into a group later?", a: "Yes. It can be moved into an existing group or a brand-new one created on the spot, and every participant is automatically added to that group if they aren't already a member." },
        { q: "What happens to the old listing after a non-group expense is moved?", a: "It isn't deleted. It stays in the list marked as Moved to [Group Name] with a link to that group, so nothing about the history disappears." },
        { q: "Can several non-group expenses be moved into the same group at once?", a: "Yes. Multiple expenses you added can be selected together and moved in one action; the destination group includes everyone across all of them." },
        { q: "Who can move a non-group expense into a group?", a: "Only the person who originally added it, the same ownership rule that applies to editing any expense." },
        { q: "Do non-group expenses show up in AI Insights?", a: "Yes. They're included in personal and friend-level insights the same as anything logged inside a group." },
        { q: "Can I add someone who doesn't use Divisio yet to a non-group expense?", a: "Yes. Add them by name, phone, or email; their share is recorded immediately and they're emailed an invite to create an account whenever they're ready." },
      ]}
      ctaHeadline="Not every bill needs a group."
      ctaDescription="Split a one-off cost with anyone, right now. Fold it into a group later if it turns out to need one."
    />
  );
}
