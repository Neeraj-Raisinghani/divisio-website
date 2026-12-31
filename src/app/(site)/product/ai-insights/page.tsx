import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "AI Insights",
  description: "Category breakdowns, top spenders, and spending trends, computed exactly, with a plain-language digest on top.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/ai-insights" },
  openGraph: { images: ["/opengraph-image"], title: "AI Insights | Divisio", description: "Every number computed exactly. The AI only ever writes the summary.", url: "https://divisio.neerajraisinghani.com/product/ai-insights" },
};

export default function AiInsightsPage() {
  return (
    <ProductPageTemplate
      category="Insights"
      title={<>AI <span style={{ color: "var(--brand)" }}>insights</span>.</>}
      lead="See where the money actually goes, across every group and every friend, without opening a spreadsheet to find out."
      problem={[
        "Expense data piles up fast and nobody goes back to read it. A group racks up dozens of entries a month and the only question anyone actually asks is a vague one: where did it all go? Scrolling a list of past expenses to answer that by hand is tedious enough that most people just never do it, so the pattern (who overspends, which category eats the budget, which month was unusually expensive) stays invisible.",
        "The fix isn't a chatbot that guesses at numbers. Every figure Divisio shows, category totals, top spender, month-over-month change, is computed directly from the ledger, the same way a spreadsheet formula would. A model only ever writes the sentence that explains what the numbers already say, never the numbers themselves.",
      ]}
      stepsIntro="Nothing to set up. Insights builds itself from the expenses already being logged, and gets more useful the longer a group runs."
      steps={[
        { n: "1", title: "Log expenses as usual", body: "No extra step, no separate data entry. Every expense already being added to a group or logged as a non-group expense feeds the same insights underneath.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Numbers compute automatically", body: "Category breakdown, top spender, month-over-month trend, biggest single expense, and who's carrying the most balance are all recalculated the moment new data comes in.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Check the dashboard tab", body: "Group-level and personal-level stats live inside the existing dashboard, not a separate chatbot screen. Open the group or your account and the numbers are already there.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Friend-level totals roll up too", body: "Who you've spent the most with this month, lifetime totals settled with each person, and your most-active groups, all aggregated across every group you're in at once.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Get a periodic digest", body: "A short natural-language summary lands weekly or monthly, written on top of the same computed numbers above, so the pattern gets spelled out instead of needing to be spotted manually.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Non-group expenses count too", body: "A one-off dinner split with a friend outside any group still feeds into personal insights, so the picture isn't limited to formal groups alone.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A group's spend last month, by category",
        total: "28,400.00",
        shares: [
          { name: "Food & Drink", amount: "12,800.00" },
          { name: "Travel", amount: "9,600.00" },
          { name: "Rent", amount: "6,000.00" },
        ],
      }}
      example={[
        <>
          A group spent <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹28,400</span> last
          month, <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹12,800</span> of
          it on food, <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹9,600</span> on
          travel, and the rest on rent. The dashboard shows that split by category without anyone opening a spreadsheet.
        </>,
        <>
          A short digest lands on top of those same <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹28,400</span> numbers:
          food was up <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>20%</span> from
          the month before, and one person is currently carrying most of the group's outstanding balance. The sentence describes
          the data; it never invents it.
        </>,
      ]}
      details={[
        { title: "Numbers computed, never guessed", body: "Category totals, top spender, and trend percentages come from direct computation over the ledger. A model is never asked to produce a figure, only to describe one that already exists." },
        { title: "Group and personal, both covered", body: "Group-level insights (biggest expense, who's carrying the most balance) sit alongside personal ones (who you've spent the most with, lifetime totals settled) in the same dashboard." },
        { title: "A digest, not a dashboard rebuild", body: "A periodic natural-language summary surfaces the pattern in plain sentences, on a weekly or monthly cadence, without replacing the always-on stats underneath." },
        { title: "Built on free-tier models, honestly", body: "The summary layer runs on free AI models, never a paid tier. If every free option is briefly exhausted at once, a short retry message shows instead of a fabricated answer." },
      ]}
      related={[
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "The stats that matter for one group, in one glance." },
        { label: "Export & Reports", href: "/product/export-reports", description: "Take the same numbers out as a full workbook." },
        { label: "Real-time Balances", href: "/product/real-time-balances", description: "The live number insights are built on top of." },
      ]}
      faq={[
        { q: "Does the AI make up any of the numbers shown?", a: "No. Every figure, category totals, top spender, trend percentages, is computed directly from the expense ledger. A language model is only ever used to write the plain-language summary describing numbers that already exist, never to produce the numbers themselves." },
        { q: "What exactly shows up in group-level insights?", a: "Category breakdown, top spender, month-over-month trend, the single biggest expense, and who's currently carrying the most balance in that group." },
        { q: "What shows up at the personal level?", a: "Who you've spent the most with this month, your lifetime totals settled with each friend, and your most-active groups, aggregated across every group and non-group expense you're part of." },
        { q: "Do non-group expenses count toward insights?", a: "Yes. A shared expense logged outside any formal group still feeds into personal-level insights the same way a group expense does." },
        { q: "Is there a separate chatbot for asking about spending?", a: "Not yet. Insights are surfaced as always-on stats inside the existing dashboard tabs, plus a periodic digest. A conversational way to ask follow-up questions is a possible future extension of the Telegram bot, not a separate product today." },
        { q: "What AI model powers the digest?", a: "A free-tier model accessed through OpenRouter. There is no paid tier behind this feature, and there are no plans to introduce one regardless of how much it gets used." },
        { q: "What happens if the free AI model is unavailable?", a: "A short message explains the digest is briefly unavailable and to check back shortly. The underlying computed numbers are never affected, only the natural-language summary on top of them." },
        { q: "How often does the digest arrive?", a: "On a periodic cadence, weekly or monthly, layered on top of the always-on stats that update continuously in the dashboard." },
        { q: "Is my spending data sent to a third party for this?", a: "The AI layer uses a free-tier model through OpenRouter for the summary text only. Each model's own data-retention terms vary, which is part of why the numbers themselves are always computed separately and never handed to the model as the source of truth." },
      ]}
      ctaHeadline="Stop scrolling for the pattern."
      ctaDescription="Every number is already computed. See where the money goes without opening a spreadsheet to find out."
    />
  );
}
