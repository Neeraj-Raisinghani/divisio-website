import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Itemized Split",
  description: "Assign each item on a receipt to whoever ordered it, and let Divisio work out each person's exact share.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/itemized-split" },
  openGraph: { images: ["/opengraph-image"], title: "Itemized Split | Divisio", description: "Split by what each person actually ordered, not an even slice of the whole bill.", url: "https://divisio.neerajraisinghani.com/product/itemized-split" },
};

export default function ItemizedSplitPage() {
  return (
    <ProductPageTemplate
      category="Splitting"
      title={<>Itemized <span style={{ color: "var(--brand)" }}>split</span>.</>}
      lead="Not everyone ordered the same thing. Assign each line on the bill to whoever had it, and let the totals work themselves out."
      problem={[
        "An even split is fair when everyone orders roughly the same amount, but it falls apart the moment one person gets a steak and another gets a salad. Splitting the whole bill evenly in that case means someone is quietly subsidizing someone else's order every time.",
        "The alternative, working it out by hand, means someone adding up individual items, guessing how to divide shared appetizers, and figuring out how to spread tax and tip fairly across people who ordered different amounts. It's exactly the kind of arithmetic a group shouldn't have to redo every time the bill arrives.",
      ]}
      stepsIntro="Add the items from the receipt once, assign each one, and Divisio handles the rest, including the shared costs."
      steps={[
        { n: "1", title: "Add the bill's line items", body: "Enter each item from the receipt, or scan it and let bill parsing pull them in automatically.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Assign each item to whoever had it", body: "Tap the people who ordered each dish or drink. An item can go to one person or be shared across several.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Shared items split automatically", body: "An appetizer three people dug into divides evenly between just those three, not the whole table.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Tax and tip spread proportionally", body: "Extra charges are allocated based on how much each person actually ordered, not divided evenly regardless of what they had.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Each person's exact share is calculated", body: "Divisio sums every item assigned to someone, plus their proportional share of tax, tip, and delivery fees, into one final number.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "The expense logs with everyone's share attached", body: "The split is saved against the expense exactly as assigned, visible to the whole group with no further math needed.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A dinner bill split by what each person ordered"
      receipt={{
        billLabel: "Dinner for three",
        total: "2,460",
        currency: "₹",
        shares: [
          { name: "Asha (steak + shared starter)", amount: "₹1,040" },
          { name: "Rohit (salad + shared starter)", amount: "₹680" },
          { name: "Meera (pasta + shared starter)", amount: "₹740" },
        ],
      }}
      example={[
        <>
          Asha ordered a steak, Rohit a salad, and Meera a pasta, and the three of them split a starter between
          them. Instead of dividing the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,460</span> total
          three ways, each item is assigned to whoever ordered it, the shared starter splits evenly across all three,
          and tax plus tip are spread proportionally, landing Asha at{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,040</span>, Meera
          at <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹740</span>, and
          Rohit at <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹680</span>.
        </>,
      ]}
      details={[
        { title: "Item-by-item assignment", body: "Each line on the receipt is assigned to one or more people, instead of the whole bill being divided evenly." },
        { title: "Shared items split fairly", body: "An item assigned to several people divides evenly just between them, not across the whole group." },
        { title: "Proportional tax and tip", body: "Extra charges scale with what each person ordered, so a bigger order carries a fairer share of the add-ons." },
        { title: "Works alongside other split types", body: "Switch to equal or exact amounts for a different bill. Itemized splitting is one option among several, not a separate mode you're locked into." },
      ]}
      related={[
        { label: "Equal Split", href: "/product/equal-split", description: "Divide a bill evenly when everyone ordered about the same." },
        { label: "Flexible Splits", href: "/product/flexible-splits", description: "Exact amounts, percentages, or shares, whichever fits the bill." },
        { label: "Debt Simplification", href: "/product/debt-simplification", description: "Every split, itemized included, still reduces to the fewest payments owed." },
      ]}
      faq={[
        { q: "How does itemized splitting handle shared appetizers?", a: "An item assigned to more than one person divides evenly between just those people, not across everyone at the table." },
        { q: "Does tax get split evenly across everyone?", a: "No. Tax, tip, and delivery fees are spread proportionally based on how much each person actually ordered, so someone with a smaller order pays a smaller share of the add-ons." },
        { q: "Do I have to type in every item manually?", a: "Not necessarily. Scanning the receipt can pull the line items in automatically, which can then be assigned to whoever ordered them." },
        { q: "Can I mix itemized splitting with an equal split in the same group?", a: "Yes. Itemized splitting is one split type among several, chosen per expense, so a group can use it for one bill and equal splitting for the next." },
        { q: "What happens if I assign an item to the wrong person?", a: "The assignment can be edited any time before or after the expense is saved, and every person's share recalculates automatically." },
        { q: "Can an item be split unevenly between two people instead of equally?", a: "Itemized splitting divides a shared item evenly between whoever it's assigned to. For an uneven division, an exact amount or percentage split handles that case instead." },
        { q: "Does everyone in the group need to confirm their assigned items?", a: "No. Whoever logs the expense assigns the items, and the resulting split is visible to the whole group immediately, without a separate confirmation step." },
        { q: "Is itemized splitting available for expenses outside a group?", a: "Yes. It works the same way for a one-off expense between two people as it does inside a group." },
        { q: "Does itemized splitting cost extra to use?", a: "No. It's one of the core split types, available without a paid account. Only the person creating a group needs an account at all." },
      ]}
      ctaHeadline="Split the bill by what people actually ordered."
      ctaDescription="Assign each item to whoever had it, and let Divisio work out the exact share, tax and tip included."
    />
  );
}
