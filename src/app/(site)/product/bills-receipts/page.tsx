import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Bills & Receipts",
  description: "Attach a photo of the bill to any expense. Everyone in the split can see it; only the original adder can edit or remove it.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/bills-receipts" },
  openGraph: { images: ["/opengraph-image"], title: "Bills & Receipts | Divisio", description: "The actual bill, attached to the expense, visible to everyone it's split with.", url: "https://divisio.neerajraisinghani.com/product/bills-receipts" },
};

export default function BillsReceiptsPage() {
  return (
    <ProductPageTemplate
      category="Logging"
      title={<>Bills & <span style={{ color: "var(--brand)" }}>receipts</span>.</>}
      lead="Attach the actual bill to the expense. Anyone in the split can check it; nobody has to take an amount on faith."
      problem={[
        "An expense is just a number and a label until someone asks what was actually ordered, or why the total came out higher than expected. Without the receipt itself, that question usually ends in a group chat, somebody digging through their gallery, or just dropping it.",
        "Attaching the photo directly to the expense means the answer is already there. It's exactly where the question gets asked, not in a separate thread or a camera roll nobody can search.",
      ]}
      stepsIntro="The receipt lives on the expense itself, visible to everyone it was split with."
      steps={[
        { n: "1", title: "Snap or upload a photo", body: "Attach a picture of the bill or receipt while adding the expense, or add it afterward.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "It attaches to that expense", body: "The photo sits on the expense itself, not in a separate gallery or message thread.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "Everyone in the split can view it", body: "Anyone included in that expense can open the receipt at any time, no need to ask whoever added it.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Only the adder can edit or remove it", body: "Same ownership rule as the expense itself: viewing is open to the split, changing it isn't.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Useful when the split is itemized", body: "Seeing what was actually ordered makes an itemized split easy to check against the receipt.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "6", title: "Stays there if the amount is questioned later", body: "If someone questions a total weeks later, the receipt is still sitting right on the expense.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "Grocery total confirmed by the photo",
        total: "2,150.00",
        shares: [
          { name: "Meera", amount: "1,075.00" },
          { name: "Kabir", amount: "1,075.00" },
        ],
      }}
      example={[
        <>
          A grocery run comes to <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,150</span>, split{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span> ways at{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹1,075</span> each,
          a total nobody remembers agreeing to. Opening the expense shows the attached photo of the receipt, line by
          line, instead of a group chat argument three weeks later.
        </>,
        <>
          Whoever added the <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹2,150</span> expense
          can edit or remove the photo if it's wrong; everyone else in the{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>2</span>-person split can
          open and check it whenever they want, without asking.
        </>,
      ]}
      details={[
        { title: "Attached, not separate", body: "The photo lives on the expense itself. No separate attachments screen to dig through." },
        { title: "Viewable by the whole split", body: "Anyone included in the expense can open the receipt, whether or not they added it." },
        { title: "Editable only by the adder", body: "Removing or replacing the attached photo is limited to the person who originally added the expense." },
        { title: "Built for itemized splits", body: "See exactly what was ordered line by line, which makes dividing an uneven bill far easier to check." },
      ]}
      related={[
        { label: "Expense Edit History", href: "/product/expense-edit-history", description: "Every change to an expense, including its receipt, stays on the record." },
        { label: "Equal Split", href: "/product/equal-split", description: "The receipt is there to check against however the bill was divided." },
        { label: "Itemized Split", href: "/product/itemized-split", description: "Attach the bill photo so everyone can see exactly what each line item was." },
      ]}
      faq={[
        { q: "Who can see a receipt attached to an expense?", a: "Anyone who's part of that expense's split can view it, regardless of who added it." },
        { q: "Who can remove or replace an attached receipt?", a: "Only the original adder. It's the same ownership rule used for editing the expense itself." },
        { q: "Is attaching a receipt required?", a: "No. It's optional on every expense; attach one whenever it's useful to have the proof on hand." },
        { q: "Can I attach a receipt after the expense is already logged?", a: "Yes. It doesn't have to happen at the moment the expense is added." },
        { q: "Does the receipt help with itemized splits?", a: "Yes. Seeing exactly what was ordered on the bill makes it much easier to divide an uneven split correctly." },
        { q: "What happens to the receipt if someone leaves the group?", a: "It stays attached to the expense exactly as it was. Leaving the group doesn't remove or hide it." },
        { q: "Can more than one person attach a photo to the same expense?", a: "No. The attachment follows the same single-owner rule as the rest of the expense: the original adder controls it." },
        { q: "Does an attached receipt change who can edit the expense amount?", a: "No. Receipt visibility follows the expense's existing edit permissions; it doesn't add or remove anyone's access." },
        { q: "Is the receipt visible for non-group expenses too?", a: "Yes. The same attach-and-view rules apply whether the expense is in a group or not." },
      ]}
      ctaHeadline="The bill, right where the question gets asked."
      ctaDescription="Attach it once, and everyone in the split can check it whenever they need to."
    />
  );
}
