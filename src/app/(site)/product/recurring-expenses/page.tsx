import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Recurring Expenses",
  description: "Toggle recurring at Add Expense time and it logs itself every cycle, no confirmation tap needed each time.",
  alternates: { canonical: "https://divisio.in/product/recurring-expenses" },
  openGraph: { title: "Recurring Expenses | Divisio", description: "Rent, subscriptions, anything on a schedule. Set it once and it keeps logging itself.", url: "https://divisio.in/product/recurring-expenses" },
};

export default function RecurringExpensesPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Recurring <span style={{ color: "var(--brand)" }}>expenses</span>.</>}
      lead="Rent, subscriptions, anything on a schedule. Set it up once and it keeps logging itself, no tap required each cycle."
      problem={[
        "A shared cost that repeats every week or every month doesn't need to be re-entered from scratch each time, and it doesn't need a reminder either, since the amount and the people splitting it rarely change. What it does need is for the system to actually remember the schedule instead of relying on someone to.",
        "That's a deliberate exception to how most expenses in Divisio work. A one-off expense gets logged on purpose, each time. A recurring one is set up once, then simply appears at each interval on its own, already in the right group, already split the same way.",
      ]}
      stepsIntro="Set the interval once at Add Expense time. After that, it takes care of itself."
      steps={[
        { n: "1", title: "Toggle recurring at Add Expense time", body: "Turn on the recurring toggle and set the interval: weekly, monthly, or whatever cadence fits.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "It fires automatically each cycle", body: "No confirmation tap needed at every interval. It just logs itself, unlike the draft-and-confirm pattern used elsewhere.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "It keeps the original's context", body: "A group expense keeps recurring in that group; a non-group expense stays a non-group expense every time.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Edit any single occurrence, or the whole series", body: "Change just this one, this one and every future one, or every occurrence, the same choice Google Calendar uses.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "A departing participant pauses the series", body: "If anyone in it exits the group, the series pauses rather than silently continuing without them.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "A remaining member resumes or closes it", body: "Anyone still active can update the split and resume the series, or close it permanently.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Rent, same ₹18,000 expense, firing on its own each month",
        total: "54,000.00",
        shares: [
          { name: "January", amount: "18,000.00" },
          { name: "February", amount: "18,000.00" },
          { name: "March", amount: "18,000.00" },
        ],
      }}
      example={[
        <>
          Rent of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹18,000</span> gets
          set up once as a monthly recurring expense. No one has to re-enter it each of the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> months, and no
          one has to confirm it, on the first of the month, every time.
        </>,
        <>
          By <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>March</span>, the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3</span> occurrences
          already total <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹54,000</span>.
          If a flatmate moves out mid-month, the series pauses automatically rather than quietly continuing to split
          their share, until someone still active updates it and resumes.
        </>,
      ]}
      details={[
        { title: "No tap required each cycle", body: "A deliberate exception to the usual confirm-before-logging pattern. Recurring expenses fire on their own." },
        { title: "Keeps its original context", body: "Group or non-group, each recurrence stays wherever the first one was set up." },
        { title: "Google Calendar-style editing", body: "This event, this and following events, or all events, the same familiar choice for changing a future occurrence." },
        { title: "Pauses when it has to", body: "If a participant exits the group, the series pauses automatically instead of including someone no longer active." },
      ]}
      related={[
        { label: "Group Management", href: "/product/group-management", description: "Exiting a group is what pauses any recurring series a member is part of." },
        { label: "Telegram Bot", href: "/product/telegram-bot", description: "A contrast to recurring expenses: every bot-logged expense still needs a confirmation tap." },
        { label: "Settle Summary", href: "/product/settle-summary", description: "Each recurrence updates balances the same way any other expense does." },
      ]}
      faq={[
        { q: "Do I need to confirm a recurring expense every time it fires?", a: "No. That's the whole point of recurring expenses: it logs itself at each interval without a tap." },
        { q: "What intervals can a recurring expense use?", a: "Whatever cadence fits, weekly, monthly, or another interval set at the time it's created." },
        { q: "What happens to future occurrences if I edit one?", a: "You get the same choice Google Calendar uses: this event, this and following events, or all events." },
        { q: "Can a recurring expense be cancelled?", a: "Yes. It's fully editable and cancellable at any point after it's created." },
        { q: "What happens if someone in the recurring series leaves the group?", a: "The whole series automatically pauses. The person leaving sees a warning it will be discontinued, and everyone else is notified it's been disabled." },
        { q: "Who can resume a paused recurring series?", a: "Any remaining active member can update the split and either resume it with the adjusted details or close it permanently." },
        { q: "Does a recurring non-group expense behave differently?", a: "No. It keeps the same non-group context at every recurrence, the same way a group one stays in its group." },
        { q: "Is a recurring expense treated differently from a one-off expense in the edit history?", a: "No. Every occurrence gets its own append-only edit history, the same as any other expense." },
        { q: "Can I set a recurring expense through the Telegram bot?", a: "The bot logs expenses through its own confirm-before-logging flow. Recurring setup happens where the toggle lives, at Add Expense time." },
      ]}
      ctaHeadline="Set it once. It keeps logging itself."
      ctaDescription="Rent, subscriptions, anything on a schedule, without a tap required at every cycle."
    />
  );
}
