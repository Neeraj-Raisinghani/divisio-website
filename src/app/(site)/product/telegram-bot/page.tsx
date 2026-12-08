import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Telegram Bot",
  description: "Text the Divisio bot in plain language and it logs the expense for you, no app open required.",
  alternates: { canonical: "https://divisio.in/product/telegram-bot" },
  openGraph: { title: "Telegram Bot | Divisio", description: "The fastest way to log an expense without opening a browser.", url: "https://divisio.in/product/telegram-bot" },
};

export default function TelegramBotPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>The <span style={{ color: "var(--brand)" }}>Telegram</span> bot.</>}
      lead="Text it like you'd text a friend. No app to open, no buttons to tap through, no commands to memorize."
      problem={[
        "There's no native Divisio mobile app yet, which makes a chat-based bot more than a convenience, it's currently the only way to log an expense without opening a browser at all. And the real competition for a quick expense entry isn't another app, it's the habit of just texting a running total on WhatsApp and trusting memory for the rest.",
        "So the bot meets that habit exactly where it already lives: one plain-language message, the same way you'd tell a friend what you paid for. Nothing to learn, no command syntax, no menu of buttons to pick through before it understands what you meant.",
      ]}
      stepsIntro="One message in, one confirmation back. That's the whole interaction, every time."
      steps={[
        { n: "1", title: "Connect once", body: "Tap a one-time \"Connect Telegram\" link from your account; it ties your Telegram chat to your Divisio account permanently, no phone number needed.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Text it in plain language", body: "\"Paid 600 for dinner, split with Ravi and Ash.\" No buttons, no commands, just the sentence you'd normally send a friend.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "The bot parses it", body: "Amount, description, participants, and split method are all pulled straight out of the message and matched against your friend list.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "It asks if anything's unclear", body: "An unrecognized name or a missing amount gets a targeted follow-up question instead of a silent guess, so nothing gets logged wrong.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "You confirm once", body: "\"Logged ₹600, Dinner, split 3 ways, confirm?\" One reply and it's done, nothing finalizes without that confirmation.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "It lands in the right place", body: "Name a group in the message and it logs there; name none and it defaults safely to a non-group expense instead of guessing which group you meant.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      details={[
        { title: "Full free-text parsing", body: "No command syntax to learn. A single sentence like \"add 600 for dinner to A and B with equally splitting\" is parsed directly into amount, description, participants, and split method." },
        { title: "Never guesses silently", body: "If something's ambiguous or missing, the bot asks instead of assuming, and the unfinished message is kept as a draft until you answer." },
        { title: "Bounded reminders, never nagging", body: "An unfinished draft gets reminded every 24 hours for 3 days, then every 48 hours, capped at 10 reminders total, each with a one-tap option to turn that reminder off." },
        { title: "Confirms before it finalizes", body: "Every expense is shown back to you in plain terms before it's saved, so nothing gets logged without you seeing exactly what it understood." },
      ]}
      related={[
        { label: "Add Expense", href: "/product/add-expense", description: "The same logging flow, done manually inside the app instead." },
        { label: "Expense Upload", href: "/product/expense-upload", description: "Snap a receipt photo as another fast way to skip typing." },
        { label: "Non-group Expenses", href: "/product/non-group-expenses", description: "What an expense becomes by default when no group is named." },
      ]}
      faq={[
        { q: "Do I need to learn any commands to use the bot?", a: "No. It understands plain language, the same way you'd describe an expense to a friend, with no slash commands or button menus to learn." },
        { q: "What happens if I don't name a group in my message?", a: "The expense logs as a non-group expense by default, the safest option since it avoids guessing which group you meant. Name a group explicitly and it logs there instead." },
        { q: "Does the bot ever log something without checking with me first?", a: "No. It always shows a confirmation, amount, description, and split, before anything is finalized, and waits for your reply." },
        { q: "What if the bot can't understand part of my message?", a: "It asks a specific follow-up question about whatever's unclear, an unrecognized name or a missing amount, rather than guessing and logging it wrong." },
        { q: "What happens to a message I never finish answering?", a: "It's kept as a draft and reminded about on a bounded schedule, every 24 hours for 3 days, then every 48 hours, up to 10 reminders total, each with an option to turn that specific reminder off." },
        { q: "How do I connect my Telegram account in the first place?", a: "A one-time \"Connect Telegram\" link from your account ties your chat to your Divisio account permanently; no phone number is required." },
        { q: "Can the bot split a message across more than two people?", a: "Yes. Name as many participants as the expense actually involves and it's matched against your friend list the same way a manual entry would be." },
        { q: "Is using the Telegram bot free?", a: "Yes. It's part of the same account as the rest of Divisio; only the group's creator needs a full account, everyone else still joins and uses it for free." },
        { q: "Does texting the bot still go through the debt-simplification engine?", a: "Yes. However the expense is logged, by bot or by hand, it feeds the same engine that nets balances down to the fewest payments needed to settle up." },
      ]}
      ctaHeadline="Log it without ever opening the app."
      ctaDescription="Text the bot the same way you'd text a friend. It parses it, confirms it, and logs it, no app required."
    />
  );
}
