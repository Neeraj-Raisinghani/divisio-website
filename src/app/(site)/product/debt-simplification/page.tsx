import type { Metadata } from "next";
import ProductPageTemplate from "@/components/product/ProductPageTemplate";

export const metadata: Metadata = {
  title: "Debt Simplification",
  description: "Divisio's graph algorithm finds the minimum number of payments to clear all group debts. 10 people, at most 9 transfers, not 45.",
  alternates: { canonical: "https://divisio.neerajraisinghani.com/product/debt-simplification" },
  openGraph: { images: ["/opengraph-image"], title: "Debt Simplification | Divisio", description: "Minimum payments to settle all group debts. Every time.", url: "https://divisio.neerajraisinghani.com/product/debt-simplification" },
};

export default function DebtSimplificationPage() {
  return (
    <ProductPageTemplate
      category="Settling up"
      title={<>Debt <span style={{ color: "var(--brand)" }}>simplification</span>.</>}
      lead="Most expense apps show who paid what and leave the math to you. Divisio works out the minimum number of transfers needed to clear every balance."
      problem={[
        "A group of ten people splitting expenses over a trip can end up with debts running in every direction, nine or ten separate IOUs criss-crossing the group. Settling that by hand usually means everyone paying everyone they owe individually, which is slow, easy to get wrong, and leaves several small transfers that could have cancelled each other out.",
        "Working out the smallest set of payments that clears every balance is a real optimization problem, not something most people can do in their head for more than three or four people. Divisio runs that calculation automatically every time a balance changes, so the group always knows the shortest path to zero.",
      ]}
      stepsIntro="No manual tallying. Divisio keeps a running model of every balance in the group and recalculates the optimal settlement path the moment anything changes."
      steps={[
        { n: "1", title: "Expenses are logged", body: "Every expense, who paid, how much, and who shares it, is recorded the moment it's added.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "2", title: "Net balances computed", body: "Divisio works out what each member paid against what they owe, and nets it down to one number per person.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
        { n: "3", title: "The debt graph is reduced", body: "A graph reduction algorithm finds the minimum set of transfers that clears every balance in the group.", color: "var(--color-green-700)", bg: "var(--color-green-100)" },
        { n: "4", title: "Everyone sees the same plan", body: "The suggested payments appear for every member at once, so there's no confusion about who pays whom.", color: "var(--brand)", bg: "var(--brand-dim)" },
        { n: "5", title: "Mark payments as done", body: "Once a transfer happens outside the app, UPI, cash, or a bank transfer, mark it settled and the balance clears for the whole group.", color: "var(--color-orange-500)", bg: "var(--color-orange-100)" },
      ]}
      exampleHeading="A worked example"
      receipt={{
        billLabel: "A ten-person trip, nine debts netted into three payments",
        total: "4,650.00",
        shares: [
          { name: "Kabir pays Meera", amount: "1,800.00" },
          { name: "Dev pays Priya", amount: "1,350.00" },
          { name: "Arjun pays Priya", amount: "1,500.00" },
        ],
      }}
      example={[
        <>
          A <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>10</span>-person trip with{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>9</span> separate debts running
          between members would normally take{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>9 individual payments</span>{" "}
          to settle, everyone paying everyone they owe.
        </>,
        <>
          Divisio nets those balances down and finds that the same group can clear all{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>₹4,650</span> in{" "}
          <span style={{ color: "var(--brand)", fontWeight: "var(--font-weight-semibold)" }}>3 payments</span>, no
          more, no fewer. The group owes the same amounts either way, it just takes far less back-and-forth to get there.
        </>,
      ]}
      details={[
        { title: "Automatic, not manual", body: "The settlement plan recalculates itself every time an expense is added or edited. Nobody has to re-run the math." },
        { title: "Minimum transfers, not fewer dues", body: "Nobody pays more or less than they actually owe. The algorithm only changes how many payments it takes, not who owes what." },
        { title: "Works at any group size", body: "The same reduction runs whether it's three flatmates or a twenty-person trip, and it scales with the group automatically." },
        { title: "Updates the instant balances change", body: "Add, edit, or delete an expense and the suggested payments update for everyone immediately, no stale settlement plans." },
      ]}
      related={[
        { label: "Real-Time Balances", href: "/product/real-time-balances", description: "Every member sees the same updated balance the instant an expense is added." },
        { label: "Record a Payment", href: "/product/record-a-payment", description: "Mark a settlement as done and clear it for the whole group." },
        { label: "Group Dashboard", href: "/product/group-dashboard", description: "See every balance and expense for a group in one place." },
      ]}
      faq={[
        { q: "Does debt simplification change how much anyone owes?", a: "No. It only changes how many payments it takes to settle the same balances, never the amounts themselves." },
        { q: "What happens if I add an expense after the group has already settled some payments?", a: "The settlement plan recalculates immediately, taking the already-settled payments into account, so the remaining plan stays accurate." },
        { q: "Does this work for small groups too?", a: "Yes. The same calculation runs for two people or twenty. Smaller groups usually already need very few payments, Divisio just confirms it." },
        { q: "Can I still pay someone directly even if Divisio suggests a different payment?", a: "Yes. The suggested plan is the shortest path, but any payment can be recorded manually and the rest of the plan adjusts around it." },
      ]}
      ctaHeadline="Settle a group in the fewest payments possible."
      ctaDescription="Log expenses as they happen, and let Divisio work out the shortest path to everyone being even."
    />
  );
}
