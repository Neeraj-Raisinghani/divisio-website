import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Payment Reminders",
  description: "A monthly automatic nudge, plus a manual reminder available anytime. Keep a balance from being forgotten without having to ask awkwardly.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/payment-reminders" },
  openGraph: { images: ["/opengraph-image"], title: "Payment Reminders | Divisio", description: "An automatic monthly nudge and a manual reminder you can send whenever you want someone to settle up.", url: "https://divisio.neerajraisinghani.com/product/payment-reminders" },
};

export default function PaymentRemindersPage() {
  return (
    <ProductPageTemplate
      category="Settling"
      title={<>Payment <span style={{ color: "var(--brand)" }}>reminders</span>.</>}
      lead="Nobody enjoys asking a friend for money. A reminder from the app says it instead, automatically or on demand."
      problem={[
        "A balance that sits unpaid usually isn't a dispute, it's just forgotten. The person who's owed either has to bring it up directly, which feels awkward for a small amount, or let it ride and hope it gets settled eventually. Neither is a great option, and the second one is how balances quietly pile up for months.",
        "What's actually needed is a way to nudge someone without it feeling personal: a reminder that comes from the app on a schedule, plus the option to send one immediately when waiting isn't good enough.",
      ]}
      stepsIntro="A reminder either fires on its own every month, or gets sent the moment you decide not to wait."
      steps={[
        { n: "1", title: "A balance exists", body: "Someone in a group, or in a direct non-group expense, owes you money that hasn't been settled yet.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Automatic reminders run monthly", body: "If the balance is still open, a reminder goes out on its own every month, so an unpaid amount never just fades out of sight.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Or send one manually, anytime", body: "Don't want to wait for the monthly cycle? A \"Send Reminder\" button is available whenever you want to nudge someone right now.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "The reminder shows the real balance", body: "Whether automatic or manual, the reminder reflects the current amount owed, not a number from whenever the balance first appeared.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "It leads straight to settling", body: "Whoever receives the reminder can go directly into recording their payment from it, instead of a separate trip to find the right balance.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Turn it off for a specific balance", body: "Don't want to keep nudging about one particular amount? Switch that reminder off without affecting any other balance in the group.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Rent balance, nudged two different ways",
        total: "12,000.00",
        shares: [
          { name: "Automatic reminder, every 30 days", amount: "12,000.00" },
          { name: "Manual \"Send Reminder\", anytime", amount: "12,000.00" },
        ],
      }}
      example={[
        <>
          A flatmate's <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹12,000</span> rent
          balance sits open past the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>30</span>-day
          monthly cycle. A reminder fires on its own, naming the current amount, no one has to bring it up at dinner.
        </>,
        <>
          A trip group has scattered back to their own cities. Rather than wait out the rest of the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>30</span>-day cycle, a
          manual "Send Reminder" goes out for the same <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹12,000</span> balance
          the moment it's convenient to settle up.
        </>,
      ]}
      details={[
        { title: "Automatic, every month", body: "A balance that's still open gets a reminder sent on its own monthly cycle, no action needed to keep it from being forgotten." },
        { title: "Manual, anytime", body: "A \"Send Reminder\" button is available whenever you don't want to wait, whether that's the day after an expense or right before you're about to leave a group." },
        { title: "Always the current amount", body: "A reminder reflects the live balance at the time it's sent, so a partial payment made since the last reminder is already accounted for." },
        { title: "Switch off per balance", body: "Turning off reminders for one balance doesn't touch reminders for anything else you're owed, in that group or any other." },
      ]}
      useCases={[
        { title: "Flatmates splitting recurring bills", body: "Keeps a monthly rent or utility balance from quietly going unpaid across a whole household." },
        { title: "A trip group that's since scattered", body: "A manual reminder reaches people who've moved on from the day-to-day group chat but still owe their share." },
        { title: "Anyone leaving a group while owed money", body: "Send a reminder right from the exit screen, before stepping away from a group where someone still owes you." },
      ]}
      related={[
        { label: "Settle via Text", href: "/product/settle-via-text", description: "Share the live settle-up breakdown straight into a group chat." },
        { label: "Record a Payment", href: "/product/record-a-payment", description: "What a reminder leads into: marking a balance settled, in full or in part." },
        { label: "Notifications", href: "/product/notifications", description: "The wider system reminders travel through, alongside expense and activity updates." },
      ]}
      limitations={[
        "Reminders nudge toward a balance, they don't collect or move any money. Divisio never processes payments; someone still has to pay and someone still has to record it.",
        "A reminder only reaches someone through the app's own notification channel. It isn't a replacement for a direct conversation if a balance needs more than a nudge.",
      ]}
      faq={[
        { q: "How is this different from settle via text?", a: "Settle via text is a link you actively share into a group chat yourself. Payment reminders are the app's own nudge, sent automatically every month or on demand, without you having to share anything manually." },
        { q: "Do I have to wait for the monthly reminder?", a: "No. A \"Send Reminder\" button is available anytime, so you can nudge someone immediately instead of waiting for the automatic monthly cycle." },
        { q: "Can I stop reminders for a specific balance?", a: "Yes. Turning off reminders applies to that one balance only and doesn't affect reminders for anything else you're owed." },
        { q: "Does a reminder show an outdated amount if something was paid since the last one?", a: "No. Every reminder, automatic or manual, reflects the live balance at the moment it's sent." },
        { q: "Can I send a reminder right before I leave a group?", a: "Yes. If you're owed money when exiting a group, a Send Reminder button is shown right on the exit screen, so you can nudge people before or as you leave." },
        { q: "Does sending a reminder settle the balance automatically?", a: "No. A reminder only prompts the other person to pay. Someone still needs to record the payment once it actually happens." },
        { q: "Is this feature free to use?", a: "Yes. Automatic and manual reminders are both part of the core product, available without a paid account." },
        { q: "Can I get reminded about a balance I owe, as well as one I'm owed?", a: "Reminders are aimed at the person who's owed money, prompting them to nudge whoever owes it. The person who owes still sees the open balance directly in the app at any time." },
      ]}
      ctaHeadline="Stop being the one who has to ask."
      ctaDescription="Let a reminder do the nudging, automatically every month or the moment you want to send one."
    />
  );
}
