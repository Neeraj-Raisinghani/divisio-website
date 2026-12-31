import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Search",
  description: "Find any expense, group, friend, or amount instantly. Results populate as you type, no separate search step.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/search" },
  openGraph: { images: ["/opengraph-image"], title: "Search | Divisio", description: "Type-ahead search across every expense, group, and friend, no submit button needed.", url: "https://divisio.neerajraisinghani.com/product/search" },
};

export default function SearchPage() {
  return (
    <ProductPageTemplate
      category="Insights"
      title={<><span style={{ color: "var(--brand)" }}>Search</span>.</>}
      lead="Every expense, group, friend, and amount, searchable the moment you start typing."
      problem={[
        "Most expense apps bury the one bill you're trying to find behind a group you half-remember and a date you don't. You end up scrolling through months of history for something that should take three keystrokes, and if you don't remember which group it was in, there's often no way to search across all of them at once.",
        "Search shouldn't require a separate screen, a submit button, or knowing exactly which group to look in first. Type a few letters of a name, a merchant, or an amount, and the right expense should already be sitting at the top of the list before you finish typing it.",
      ]}
      stepsIntro="One search box, every group and every friend. Results show up as you type, not after you hit enter."
      steps={[
        { n: "1", title: "Open search from anywhere", body: "One search entry point across the app, not a per-group search box you have to find first. Open it and start typing.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Type a few letters", body: "A name, a merchant, a group, or an amount. There's no need to finish the word, matching starts from the first keystroke.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Results populate live", body: "A type-ahead list fills in as you type, Google-search style. No separate submit step, no loading screen between keystrokes.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Search spans everything", body: "Expenses, groups, friends, and amounts all show up in the same list, not four separate search boxes to try one at a time.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Pick the result you meant", body: "Matches are grouped clearly enough that the right one stands out, even if a name or amount appears in more than one group.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Land on the exact expense", body: "Selecting a result opens that expense's detail view directly, rather than only the group it lives in. No extra scrolling to find it from there.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Cab shared with Priya, found by amount alone",
        total: "340.00",
        shares: [
          { name: "Kabir", amount: "170.00" },
          { name: "Priya", amount: "170.00" },
        ],
      }}
      example={[
        <>
          Kabir remembers a cab cost around <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹340</span>, split{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> ways, but not
          which group or who it was with. Typing "340" surfaces it instantly, no need to scroll through groups
          guessing which one it lives in.
        </>,
        <>
          Selecting that <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹340</span> result,
          split <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> ways,
          opens the expense itself, not the group's full history. One keystroke sequence, straight to the thing he
          was actually looking for.
        </>,
      ]}
      details={[
        { title: "Searches everything at once", body: "Expenses, groups, friends, and amounts are all part of the same search, not separate tools. One box covers the whole account." },
        { title: "Live, as-you-type results", body: "Results populate while typing, the same feel as a modern search engine. There's no separate submit step to slow it down." },
        { title: "Jumps straight to the expense", body: "Selecting a result opens that exact expense's detail view, instead of only the group list it belongs to." },
        { title: "Covers amounts too", body: "Searching a number finds expenses by amount, useful when you remember what something cost before you remember what it was called." },
      ]}
      related={[
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "Every group's top stats shown at a glance, without searching for them." },
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "Every change on an expense stays visible, right on the expense itself." },
        { label: "Real-time Balances", href: "/product/real-time-balances", description: "Balances update instantly the moment an expense is logged." },
      ]}
      faq={[
        { q: "Does search cover every group, or only the one I'm in?", a: "It covers everything across your account at once, every group and every non-group expense you're part of, not one group at a time." },
        { q: "Do I have to press enter to search?", a: "No. Results populate as you type, the same way a modern search engine works. There's no separate submit step." },
        { q: "Can I search by amount instead of a name?", a: "Yes. Typing a number matches expenses by amount, which is useful when you remember the cost before you remember the title." },
        { q: "What happens when I select a search result?", a: "It opens that exact expense's detail view directly, rather than only the group it belongs to, so there's no extra scrolling to find it from there." },
        { q: "Can I search for a friend instead of an expense?", a: "Yes. Friends and groups show up in the same search as expenses, so you can jump to a person's shared history just as easily." },
        { q: "Does search work for non-group expenses?", a: "Yes. Non-group expenses are included in the same search as everything else, not kept in a separate list." },
        { q: "Is search available to everyone in a group, or only the creator?", a: "Every member can search their own account's expenses and groups; only the group's creator needs an account at all, everyone else joins by link for free." },
        { q: "Does search slow down as my history grows?", a: "No. It's built to stay instant as a type-ahead list regardless of how many expenses or groups accumulate over time." },
        { q: "Can I search for an old, backdated expense?", a: "Yes. A backdated expense is indexed the same way as one logged right now, so it shows up in search exactly the same." },
      ]}
      ctaHeadline="Stop scrolling to find it."
      ctaDescription="Type a few letters and the expense you're looking for is already at the top of the list."
    />
  );
}
