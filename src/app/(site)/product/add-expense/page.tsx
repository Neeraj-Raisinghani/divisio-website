import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Add Expense",
  description: "Log an expense in a couple of taps, with full control over split, category, and date whenever you want it.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/add-expense" },
  openGraph: { images: ["/opengraph-image"], title: "Add Expense | Divisio", description: "Fast by default, fully adjustable when you need it.", url: "https://divisio.neerajraisinghani.com/product/add-expense" },
};

export default function AddExpensePage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Add an <span style={{ color: "var(--brand)" }}>expense</span>.</>}
      lead="The flow every other feature sits on top of. Fast enough for a coffee, flexible enough for a wedding deposit."
      problem={[
        "Most expense apps make the common case slow: pick a group, pick a category from a long list, pick a split type, type in every name by hand, then save. For a quick round of coffees that's four decisions too many, and it's exactly the kind of friction that pushes someone back to just texting a running total on WhatsApp instead.",
        "Divisio starts from the fast path and adds control only when it's asked for. Amount and who it's for are the only two things required; everything else, split type, category, date, a receipt, a recurring schedule, defaults sensibly and can be changed in the same screen without a separate settings detour.",
      ]}
      stepsIntro="Two fields are required. Everything past that is there if you want it, never in the way if you don't."
      steps={[
        { n: "1", title: "Enter the total", body: "Type the amount and a short title. The title alone is usually enough for Divisio to guess the right category, so there's nothing to pick from a list unless the guess is wrong.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Pick who's in", body: "Choose from the group, or add someone new on the spot by name, phone, or email; they're included in the split immediately, account or no account yet.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Choose how to split it", body: "Equal by default. Switch to exact amounts, percentages, or itemized per line whenever the bill doesn't divide evenly across everyone.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Attach a receipt, if you want", body: "Snap a photo of the bill and Divisio pulls the amount straight off it, or skip this entirely for a quick manual entry.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Mark it recurring or backdate it", body: "Toggle a repeat schedule for rent or subscriptions, or set the date to any point in the past for catching up after a trip.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Save, and balances update instantly", body: "The moment it's saved, every participant's balance updates for everyone in the group, no refreshing and no waiting on anyone else to confirm it.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner split three ways, one person had just a drink",
        total: "900.00",
        shares: [
          { name: "Meera", amount: "350.00" },
          { name: "Arjun", amount: "350.00" },
          { name: "Priya", amount: "200.00" },
        ],
      }}
      example={[
        <>
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> friends split a{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹900</span> dinner at{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹300</span> each.
          Typing the amount and tagging the other two takes under ten seconds, equal split applied by default.
        </>,
        <>
          One of them only had a drink, not the main course. Switching to exact amounts turns the even{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹300</span> share
          into <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹200</span>,
          with the other two absorbing the difference at{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹350</span> each, one
          more tap, no separate screen, no restarting the entry.
        </>,
      ]}
      details={[
        { title: "Category auto-suggestion", body: "The title is matched against a keyword list first (\"dinner\" to Food & Drink, \"uber\" to Travel) and only falls back to AI for titles that don't match anything confidently. A manual override is always available." },
        { title: "Any split method, same screen", body: "Equal, exact amounts, percentages, or itemized per line, all chosen from the same add-expense flow, not a separate page per split type." },
        { title: "Backdating built in", body: "An expense can be logged for any past date the same way it's entered for right now, useful for catching up after a trip or a busy month." },
        { title: "Recurring from the start", body: "Mark an expense recurring at creation time and it fires automatically on the interval you set, inheriting the same group or non-group context as the original." },
      ]}
      related={[
        { label: "Telegram Bot", href: "/product/telegram-bot", description: "Text a plain-language message instead of opening the app." },
        { label: "Expense Upload", href: "/product/expense-upload", description: "Snap a receipt and skip typing the amount in by hand." },
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "Every change to an expense stays visible, never silent." },
      ]}
      faq={[
        { q: "What's the minimum I need to enter to log an expense?", a: "Just the amount and who it's for. Split type, category, and date all default sensibly and can be left alone for the fastest possible entry." },
        { q: "Does the category have to be picked manually?", a: "No. Divisio suggests a category from the expense title automatically, using a keyword match first and falling back to AI only when nothing matches confidently. A manual override is always available if the guess is wrong." },
        { q: "Can I split one expense in an unusual way, like per item?", a: "Yes. Switch to itemized split for a bill where each person only owes for what they personally ordered, without changing how the rest of the expense works." },
        { q: "Can I add someone to the expense who doesn't use Divisio yet?", a: "Yes. Add them by name, phone, or email; their share is recorded immediately and they're emailed an invite to create an account. Nothing about the expense waits on them signing up." },
        { q: "Can I log an expense for a date in the past?", a: "Yes. An expense can be backdated the same way it's entered for right now, which is useful for catching up after a trip or a busy month." },
        { q: "Can an expense repeat automatically?", a: "Yes. Toggle it recurring at creation time and set the interval; Divisio creates the expense again at each cycle without needing a confirmation tap every time." },
        { q: "Does attaching a receipt slow down adding an expense?", a: "No, it's optional. Skip it for a quick manual entry, or attach a photo and let Divisio try to read the amount off it directly." },
        { q: "Who can edit an expense after it's saved?", a: "Anyone who was included in that expense's split, whether or not they added it. Every change is recorded in a permanent, visible history." },
        { q: "Is adding an expense free for everyone in the group?", a: "Yes. Only the person creating the group needs an account; every other member joins by link and can log expenses for free." },
      ]}
      ctaHeadline="Log it before you've finished thinking about it."
      ctaDescription="Amount, who it's for, done. Everything else is there when you need it, never in the way when you don't."
    />
  );
}
