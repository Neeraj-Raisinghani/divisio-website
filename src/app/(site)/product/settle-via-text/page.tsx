import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Settle via Text",
  description: "Text the Telegram bot that you paid someone, or send a screenshot of the payment, and it records the settlement directly.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/settle-via-text" },
  openGraph: { images: ["/opengraph-image"], title: "Settle via Text | Divisio", description: "Settle a balance the same way you log an expense with the bot: by texting it.", url: "https://divisio.neerajraisinghani.com/product/settle-via-text" },
};

export default function SettleViaTextPage() {
  return (
    <ProductPageTemplate
      category="Settling"
      title={<>Settle <span style={{ color: "var(--brand)" }}>via text</span>.</>}
      lead="Paid someone back outside the app? Tell the bot the same way you'd log an expense: by texting it."
      problem={[
        "The Telegram bot already logs a new expense from one plain-language message, but a payment that happens later, a bank transfer paying back a friend, still meant opening the app separately to record it. That's an extra step for something that should be just as quick as logging the original expense.",
        "A compromised account can falsely mark a debt settled through the web app exactly as easily as through the bot, so restricting this to the app wouldn't actually close any real risk. It would just make the bot less useful while leaving the same honor-system model in place everywhere else.",
      ]}
      stepsIntro="The bot already tells a new expense apart from a settlement by what the message says. Settling is just the other intent."
      steps={[
        { n: "1", title: "Text the bot what happened", body: "\"Paid Ravi 500\" or \"Settled up with Ravi\", the same plain-language message you'd use to log an expense.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "The bot tells the intent apart", body: "It distinguishes a settlement from a new expense by what the message says, routing \"I paid Ravi\" differently from \"add 500 for dinner.\"", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Attach a screenshot if you want to", body: "Send a photo of the transfer alongside the text as optional supporting evidence, the same optional proof the in-app settle screen accepts.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "It confirms before finalizing", body: "The bot shows back what it understood, who was paid and how much, before marking anything settled.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "The balance updates for the whole group", body: "Once confirmed, the balance clears the same way an in-app settlement would, visible to everyone it affects.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Settled over text, with a screenshot attached",
        total: "500.00",
        shares: [
          { name: 'Texted: "Paid Ravi 500"', amount: "500.00" },
          { name: "Screenshot of the transfer attached", amount: "500.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹500</span> bank
          transfer pays Ravi back for last week's dinner. Instead of opening the app, a{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>1</span>-line text to
          the bot, "Paid Ravi 500," records it the same way the in-app settle screen would. Nothing stops someone
          from also attaching a screenshot of the transfer in the same message, as optional proof.
        </>,
        <>
          The bot replies "Got it,{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹500</span> to Ravi,
          settled?" before finalizing anything. <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>1</span> reply
          back, and the balance clears for the whole group the moment it's confirmed.
        </>,
      ]}
      details={[
        { title: "Same bot, a second intent", body: "No separate bot or command. The same free-text parser that logs expenses recognizes a settlement message and routes it differently." },
        { title: "Optional proof, same as in-app", body: "A screenshot can be sent alongside the text, but it's never required, the same honor-system model used everywhere else in Divisio." },
        { title: "Confirms before it finalizes", body: "The bot shows back exactly what it understood, who was paid and how much, before marking anything settled." },
        { title: "No extra risk versus the web app", body: "Settling is self-reported regardless of which client triggers it. A compromised account has the same power to falsely settle through the web app as through the bot." },
      ]}
      related={[
        { label: "Record a Payment", href: "/product/record-a-payment", description: "The same settlement, recorded from the in-app settle screen instead." },
        { label: "Telegram Bot", href: "/product/telegram-bot", description: "The same free-text bot, logging a new expense instead of a settlement." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The engine that decides the fewest payments a settlement needs to clear." },
      ]}
      faq={[
        { q: "How does the bot know I'm settling a balance and not logging a new expense?", a: "It parses the intent from what the message says, \"I paid Ravi 500\" reads as a settlement, \"add 500 for dinner\" reads as a new expense, and routes each to the right action." },
        { q: "Do I need to send a screenshot to settle via text?", a: "No. A screenshot is optional supporting evidence, the same as the in-app settle screen. The bot records the settlement from the text alone if that's all you send." },
        { q: "Is settling via the bot less secure than settling in the app?", a: "No. Settling is self-reported either way. A compromised account could falsely mark a debt settled through the web app exactly as easily as through the bot, so there's no extra risk specific to texting it." },
        { q: "Does the bot confirm before marking a balance settled?", a: "Yes. It shows back what it understood, who was paid and how much, before finalizing anything, the same confirmation step used for logging a new expense." },
        { q: "Can I settle a partial amount by text?", a: "Yes. Texting an amount less than the full balance records a partial payment, the same way the in-app settle screen handles one." },
        { q: "Does this work for a non-group expense balance too?", a: "Yes. The bot settles a non-group balance the same way it settles one inside a group, by matching the person named in the message." },
        { q: "Is settling via text free?", a: "Yes. It's part of the same Telegram bot, free to use for anyone connected to a Divisio account." },
      ]}
      ctaHeadline="Settle the same way you log an expense."
      ctaDescription="Text the bot that you paid someone, attach a screenshot if you want to, and the balance clears."
    />
  );
}
