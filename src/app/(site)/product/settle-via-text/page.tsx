import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Settle via Text",
  description: "Share the settle summary straight to a WhatsApp group. Anyone can read it, no login or app open required.",
  alternates: { canonical: "https://divisio.in/product/settle-via-text" },
  openGraph: { title: "Settle via Text | Divisio", description: "Turn the settle-up breakdown into a message anyone in the group can read, instantly.", url: "https://divisio.in/product/settle-via-text" },
};

export default function SettleViaTextPage() {
  return (
    <ProductPageTemplate
      category="Settling"
      title={<>Settle <span style={{ color: "var(--brand)" }}>via text</span>.</>}
      lead="Reminding people to pay shouldn't need them to open an app. Share the settle summary straight to the group chat."
      problem={[
        "The settle-up screen is only useful if the people who owe money actually see it, and not everyone opens the app the moment a balance updates. Most groups already have a running WhatsApp thread, and that's where a nudge to pay actually gets read.",
        "Sending a screenshot works, but it goes stale the second someone else pays. A shared link keeps showing the real, current numbers instead of a snapshot from whenever it was sent.",
      ]}
      stepsIntro="One tap turns the current settle-up breakdown into something that reads naturally in a chat, without anyone needing to sign in to see it."
      steps={[
        { n: "1", title: "Open the settle summary", body: "Pull up the group's settle-up screen, showing the minimum transfers needed to clear every balance.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Tap share", body: "One tap turns the breakdown into a share link, ready for WhatsApp or anywhere else the group already talks.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Drop it in the group chat", body: "Paste it into the thread the group already uses. No separate app invite needed to send a reminder.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Anyone can open it, no login", body: "Whoever taps the link sees the current settle-up breakdown directly, without needing an account or a password.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "It always shows the live numbers", body: "The link reflects the balance at the moment it's opened, not a snapshot from when it was sent, so a payment made in between is already reflected.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Settle straight from there", body: "Whoever opens the link can go straight to recording their payment, instead of a round trip through finding the app first.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      details={[
        { title: "No login to view it", body: "Anyone who gets the link can see the settle breakdown immediately. An account is only needed to actually log a new expense." },
        { title: "Always current, never a stale screenshot", body: "The shared view reflects the balance at the moment someone opens it, not whatever it was when the link was sent." },
        { title: "Meets people where they already talk", body: "Built for WhatsApp specifically, since that's where most groups already coordinate, instead of inventing a separate notification channel." },
        { title: "Goes straight to the point", body: "The shared view is the settle-up breakdown itself: who pays whom, and how much, with nothing else in the way." },
      ]}
      related={[
        { label: "Settle Summary", href: "/product/settle-summary", description: "The minimum-transfer breakdown this feature shares out." },
        { label: "Record a Payment", href: "/product/record-a-payment", description: "Settle a balance fully or partially, right from the same flow." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "The engine that decides the fewest payments needed to clear a group." },
      ]}
      faq={[
        { q: "Does the person I share the link with need a Divisio account?", a: "No. Anyone who opens the shared link can see the settle-up breakdown directly, without signing in. An account is only needed to log a new expense." },
        { q: "Does the shared summary update if someone pays afterward?", a: "Yes. The link always shows the current balance at the moment it's opened, not a fixed snapshot from when it was shared." },
        { q: "Can I share the settle summary anywhere besides WhatsApp?", a: "Yes. It's a standard share link, so it works anywhere you'd normally paste a link, WhatsApp is just the most common place groups already coordinate." },
        { q: "Does sharing the summary settle anyone's balance automatically?", a: "No. Sharing only shows the breakdown. Someone still needs to record their payment separately once they've actually paid." },
        { q: "Is there a limit to how many times I can share it?", a: "No. The link can be shared as many times as needed, and it always reflects the live balance whenever it's opened." },
        { q: "Can I share just my own balance instead of the whole group's?", a: "The shared view is the group's settle summary, showing who pays whom across the whole group, since that's what makes it useful as a reminder to everyone at once." },
        { q: "Is this feature free to use?", a: "Yes. Only the person creating a group needs an account; sharing and viewing the settle summary costs nothing for anyone." },
        { q: "What happens if I share an old link after the balance has changed?", a: "It still works correctly. The link always pulls the current balance at the time it's opened, so it never shows outdated numbers." },
        { q: "Can someone settle their balance directly from the shared link?", a: "Yes. The shared view leads straight into recording a payment, so a reminder and the action to clear it live in the same place." },
      ]}
      ctaHeadline="Stop chasing people for money."
      ctaDescription="Share the settle summary straight to WhatsApp. Anyone can see exactly what they owe, no login, no app open required."
    />
  );
}
