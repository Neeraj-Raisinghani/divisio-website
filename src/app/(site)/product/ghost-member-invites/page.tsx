import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Ghost-member Invites",
  description: "Add a friend to a split before they've signed up. Their share is recorded immediately and they're emailed an invite to claim it.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/ghost-member-invites" },
  openGraph: { images: ["/opengraph-image"], title: "Ghost-member Invites | Divisio", description: "Nobody has to install anything before you can split a bill with them.", url: "https://divisio.neerajraisinghani.com/product/ghost-member-invites" },
};

export default function GhostMemberInvitesPage() {
  return (
    <ProductPageTemplate
      category="Groups"
      title={<>Ghost member <span style={{ color: "var(--brand)" }}>invites</span>.</>}
      lead="Add a friend to an expense the moment the bill happens. Their account can come later, their share doesn't wait for it."
      problem={[
        "Most splitting apps make everyone install the app and create an account before a single bill can be split fairly, which means the person adding the expense either fronts the whole thing themselves or sends an awkward message asking everyone to sign up first, just so the math can start.",
        "That's backwards. The expense already happened, the amount is already known, and everyone's share is already decided the moment the bill is split, whether or not a particular person has gotten around to downloading anything yet. The account should be able to catch up to the expense, not the other way around.",
      ]}
      stepsIntro="Add anyone to a split by name, phone, or email, account or not. Divisio tracks their share from that first expense and invites them to claim it whenever they're ready."
      steps={[
        { n: "1", title: "Add them to the expense", body: "Tag a friend by name, phone, or email the same way you'd tag anyone already in the group. There's no separate invite step to do first.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "They're in the group right away", body: "They appear in the member list immediately with an Inactive badge, and their share of the bill starts accruing against them from that exact moment.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "An email goes out instantly", body: "They get an email naming who added them and what the expense was, with a single button to create an account, no app download required to see what it's about.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "They sign up with that exact email", body: "Claiming the invite only works with the email address it was sent to, so there's no ambiguity about which account the history belongs to.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "The Inactive badge clears", body: "The moment they create the account, every expense they were already part of shows up waiting for them, with nothing to re-enter and nothing to reconcile.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Everyone's friend lists update together", body: "They and every other current member of the group are added to each other's friend lists at the same time, not one pairwise connection at a time.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner split, one friend invited by phone alone",
        total: "1,600.00",
        shares: [
          { name: "Meera", amount: "400.00" },
          { name: "Arjun", amount: "400.00" },
          { name: "Priya", amount: "400.00" },
          { name: "Ravi (Inactive)", amount: "400.00" },
        ],
      }}
      example={[
        <>
          A friend joins a <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,600</span> dinner
          split across <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span> people
          by phone number alone, no account yet. Their{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹400</span> share starts accruing
          the moment the bill is logged, and an email goes out naming what they owe and to whom.
        </>,
        <>
          Weeks later, they sign up with that exact email. Their{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹400</span> share and every other
          expense they were already part of is sitting there waiting, nothing to re-enter, and they're added to all{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> other members'
          friend lists at once.
        </>,
      ]}
      details={[
        { title: "Balances start from day one", body: "Nothing waits on a signup. The share is recorded the moment the expense is split, and it's already correct by the time they claim it." },
        { title: "Email-only identity matching", body: "An invite is locked to the exact email it was sent to. Signing up with a different email shows nothing and starts no merge, so there's never a mismatched account." },
        { title: "Phone number stays separate", body: "A phone number can be added later, entirely for payment display, never for matching an invite. Identity and payment details are kept apart on purpose." },
        { title: "Whole-group friend cascade", body: "Joining through one invite connects a new member to every current member of that group at once, instead of only the person who added them." },
      ]}
      related={[
        { label: "Non-group Expenses", href: "/product/non-group-expenses", description: "Split with anyone, ghost-invited or not, without creating a group first." },
        { label: "Group Management", href: "/product/group-management", description: "Unlimited groups, each with its own members and history." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "See exactly who owes what the moment it changes." },
      ]}
      faq={[
        { q: "Does a friend need to install Divisio before I can split a bill with them?", a: "No. Add them to the expense by name, phone, or email and their share is recorded immediately. The account can come later, whenever they're ready." },
        { q: "What happens to their share while they don't have an account yet?", a: "It accrues normally against an Inactive placeholder in the group. Every expense they're part of shows their correct share from the moment it's logged." },
        { q: "How does Divisio know which account belongs to an invited friend?", a: "By the exact email the invite was sent to. Signing up with any other email, including a different Google account, doesn't connect to that invite at all." },
        { q: "Can someone claim an invite using their phone number instead?", a: "No. Identity matching is email-only. A phone number can be added afterward in account settings, but only for showing payment details, never for claiming an invite." },
        { q: "What happens the moment they create their account?", a: "The Inactive badge clears, their full history across every expense they were part of is already there waiting, and they're added to the friend list of everyone else currently in the group." },
        { q: "Can I add someone to just one expense without inviting them to the whole group?", a: "Yes. Divisio flags that they're not in the group yet and asks whether to invite them to join, or add the expense as a non-group expense instead if you'd rather not invite them." },
        { q: "Is there a limit to how many ghost members a group can have?", a: "No. Any number of friends can be added this way at once, each tracked individually until they claim their own invite." },
        { q: "Does an invited friend see the whole group's history once they sign up?", a: "Yes, exactly as any other member would. Nothing about their history is withheld or partial once the account is claimed." },
        { q: "Is adding someone this way free?", a: "Yes. Only the person who creates the group needs an account to set it up; every invited member, ghost or not, uses the group for free." },
      ]}
      ctaHeadline="Stop waiting on a signup."
      ctaDescription="Add anyone to a bill the moment it happens. Their account can catch up to their share whenever they're ready."
    />
  );
}
