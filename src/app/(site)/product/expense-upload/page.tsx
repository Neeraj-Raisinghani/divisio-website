import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Expense Upload",
  description: "Upload a photo of a receipt and Divisio pulls the amount off it automatically, instead of typing it in by hand.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/expense-upload" },
  openGraph: { images: ["/opengraph-image"], title: "Expense Upload | Divisio", description: "Snap a receipt, skip the typing.", url: "https://divisio.neerajraisinghani.com/product/expense-upload" },
};

export default function ExpenseUploadPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Expense <span style={{ color: "var(--brand)" }}>upload</span>.</>}
      lead="A photo of the bill is usually faster than finding the total and typing it in by hand, especially mid-meal."
      problem={[
        "Typing in a total sounds trivial, but it's one more small bit of friction at the exact moment someone's deciding whether logging this expense is worth the effort right now. Multiply that by every bill on a trip and it adds up to expenses that just never get logged, which is the actual competitor here, not another app.",
        "A photo removes that step entirely. Divisio reads the amount straight off the image, so the only thing left to decide is who it's split between, the part that actually needs a human.",
      ]}
      stepsIntro="Point, upload, confirm. The typing is optional, not required."
      steps={[
        { n: "1", title: "Take or upload a photo", body: "Snap the receipt with your phone or upload an existing photo; no special angle or lighting required for a normal clear shot.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Divisio reads the amount", body: "The total is pulled straight off the receipt image, and the merchant name where it's readable, so there's nothing left to type.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Check it against the photo", body: "The reading is shown alongside the original image, so it's a glance to confirm it matches rather than a blind trust.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Pick who's in", body: "Choose from the group, or add someone new on the spot by name, phone, or email; they're included the instant they're tagged.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Split it however it's owed", body: "Equal by default, or switch to exact, percentage, or itemized per line if the bill doesn't divide evenly.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Save, receipt attached", body: "The expense saves with the original photo attached, viewable by anyone in the split for as long as the expense exists.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Dinner bill read straight off the photo, split by item",
        total: "1,460.00",
        shares: [
          { name: "Meera (steak)", amount: "520.00" },
          { name: "Arjun (pasta)", amount: "380.00" },
          { name: "Priya (salad + shared starter)", amount: "320.00" },
          { name: "Dev (drinks + shared starter)", amount: "240.00" },
        ],
      }}
      example={[
        <>
          A dinner bill for <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,460</span> arrives
          mid-meal for a table of <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span>. A
          photo of it reads the total automatically, no typing required, and shows it next to the image for a quick
          glance check instead of a blind trust.
        </>,
        <>
          Splitting it per item across <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span> people
          is just as fast: the receipt stays visible while assigning each of the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>4</span> shares to whoever
          actually ordered it, instead of working from memory after the table's already been cleared.
        </>,
      ]}
      details={[
        { title: "Faster than typing, most of the time", body: "A clear photo is usually quicker than finding the total on a cluttered bill and typing it in, especially mid-meal or mid-trip." },
        { title: "Built for itemized splits too", body: "When a bill needs to be split per item, having the original receipt on hand makes assigning each line to the right person far easier than working from memory." },
        { title: "Receipt stays attached and visible", body: "The uploaded photo is viewable by everyone included in the expense's split, whether or not they added it, for as long as the expense exists." },
        { title: "Manual entry is still right there", body: "A photo is never required. Skip it entirely and type the amount in by hand whenever that's actually faster, a quick coffee round, say." },
      ]}
      related={[
        { label: "Itemized Split", href: "/product/itemized-split", description: "Assign each line on the receipt to the person who ordered it." },
        { label: "Add Expense", href: "/product/add-expense", description: "The full manual flow, for when typing it in is actually faster." },
        { label: "Telegram Bot", href: "/product/telegram-bot", description: "Text a plain-language message as another way to skip typing." },
      ]}
      faq={[
        { q: "What does Divisio actually read off the receipt?", a: "The total amount, and the merchant name where it's legible on the photo. Anything it can't read confidently is left for a quick manual check rather than guessed." },
        { q: "Do I still have to check the amount after uploading?", a: "It's shown alongside the original photo so confirming it is a glance, not a retype, but you can always correct it manually if something was misread." },
        { q: "Is uploading a receipt required to log an expense?", a: "No. It's entirely optional. Type the amount in by hand whenever that's faster, a quick coffee round for example." },
        { q: "Can I use this for a bill that needs to be split per item?", a: "Yes, and it's especially useful there, since having the original photo on hand makes assigning each line item to the right person much easier than working from memory." },
        { q: "Who can see the receipt photo after it's uploaded?", a: "Anyone included in that expense's split can view it, for as long as the expense exists. Only the person who added it can edit or remove it." },
        { q: "Does the photo work for a receipt in a different currency?", a: "Yes. Multi-currency is built in; the exchange rate locks in at the moment the expense is logged so settlement amounts don't drift later." },
        { q: "Can I upload a receipt for an expense from last week?", a: "Yes. An expense can be backdated the same way it's entered for right now, useful for catching up after a trip or a busy month." },
        { q: "What if the photo is blurry or the amount can't be read?", a: "You're prompted to enter the amount manually instead, so a bad photo never blocks logging the expense." },
        { q: "Is uploading a receipt free for everyone in the group?", a: "Yes. Only the group's creator needs an account to set it up; every other member joins by link and uses the feature for free." },
      ]}
      ctaHeadline="Skip the typing entirely."
      ctaDescription="Snap the receipt, confirm the amount, pick who's in. Divisio handles the rest."
    />
  );
}
