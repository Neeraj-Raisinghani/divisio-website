import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Recurring Expenses",
  description: "Set a recurring schedule when adding an expense, or convert any existing one-time expense into a recurring series later, and back again if plans change.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/recurring-expenses" },
  openGraph: { images: ["/opengraph-image"], title: "Recurring Expenses | Divisio", description: "Set it up at any point, convert a one-off to a series or stop a series back to a one-off, and it logs itself every cycle.", url: "https://divisio.neerajraisinghani.com/product/recurring-expenses" },
};

export default function RecurringExpensesPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Recurring <span style={{ color: "var(--brand)" }}>expenses</span>.</>}
      lead="Rent, subscriptions, anything on a schedule. Set it up at Add Expense time, or flip any one-off into a series later. Either way, it keeps logging itself with no tap required each cycle."
      problem={[
        "A shared cost that repeats every week or every month doesn't need to be re-entered from scratch each time, and it doesn't need a reminder either, since the amount and the people splitting it rarely change. What it does need is for the system to actually remember the schedule instead of relying on someone to.",
        "That's a deliberate exception to how most expenses in Divisio work. A one-off expense gets logged on purpose, each time. A recurring one is set up once, then simply appears at each interval on its own, already in the right group, already split the same way.",
      ]}
      stepsIntro="Set the interval at Add Expense time, or convert any existing one-off later. Either direction works, and both can be undone."
      steps={[
        { n: "1", title: "Set recurring at Add Expense time, or convert any one-off later", body: "Toggle recurring when adding a new expense, or open any existing one-time expense and turn on the recurring toggle there. The existing entry stays exactly as it was; only future cycles are added from the next scheduled date.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "It fires automatically each cycle", body: "No confirmation tap needed at every interval. It just logs itself, unlike the draft-and-confirm pattern used elsewhere.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "It keeps the original's context", body: "A group expense keeps recurring in that group; a non-group expense stays a non-group expense every time.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Edit, stop, or convert the series at any point", body: "Change just this one, this one and every future one, or every occurrence. Stopping the series converts all existing entries back to plain one-time expenses, with no orphaned series badge left behind.", color: "var(--brand)", bg: "var(--brand-dim)" },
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
        { title: "No tap required each cycle", body: "A deliberate exception to the usual confirm-before-logging pattern. Recurring expenses fire on their own, whether the series was created upfront or converted from a one-off later." },
        { title: "Keeps its original context", body: "Group or non-group, each recurrence stays wherever the first one was set up." },
        { title: "Fully reversible in both directions", body: "A one-time expense can become recurring, and a recurring series can be stopped back to plain one-time entries. Stopping a series cleans up every existing occurrence. No orphaned recurring badge left behind." },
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
        { q: "Can a recurring expense be cancelled?", a: "Yes. Stop the series at any point and all existing entries convert back to plain one-time expenses. No future occurrences fire, and no recurring badge is left on the entries that already exist." },
        { q: "What happens if someone in the recurring series leaves the group?", a: "The whole series automatically pauses. The person leaving sees a warning it will be discontinued, and everyone else is notified it's been disabled." },
        { q: "Who can resume a paused recurring series?", a: "Any remaining active member can update the split and either resume it with the adjusted details or close it permanently." },
        { q: "Does a recurring non-group expense behave differently?", a: "No. It keeps the same non-group context at every recurrence, the same way a group one stays in its group." },
        { q: "Is a recurring expense treated differently from a one-off expense in the edit history?", a: "No. Every occurrence gets its own append-only edit history, the same as any other expense." },
        { q: "Can I convert a one-time expense into a recurring one after the fact?", a: "Yes. Open any existing one-time expense, turn on the recurring toggle, and set the interval. The original entry stays unchanged; the series fires from the next scheduled cycle onward. No past cycles are backfilled." },
        { q: "Can I set a recurring expense through the Telegram bot?", a: "The bot logs expenses through its own confirm-before-logging flow. Recurring setup and conversion happen where the toggle lives, in the expense edit view." },
      ]}
      ctaHeadline="Set it up whenever it makes sense. It handles the rest."
      ctaDescription="At Add Expense time or converted from an existing one-off, recurring expenses log themselves every cycle, and stop cleanly when plans change."
    />
  );
}
